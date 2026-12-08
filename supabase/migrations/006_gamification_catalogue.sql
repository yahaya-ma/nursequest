begin;

-- Starter achievement catalogue. Awards are not granted by client writes.
insert into public.achievement_definitions(slug,title,description,criteria,is_active) values
('first-quest','First Steps','Complete your first published learning quest.','{"event":"quest_completed","count":1}'::jsonb,true),
('curious-learner','Curious Learner','Complete five distinct published learning quests.','{"event":"distinct_quests_completed","count":5}'::jsonb,true),
('steady-progress','Steady Progress','Complete learning on three separate calendar days.','{"event":"activity_days","count":3}'::jsonb,true),
('foundations-explorer','Foundations Explorer','Complete one quest in each Foundations Realm region.','{"event":"foundations_regions_completed","count":4}'::jsonb,true),
('safe-practice','Safety First','Complete the Medication Safety Fundamentals learning pathway after clinical publication.','{"event":"region_completed","region":"medication-safety-fundamentals"}'::jsonb,true)
on conflict(slug) do nothing;

insert into public.daily_missions(slug,title,description,mission_definition,is_active) values
('daily-learn-one','One step forward','Complete one published learning quest today.','{"event":"quest_completed","target":1}'::jsonb,true),
('daily-recall-three','Active recall','Answer three distinct published questions today.','{"event":"distinct_questions_answered","target":3}'::jsonb,true),
('daily-review-one','Keep it fresh','Complete one due spaced-repetition review.','{"event":"due_review_completed","target":1}'::jsonb,true)
on conflict(slug) do nothing;

-- Read-only learner summary. Reward ledger remains append-only and has no
-- authenticated INSERT/UPDATE/DELETE grants.
create or replace view public.learner_reward_summary
with (security_invoker = true)
as
select
  p.id as user_id,
  coalesce(sum(l.amount) filter (where l.currency='xp'),0)::bigint as total_xp,
  coalesce(sum(l.amount) filter (where l.currency='coins'),0)::bigint as total_coins
from public.profiles p
left join public.reward_ledger l on l.user_id=p.id
where p.id=(select auth.uid())
group by p.id;

grant select on public.learner_reward_summary to authenticated;

-- Learners may read their own assigned missions, streaks, rewards and awards.
-- All reward, progress, streak and achievement writes remain server-controlled.
revoke insert, update, delete on public.learning_sessions, public.question_attempts,
  public.attempt_responses, public.user_quest_progress, public.user_level_progress,
  public.topic_mastery, public.spaced_repetition_items, public.user_streaks,
  public.user_daily_missions, public.user_achievements, public.unlock_events,
  public.reward_ledger from anon, authenticated;

commit;
