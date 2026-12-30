/** Tests, packages and prices are samples based on public price lists (28 December 2026). Your lab partner decides the real ones. */
export type Lab = { id: string; name: string; plain: string; prep: string; report: string; mrp: number; price: number; group: string; includes?: string[]; find?: string };
export const labGroups = ["Fever and infection", "Diabetes", "Heart", "Kidney", "Liver", "Thyroid and vitamins", "Packages"] as const;
export const labs: Lab[] = [
  { id: "cbc", name: "CBC", plain: "Counts blood cells. Often asked for in fever, weakness or infection.", prep: "No preparation", report: "24 hours", mrp: 400, price: 400, group: "Fever and infection", find: "complete blood count rokto porikkha" },
  { id: "dengue-ns1", name: "Dengue NS1", plain: "Finds dengue in the first days of fever.", prep: "No preparation", report: "24 hours", mrp: 300, price: 300, group: "Fever and infection", find: "dengu mosha jor fever" },
  { id: "crp", name: "CRP", plain: "Shows if there is infection or swelling in the body.", prep: "No preparation", report: "24 hours", mrp: 600, price: 600, group: "Fever and infection" },
  { id: "urine-re", name: "Urine R/E", plain: "Looks for urine infection and early kidney trouble.", prep: "Collect the middle part of the morning urine", report: "12 hours", mrp: 400, price: 320, group: "Kidney", find: "prosrab" },
  { id: "fbs", name: "Fasting blood sugar", plain: "Blood sugar before you eat.", prep: "No food for 8 hours, water is fine", report: "12 hours", mrp: 300, price: 240, group: "Diabetes", find: "fbs sugar diabetes" },
  { id: "hba1c", name: "HbA1c", plain: "Your average blood sugar over the last 3 months.", prep: "No preparation", report: "24 hours", mrp: 1500, price: 1200, group: "Diabetes", find: "sugar diabetes" },
  { id: "rbs", name: "Random blood sugar", plain: "Blood sugar at any time of the day.", prep: "No preparation", report: "12 hours", mrp: 200, price: 160, group: "Diabetes", find: "rbs sugar diabetes" },
  { id: "lipid", name: "Lipid profile", plain: "Good and bad cholesterol, and fat in the blood.", prep: "No food for 9 to 12 hours", report: "24 hours", mrp: 1400, price: 1120, group: "Heart", find: "cholesterol heart" },
  { id: "creatinine", name: "Serum creatinine", plain: "Shows how well your kidneys are working.", prep: "No preparation", report: "12 hours", mrp: 400, price: 320, group: "Kidney" },
  { id: "electrolytes", name: "Serum electrolytes", plain: "Checks the salts in your blood.", prep: "No preparation", report: "12 hours", mrp: 1000, price: 800, group: "Kidney" },
  { id: "uric", name: "Serum uric acid", plain: "High uric acid can cause gout pain.", prep: "No preparation", report: "12 hours", mrp: 600, price: 480, group: "Kidney", find: "gout bat betha" },
  { id: "alt", name: "ALT (SGPT)", plain: "A quick check on the liver.", prep: "No preparation", report: "24 hours", mrp: 500, price: 400, group: "Liver", find: "jaundice liver" },
  { id: "lft", name: "Liver function test", plain: "A fuller look at how the liver works.", prep: "No preparation", report: "24 hours", mrp: 1500, price: 1200, group: "Liver", find: "lft jaundice" },
  { id: "tsh", name: "TSH", plain: "Checks the thyroid. Asked for in weight change or tiredness.", prep: "Before your morning thyroid tablet", report: "24 hours", mrp: 1000, price: 800, group: "Thyroid and vitamins", find: "thyroid" },
  { id: "ft4", name: "Free T4", plain: "Used along with TSH to check the thyroid.", prep: "Before your morning thyroid tablet", report: "12 hours", mrp: 1500, price: 1200, group: "Thyroid and vitamins", find: "thyroid" },
  { id: "vitd", name: "Vitamin D", plain: "Shows if your vitamin D is low.", prep: "No preparation", report: "48 hours", mrp: 3500, price: 2800, group: "Thyroid and vitamins" },
  { id: "p-dengue", name: "Dengue package", plain: "Three tests for a fever that worries you.", prep: "No preparation", report: "24 hours", mrp: 1000, price: 999, group: "Packages", includes: ["CBC", "Dengue NS1", "Dengue antibody"], find: "dengue fever jor" },
  { id: "p-diabetes", name: "Diabetes package", plain: "Sugar, kidney and cholesterol in one visit.", prep: "No food for 9 to 12 hours", report: "24 hours", mrp: 2760, price: 1932, group: "Packages", includes: ["Fasting blood sugar", "HbA1c", "Serum creatinine", "Urine R/E", "Cholesterol"], find: "diabetes sugar" },
  { id: "p-kidney", name: "Kidney package", plain: "Five tests that show how the kidneys are doing.", prep: "No preparation", report: "24 hours", mrp: 2900, price: 2030, group: "Packages", includes: ["Serum creatinine", "Serum electrolytes", "Serum uric acid", "Urine R/E", "Urea"] },
  { id: "p-thyroid", name: "Thyroid package", plain: "The three thyroid tests doctors ask for together.", prep: "Before your morning thyroid tablet", report: "24 hours", mrp: 4000, price: 2800, group: "Packages", includes: ["TSH", "Free T4", "Free T3"], find: "thyroid" },
  { id: "p-body", name: "Full body check-up", plain: "Nine tests for a yearly look at your health.", prep: "No food for 9 to 12 hours", report: "24 hours", mrp: 9400, price: 6700, group: "Packages", includes: ["CBC", "Fasting blood sugar", "HbA1c", "Lipid profile", "Liver function test", "Serum creatinine", "Urine R/E", "TSH", "Vitamin D"], find: "checkup check up" },
];
export const lab = (id: string) => labs.find((l) => l.id === id);
export const visitFee = 100;
export const slots = ["7 to 9 am", "9 to 11 am", "11 am to 1 pm", "4 to 6 pm"];

