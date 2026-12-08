begin;

-- Seed a 12-level Foundations Realm curriculum outline as DRAFT.
-- These are catalogue placeholders, not published clinical teaching content.
insert into public.levels(region_id,slug,title,description,sort_order,difficulty,publication_status)
select r.id, v.slug, v.title, v.description, v.sort_order, v.difficulty, 'draft'
from public.regions r
join public.worlds w on w.id=r.world_id
join (values
  ('vital-signs-patient-assessment','vital-signs-patient-assessment','The Purpose of Patient Assessment','Explore the purpose, structure and professional responsibilities involved in patient assessment.',1,1),
  ('vital-signs-patient-assessment','temperature-and-pulse','Temperature and Pulse','Build a structured learning outline for temperature and pulse assessment.',2,1),
  ('vital-signs-patient-assessment','respiration-blood-pressure-and-oxygenation','Respiration, Blood Pressure and Oxygenation','Build a structured learning outline for respiratory, blood pressure and oxygenation assessment.',3,2),
  ('infection-prevention-control','principles-of-infection-prevention','Principles of Infection Prevention','Explore foundational concepts and the chain of infection.',1,1),
  ('infection-prevention-control','hand-hygiene-and-ppe','Hand Hygiene and Personal Protective Equipment','Develop learning content about hand hygiene and appropriate protective equipment.',2,1),
  ('infection-prevention-control','aseptic-practice-and-waste-management','Aseptic Practice and Waste Management','Develop learning content about aseptic principles and safe waste handling.',3,2),
  ('basic-nursing-procedures','patient-identification-and-preparation','Patient Identification and Preparation','Explore safe preparation, communication and patient identification principles.',1,1),
  ('basic-nursing-procedures','specimen-collection-fundamentals','Specimen Collection Fundamentals','Build a learning outline for safe specimen collection and handling.',2,2),
  ('basic-nursing-procedures','documentation-and-patient-comfort','Documentation and Patient Comfort','Explore accurate documentation, dignity and patient comfort.',3,2),
  ('medication-safety-fundamentals','medication-safety-principles','Principles of Medication Safety','Explore core medication safety concepts and professional responsibilities.',1,1),
  ('medication-safety-fundamentals','medication-orders-and-checks','Medication Orders and Safety Checks','Develop content on interpreting orders and applying safety checks.',2,2),
  ('medication-safety-fundamentals','dosage-calculation-foundations','Dosage Calculation Foundations','Prepare a clinically reviewed learning outline for medication calculations.',3,3)
) as v(region_slug,slug,title,description,sort_order,difficulty)
  on r.slug=v.region_slug
where w.slug='foundations-realm'
on conflict(region_id,slug) do nothing;

commit;
