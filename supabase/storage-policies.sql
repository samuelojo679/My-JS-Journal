-- PRE-FLIGHT: run these SELECTs first and review the results.
-- Do not apply the transaction below if another permissive policy grants
-- broader access to storage.objects. Permissive policies combine with OR.
select id, name, public
from storage.buckets
where id in (
    'orchidev-icons',
    'orchidev-icons-private',
    'orchidev-icons-public'
)
order by id;

select bucket_id, count(*) as object_count
from storage.objects
where bucket_id in (
    'orchidev-icons',
    'orchidev-icons-private',
    'orchidev-icons-public'
)
group by bucket_id
order by bucket_id;

select policyname, roles, cmd, qual, with_check
from pg_policies
where schemaname = 'storage'
  and tablename = 'objects'
order by policyname;

-- After reviewing the pre-flight results, run this transaction.
-- Bucket visibility and Supabase-managed RLS settings are not changed here.
begin;

drop policy if exists "orchidev_private_admin_access" on storage.objects;
create policy "orchidev_private_admin_access"
on storage.objects
for all
to authenticated
using (
    bucket_id = 'orchidev-icons-private'
    and (select auth.uid()) = 'ba995cfb-1a46-4d5b-b0f2-3cb388951737'::uuid
)
with check (
    bucket_id = 'orchidev-icons-private'
    and (select auth.uid()) = 'ba995cfb-1a46-4d5b-b0f2-3cb388951737'::uuid
);

drop policy if exists "orchidev_public_icons_read" on storage.objects;
create policy "orchidev_public_icons_read"
on storage.objects
for select
to anon, authenticated
using (bucket_id = 'orchidev-icons-public');

drop policy if exists "orchidev_public_icons_admin_access" on storage.objects;
create policy "orchidev_public_icons_admin_access"
on storage.objects
for all
to authenticated
using (
    bucket_id = 'orchidev-icons-public'
    and (select auth.uid()) = 'ba995cfb-1a46-4d5b-b0f2-3cb388951737'::uuid
)
with check (
    bucket_id = 'orchidev-icons-public'
    and (select auth.uid()) = 'ba995cfb-1a46-4d5b-b0f2-3cb388951737'::uuid
);

commit;

select policyname, roles, cmd, qual, with_check
from pg_policies
where schemaname = 'storage'
  and tablename = 'objects'
  and policyname in (
      'orchidev_private_admin_access',
      'orchidev_public_icons_read',
      'orchidev_public_icons_admin_access'
  )
order by policyname;