/** Specialities and sample fees. Add your real doctors, with their BMDC numbers, before launch. */
export const doctors = [
  { id: "gp", name: "General doctor", bn: "সাধারণ চিকিৎসক", talk: "Fever, cough, stomach pain, weakness, or when you do not know who to see", fee: 49, now: true },
  { id: "child", name: "Child specialist", bn: "শিশু", talk: "Fever, feeding, growth and vaccines, from birth to 18 years", fee: 500 },
  { id: "women", name: "Women's health", bn: "স্ত্রীরোগ", talk: "Period problems, pregnancy and family planning", fee: 600 },
  { id: "skin", name: "Skin and hair", bn: "চর্ম", talk: "Pimples, rash, itching and hair fall", fee: 500 },
  { id: "diabetes", name: "Diabetes and hormone", bn: "ডায়াবেটিস", talk: "Blood sugar, thyroid and weight change", fee: 600 },
  { id: "heart", name: "Heart", bn: "হৃদরোগ", talk: "Blood pressure, cholesterol and follow-up on heart medicine", fee: 700 },
  { id: "stomach", name: "Stomach and liver", bn: "পরিপাকতন্ত্র", talk: "Gastric that keeps coming back, jaundice and fatty liver", fee: 600 },
  { id: "mind", name: "Mind and sleep", bn: "মানসিক স্বাস্থ্য", talk: "Worry, low mood, stress and trouble sleeping", fee: 700 },
] as { id: string; name: string; bn: string; talk: string; fee: number; now?: boolean }[];
export const callSlots = ["9:00 am", "10:30 am", "12:00 pm", "4:00 pm", "5:30 pm", "7:00 pm", "8:30 pm", "10:00 pm"];
