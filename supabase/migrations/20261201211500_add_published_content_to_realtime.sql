begin;

do $migration$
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
$migration$;

commit;
