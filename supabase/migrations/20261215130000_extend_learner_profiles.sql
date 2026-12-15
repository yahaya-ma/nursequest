begin;

alter table public.profiles
  add column if not exists country text,
  add column if not exists institution text,
  add column if not exists study_year text,
  add column if not exists years_experience text,
  add column if not exists learning_interests text[] not null default '{}',
  add column if not exists learning_goals text[] not null default '{}';

alter table public.profiles
  add constraint profiles_country_length check (country is null or char_length(country) <= 80),
  add constraint profiles_institution_length check (institution is null or char_length(institution) <= 120),
  add constraint profiles_study_year_allowed check (study_year is null or study_year in ('100','200','300','400','500','600','other')),
  add constraint profiles_years_experience_allowed check (years_experience is null or years_experience in ('under_1','1_2','3_5','6_10','over_10')),
  add constraint profiles_learning_interests_allowed check (
    learning_interests <@ array['assessment','clinical_skills','pharmacology','medical_surgical','maternal_child','emergency','infection_prevention','professional_practice']::text[]
  ),
  add constraint profiles_learning_goals_allowed check (
    learning_goals <@ array['clinical_reasoning','exam_preparation','medication_safety','patient_assessment','clinical_confidence','knowledge_refresh']::text[]
  );

comment on column public.profiles.pathway is 'Learner-selected educational pathway; not a professional credential.';
comment on column public.profiles.learning_interests is 'Optional learner-selected NurseQuest topic interests.';
comment on column public.profiles.learning_goals is 'Optional learner-selected educational goals.';

commit;
