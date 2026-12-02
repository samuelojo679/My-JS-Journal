begin;

-- Browser clients must use the publishable key. The service_role and table
-- owner bypass RLS and must never be exposed to visitors.
create table if not exists public.orchidev_admin_content (
    id uuid primary key default gen_random_uuid(),
    content_type text not null
        check (content_type in ('project', 'assignment')),
    title text not null
        check (char_length(btrim(title)) between 1 and 160),
    category text not null default '',
    description text not null default '',
    body text not null default '',
    deployment_url text
        check (deployment_url is null or deployment_url ~* '^https?://'),
    status text not null default 'draft'
        check (status in ('draft', 'published', 'archived')),
    visibility text not null default 'private'
        check (visibility in ('private', 'public')),
    private_icon_path text,
    public_icon_path text,
    display_order integer not null default 0,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    constraint orchidev_admin_content_visibility_status_check
        check (
            (
                status = 'published'
                and visibility = 'public'
                and public_icon_path is not null
            )
            or (status in ('draft', 'archived') and visibility = 'private')
        ),
    constraint orchidev_admin_content_public_icon_path_check
        check (
            public_icon_path is null
            or public_icon_path ~ (
                '^published/' || id::text || '/[A-Za-z0-9][A-Za-z0-9._-]*$'
            )
        )
);

create table if not exists public.orchidev_published_content (
    id uuid primary key
        references public.orchidev_admin_content(id) on delete cascade,
    content_type text not null
        check (content_type in ('project', 'assignment')),
    title text not null
        check (char_length(btrim(title)) between 1 and 160),
    category text not null default '',
    description text not null default '',
    body text not null default '',
    deployment_url text
        check (deployment_url is null or deployment_url ~* '^https?://'),
    status text not null default 'published'
        check (status = 'published'),
    visibility text not null default 'public'
        check (visibility = 'public'),
    public_icon_path text not null
        check (
            public_icon_path ~ (
                '^published/' || id::text || '/[A-Za-z0-9][A-Za-z0-9._-]*$'
            )
        ),
    display_order integer not null default 0,
    published_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
);

do $schema$
begin
    if not exists (
        select 1
        from pg_catalog.pg_publication
        where pubname = 'supabase_realtime'
    ) then
        raise exception 'The supabase_realtime publication does not exist.';
    end if;

    if not exists (
        select 1
        from pg_catalog.pg_publication_tables
        where pubname = 'supabase_realtime'
          and schemaname = 'public'
          and tablename = 'orchidev_published_content'
    ) then
        alter publication supabase_realtime
            add table public.orchidev_published_content;
    end if;
end;
$schema$;

create index if not exists orchidev_published_content_display_order_idx
    on public.orchidev_published_content (display_order, published_at desc);

alter table public.orchidev_admin_content enable row level security;
alter table public.orchidev_published_content enable row level security;

revoke all on table public.orchidev_admin_content from public, anon, authenticated;
grant select, insert, update, delete
    on table public.orchidev_admin_content to authenticated;

revoke all on table public.orchidev_published_content from public, anon, authenticated;
grant select on table public.orchidev_published_content to anon, authenticated;

drop policy if exists "orchidev_admin_content_admin_all"
    on public.orchidev_admin_content;
create policy "orchidev_admin_content_admin_all"
    on public.orchidev_admin_content
    for all
    to authenticated
    using ((select auth.uid()) = 'ba995cfb-1a46-4d5b-b0f2-3cb388951737'::uuid)
    with check ((select auth.uid()) = 'ba995cfb-1a46-4d5b-b0f2-3cb388951737'::uuid);

drop policy if exists "orchidev_published_content_public_read"
    on public.orchidev_published_content;
create policy "orchidev_published_content_public_read"
    on public.orchidev_published_content
    for select
    to anon, authenticated
    using (status = 'published' and visibility = 'public');

create or replace function public.orchidev_set_admin_content_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $function$
begin
    new.updated_at := pg_catalog.now();
    return new;
end;
$function$;

create or replace function public.orchidev_sync_published_content()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
begin
    if (select auth.uid()) is distinct from
        'ba995cfb-1a46-4d5b-b0f2-3cb388951737'::uuid then
        raise exception using
            errcode = '42501',
            message = 'Only the configured administrator can publish content.';
    end if;

    if new.status = 'published' and new.visibility = 'public' then
        if not exists (
            select 1
            from storage.objects
            where bucket_id = 'orchidev-icons-public'
              and name = new.public_icon_path
        ) then
            raise exception using
                errcode = '23514',
                message = 'The public icon must exist in orchidev-icons-public before publishing.';
        end if;

        insert into public.orchidev_published_content as current_public (
            id,
            content_type,
            title,
            category,
            description,
            body,
            deployment_url,
            status,
            visibility,
            public_icon_path,
            display_order,
            published_at,
            updated_at
        )
        values (
            new.id,
            new.content_type,
            new.title,
            new.category,
            new.description,
            new.body,
            new.deployment_url,
            'published',
            'public',
            new.public_icon_path,
            new.display_order,
            pg_catalog.now(),
            new.updated_at
        )
        on conflict (id) do update set
            content_type = excluded.content_type,
            title = excluded.title,
            category = excluded.category,
            description = excluded.description,
            body = excluded.body,
            deployment_url = excluded.deployment_url,
            status = 'published',
            visibility = 'public',
            public_icon_path = excluded.public_icon_path,
            display_order = excluded.display_order,
            published_at = current_public.published_at,
            updated_at = new.updated_at;
    else
        delete from public.orchidev_published_content
        where id = new.id;
    end if;

    return new;
end;
$function$;

drop trigger if exists "orchidev_sync_published_content"
    on public.orchidev_admin_content;
create trigger "orchidev_sync_published_content"
    after insert or update on public.orchidev_admin_content
    for each row
    execute function public.orchidev_sync_published_content();

drop trigger if exists "orchidev_admin_content_updated_at"
    on public.orchidev_admin_content;
create trigger "orchidev_admin_content_updated_at"
    before update on public.orchidev_admin_content
    for each row
    execute function public.orchidev_set_admin_content_updated_at();

revoke all on function public.orchidev_set_admin_content_updated_at()
    from public, anon, authenticated;

revoke all on function public.orchidev_sync_published_content()
    from public, anon, authenticated;

commit;
