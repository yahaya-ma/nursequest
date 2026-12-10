begin;

-- auth.users.email is varchar; the RPC contract exposes email as text.
-- Cast explicitly because PL/pgSQL RETURN QUERY requires matching result types.
create or replace function public.list_staff_roles()
returns table(
  user_id uuid,
  email text,
  display_name text,
  role text,
  granted_at timestamptz,
  granted_by uuid
)
language plpgsql
security definer
set search_path = ''
as $$
begin
  if (select auth.uid()) is null or not public.has_role('administrator') then
    raise exception 'Administrator role required';
  end if;

  return query
  select
    r.user_id,
    u.email::text,
    coalesce(p.display_name, '')::text,
    r.role::text,
    r.granted_at,
    r.granted_by
  from public.user_roles r
  join auth.users u on u.id = r.user_id
  left join public.profiles p on p.id = r.user_id
  where r.revoked_at is null
  order by r.granted_at desc, r.role;
end;
$$;

revoke all on function public.list_staff_roles() from public, anon;
grant execute on function public.list_staff_roles() to authenticated;

commit;
