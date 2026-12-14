-- NurseQuest migration: align review threshold with the approved single-reviewer policy.
-- Preserve all historical review decisions and reviewer identities.
-- Reconcile only submitted versions that already have at least one approved reviewer.
create or replace function public.content_required_review_count(p_content_version_id uuid)
returns integer
language sql
stable
security definer
set search_path to ''
as $function$
  select 1
  where exists (
    select 1
    from public.content_versions cv
    where cv.id = p_content_version_id
  );
$function$;

comment on function public.content_required_review_count(uuid) is
  'NurseQuest policy: one qualified clinical reviewer approval is required for every content version.';

with eligible as (
  select cv.id
  from public.content_versions cv
  where cv.status = 'in_review'
    and (
      select count(distinct d.reviewer_id)
      from public.content_review_decisions d
      where d.content_version_id = cv.id
        and d.decision = 'approved'
    ) >= 1
)
update public.content_versions cv
set status = 'reviewed'
from eligible e
where cv.id = e.id
  and cv.status = 'in_review';

do $$
begin
  if exists (
    select 1
    from public.content_versions cv
    where cv.status = 'in_review'
      and exists (
        select 1
        from public.content_review_decisions d
        where d.content_version_id = cv.id
          and d.decision = 'approved'
      )
  ) then
    raise exception 'One-reviewer reconciliation incomplete: approved content remains in_review';
  end if;
end
$$;