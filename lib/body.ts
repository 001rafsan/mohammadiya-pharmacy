import type { OrganId } from "@/components/three/glass";
import type { ProblemId } from "./cats";
/** Parts of the body, and what a pharmacy can do for each: health problems, home lab tests and a doctor to talk to. */
export type BodyPart = { id: OrganId; name: string; bn: string; line: string; probs: ProblemId[]; tests: string[]; doctor: string };
export const body: BodyPart[] = [
  { id: "lung", name: "Chest and lungs", bn: "বুক ও ফুসফুস", line: "A cough that will not stop, a blocked nose, or breath that feels short.", probs: ["cold", "asthma", "allergy"], tests: ["cbc"], doctor: "gp" },
  { id: "heart", name: "Heart and pressure", bn: "হার্ট ও প্রেশার", line: "Pressure and cholesterol need the same tablet every day, so running out matters.", probs: ["pressure", "heart"], tests: ["lipid"], doctor: "heart" },
  { id: "brain", name: "Head and sleep", bn: "মাথা ও ঘুম", line: "Headache, migraine, fever, or a mind that stays awake at night.", probs: ["headache", "fever"], tests: ["dengue-ns1"], doctor: "mind" },
  { id: "gut", name: "Stomach", bn: "পেট", line: "Acidity, loose motion and vomiting. Saline first, then the right medicine.", probs: ["gastric", "loose", "vomit"], tests: [], doctor: "stomach" },
  { id: "pancreas", name: "Blood sugar", bn: "ডায়াবেটিস", line: "Tablets, insulin, strips and a meter, with the sugar test done at home.", probs: ["diabetes", "thyroid"], tests: ["hba1c"], doctor: "diabetes" },
  { id: "kidney", name: "Kidneys", bn: "কিডনি", line: "Kidneys rarely hurt early. A small blood test tells you more than a symptom.", probs: ["pressure"], tests: ["creatinine", "p-kidney"], doctor: "gp" },
  { id: "knee", name: "Bones and joints", bn: "হাড় ও জোড়া", line: "Calcium, vitamin D and relief for sore knees and tingling hands.", probs: ["bone", "weak"], tests: ["vitd", "uric"], doctor: "gp" },
  { id: "uterus", name: "Periods and pregnancy", bn: "মাসিক ও গর্ভাবস্থা", line: "Pads, tests and folic acid, always sent in a plain packet.", probs: ["period", "pregnancy"], tests: ["cbc"], doctor: "women" },
];
/** The organ that stands for a health problem, where there is one. */
export const organOf = (p: string): OrganId | undefined => body.find((b) => (b.probs as string[]).includes(p))?.id;
