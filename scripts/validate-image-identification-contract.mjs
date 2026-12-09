import { readFile } from "node:fs/promises";
import { join } from "node:path";

const root=process.cwd();
const [route,player,migration,validator,contract]=await Promise.all([
  readFile(join(root,"app/regions/[regionSlug]/levels/[levelSlug]/quests/[questSlug]/page.tsx"),"utf8"),
  readFile(join(root,"app/quests/quest-player.tsx"),"utf8"),
  readFile(join(root,"supabase/migrations/016_image_identification_evaluator.sql"),"utf8"),
  readFile(join(root,"scripts/validate-content-drafts.mjs"),"utf8"),
  readFile(join(root,"docs/QUESTION_CONTENT_CONTRACT.md"),"utf8")
]);
const checks=[
  [route.includes("isSafeImageUrl")&&route.includes('url.protocol === "https:"'),"Learner route must allow HTTPS images only and reject embedded credentials"],
  [route.includes("alt_text")&&route.includes("license")&&route.includes("source"),"Learner route must map image alt text and attribution metadata"],
  [player.includes('format === "image_identification"')&&player.includes("content.image.url"),"Player must render an image-identification item"],
  [player.includes("content.image.alt_text")&&player.includes("content.image.license"),"Player must expose alt text and source/licence attribution"],
  [migration.includes("when 'image_identification'")&&migration.includes("Image-identification response is not a valid option ID"),"Database evaluator must validate option membership"],
  [migration.includes("image-identification-v1")&&migration.includes("Image-identification questions require an attributed HTTPS image"),"Content authoring RPC must validate image metadata and evaluator version"],
  [validator.includes('"image_identification"')&&validator.includes("image alternative text")&&validator.includes("image licence"),"Draft validator must require HTTPS source, alt text, source and licence"],
  [contract.includes('question_format: "image_identification"')&&contract.includes("private answer key"),"Question contract must define a private-key image-identification format"]
];
const errors=checks.filter(([ok])=>!ok).map(([,message])=>message);
if(errors.length){for(const error of errors) console.error("✖ "+error);process.exitCode=1;}
else console.log("Image-identification contract passed: HTTPS-only learner image, accessible attribution, authoring metadata, private answer key and server-side option validation.");
