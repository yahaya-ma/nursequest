begin;

alter table public.clinical_error_reports
  add column if not exists reviewed_by uuid references auth.users(id) on delete set null,
  add column if not exists reviewed_at timestamptz;

create or replace function public.resolve_clinical_error_report(
  p_report_id uuid,
  p_status text,
  p_resolution_notes text
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  actor_id uuid := (select auth.uid());
  current_status text;
  report_author_id uuid;
  clean_notes text := btrim(coalesce(p_resolution_notes,''));
begin
  if actor_id is null
     or not (public.has_role('clinical_reviewer') or public.has_role('administrator')) then
    raise exception 'Clinical reviewer role required';
  end if;

  if p_report_id is null
     or p_status is null
     or p_status not in ('under_review','resolved','dismissed')
     or length(clean_notes)<10
     or length(clean_notes)>4000 then
    raise exception 'Provide a valid report, status and 10–4,000 character review note';
  end if;

  select r.status,r.reporter_id into current_status,report_author_id
  from public.clinical_error_reports r
  where r.id=p_report_id
  for update;

  if not found then
    raise exception 'Clinical error report not found';
  end if;

  if report_author_id=actor_id then
    raise exception 'A reporter cannot review their own clinical error report';
  end if;

  if current_status in ('resolved','dismissed') then
    raise exception 'A closed clinical error report cannot be reopened';
  end if;

  update public.clinical_error_reports
  set status=p_status,
      resolution_notes=clean_notes,
      reviewed_by=actor_id,
      reviewed_at=now(),
      resolved_by=case when p_status in ('resolved','dismissed') then actor_id else null end,
      resolved_at=case when p_status in ('resolved','dismissed') then now() else null end
  where id=p_report_id;

  return jsonb_build_object(
    'report_id',p_report_id,
    'status',p_status,
    'reviewed_by',actor_id,
    'reviewed_at',now(),
    'closed',p_status in ('resolved','dismissed')
  );
end;
$$;

revoke all on function public.resolve_clinical_error_report(uuid,text,text)
  from public,anon;
grant execute on function public.resolve_clinical_error_report(uuid,text,text)
  to authenticated;

commit;
