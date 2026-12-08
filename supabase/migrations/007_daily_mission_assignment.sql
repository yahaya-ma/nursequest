begin;

create or replace function public.assign_daily_missions()
returns integer
language plpgsql
security definer
set search_path = ''
as $$
declare
  learner_id uuid := (select auth.uid());
  learner_timezone text;
  learner_date date;
  assigned_count integer;
begin
  if learner_id is null then
    raise exception 'Authentication required';
  end if;

  select coalesce(timezone,'Africa/Lagos') into learner_timezone
  from public.profiles where id=learner_id;

  if learner_timezone is null then
    raise exception 'Learner profile not found';
  end if;

  begin
    learner_date := (now() at time zone learner_timezone)::date;
  exception when invalid_parameter_value then
    learner_timezone := 'Africa/Lagos';
    learner_date := (now() at time zone learner_timezone)::date;
  end;

  insert into public.user_daily_missions(user_id,mission_id,assigned_date)
  select learner_id,m.id,learner_date
  from public.daily_missions m
  where m.is_active
    and (m.active_from is null or m.active_from <= learner_date)
    and (m.active_until is null or m.active_until >= learner_date)
  on conflict(user_id,mission_id,assigned_date) do nothing;

  get diagnostics assigned_count = row_count;
  return assigned_count;
end;
$$;

revoke all on function public.assign_daily_missions() from public, anon;
grant execute on function public.assign_daily_missions() to authenticated;

commit;
