begin;

create unique index if not exists user_roles_one_active_role_idx
  on public.user_roles(user_id,role) where revoked_at is null;

create or replace function public.list_staff_roles()
returns table(user_id uuid,email text,display_name text,role text,granted_at timestamptz,granted_by uuid)
language plpgsql
security definer
set search_path = ''
as $$
begin
  if (select auth.uid()) is null or not public.has_role('administrator') then
    raise exception 'Administrator role required';
  end if;
  return query
  select r.user_id,u.email,coalesce(p.display_name,''),r.role,r.granted_at,r.granted_by
  from public.user_roles r
  join auth.users u on u.id=r.user_id
  left join public.profiles p on p.id=r.user_id
  where r.revoked_at is null
  order by r.granted_at desc,r.role;
end;
$$;

create or replace function public.grant_staff_role(p_user_id uuid,p_role text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  actor_id uuid := (select auth.uid());
  role_id uuid;
begin
  if actor_id is null or not public.has_role('administrator') then
    raise exception 'Administrator role required';
  end if;
  if p_user_id is null or p_role is null or p_role not in (
    'content_editor','clinical_reviewer','publisher','assessor','administrator'
  ) then
    raise exception 'Staff role details are invalid';
  end if;
  if not exists(select 1 from auth.users u where u.id=p_user_id) then
    raise exception 'User account not found';
  end if;
  perform pg_advisory_xact_lock(hashtext('nursequest-staff-role-management'));
  if exists(select 1 from public.user_roles r
    where r.user_id=p_user_id and r.role=p_role and r.revoked_at is null) then
    raise exception 'User already has this active role';
  end if;
  insert into public.user_roles(user_id,role,granted_by)
  values(p_user_id,p_role,actor_id)
  returning id into role_id;
  return jsonb_build_object('granted',true,'role_id',role_id,'user_id',p_user_id,'role',p_role);
end;
$$;

create or replace function public.revoke_staff_role(p_user_id uuid,p_role text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  actor_id uuid := (select auth.uid());
  role_id uuid;
  active_admins integer;
begin
  if actor_id is null or not public.has_role('administrator') then
    raise exception 'Administrator role required';
  end if;
  if p_user_id is null or p_role is null or p_role not in (
    'content_editor','clinical_reviewer','publisher','assessor','administrator'
  ) then
    raise exception 'Staff role details are invalid';
  end if;
  perform pg_advisory_xact_lock(hashtext('nursequest-staff-role-management'));
  if p_role='administrator' then
    select count(*) into active_admins
    from public.user_roles r
    where r.role='administrator' and r.revoked_at is null;
    if active_admins<=1 then
      raise exception 'The final active administrator role cannot be revoked';
    end if;
  end if;
  update public.user_roles
  set revoked_at=now()
  where user_id=p_user_id and role=p_role and revoked_at is null
  returning id into role_id;
  if role_id is null then raise exception 'Active staff role not found'; end if;
  return jsonb_build_object('revoked',true,'role_id',role_id,'user_id',p_user_id,'role',p_role);
end;
$$;

revoke all on function public.list_staff_roles() from public,anon;
revoke all on function public.grant_staff_role(uuid,text) from public,anon;
revoke all on function public.revoke_staff_role(uuid,text) from public,anon;
grant execute on function public.list_staff_roles() to authenticated;
grant execute on function public.grant_staff_role(uuid,text) to authenticated;
grant execute on function public.revoke_staff_role(uuid,text) to authenticated;

commit;
