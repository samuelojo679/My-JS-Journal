begin;

alter table public.orchidev_admin_content
    add column if not exists technologies text[] not null default '{}',
    add column if not exists features text[] not null default '{}',
    add column if not exists github_url text;

alter table public.orchidev_published_content
    add column if not exists technologies text[] not null default '{}',
    add column if not exists features text[] not null default '{}',
    add column if not exists github_url text;

do $migration$
begin
    if not exists (
        select 1
        from pg_catalog.pg_constraint
        where conname = 'orchidev_admin_content_github_url_check'
          and conrelid = 'public.orchidev_admin_content'::regclass
    ) then
        alter table public.orchidev_admin_content
            add constraint orchidev_admin_content_github_url_check
            check (
                github_url is null
                or github_url ~* '^https://(www[.])?github[.]com/[^[:space:]]+$'
            );
    end if;

    if not exists (
        select 1
        from pg_catalog.pg_constraint
        where conname = 'orchidev_published_content_github_url_check'
          and conrelid = 'public.orchidev_published_content'::regclass
    ) then
        alter table public.orchidev_published_content
            add constraint orchidev_published_content_github_url_check
            check (
                github_url is null
                or github_url ~* '^https://(www[.])?github[.]com/[^[:space:]]+$'
            );
    end if;
end;
$migration$;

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
            technologies,
            features,
            github_url,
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
            new.technologies,
            new.features,
            new.github_url,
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
            technologies = excluded.technologies,
            features = excluded.features,
            github_url = excluded.github_url,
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

commit;
