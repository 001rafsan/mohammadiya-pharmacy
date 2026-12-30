import { base } from "./base";
import { photos } from "./photos";
import { generics, type Generic } from "./generics";
import { cats, type CatId, type ProblemId } from "./cats";
import { r2, slugOf } from "./format";

/** How the picture is drawn: shape, main colour, second colour, colour of what is inside. See components/three/packs.ts */
export type Look = [shape: string, main: string, second: string, inside?: string];
export type Product = {
  slug: string; name: string; sub: string; cat: CatId; sec: string; also: CatId[]; probs: ProblemId[]; maker: string;
  mrp: number; price: number; plain: string; look: Look; rx: boolean;
  /** Medicines only */
  gen?: string; unit?: string; n?: number; box?: number;
  /** Baby milk, baby food and feeders: no offers by law, and a note on the page. */
  milk?: boolean;
};

/* ------------------------------------------------------------------ medicines
   [generic, form, strength, [name, maker, units in one strip, printed price of a strip, colours, strips in a box][]]
   Names, makers, packs and prices were read from public price lists on 28 December 2026. Check them again before launch. */
type M = [name: string, maker: string, n: number, mrp: number, main: string, second: string, inside?: string, box?: number];
const meds: [gen: string, form: string, strength: string, list: M[]][] = [
  ["paracetamol", "tablet", "500 mg", [["Napa 500", "Beximco", 10, 12, "#e4202c", "#ffffff", "#ffffff", 50], ["Ace 500", "Square", 10, 12, "#1d57b8", "#ffd23c", "#ffffff", 50], ["Renova 500", "Opsonin", 10, 12, "#0e8a6a", "#ffffff"], ["Reset 500", "Incepta", 10, 12, "#6a3fa0", "#f7c6d9"]]],
  ["paracetamol-caffeine", "tablet", "500 mg + 65 mg", [["Napa Extra", "Beximco", 12, 30, "#c2185b", "#ffffff", "#f3b6c6", 20], ["Ace Plus", "Square", 10, 25, "#ef6c1a", "#1d2a6b", "#ffffff", 20], ["Tamen Turbo", "Eskayef", 10, 30, "#1c9bd7", "#ffe27a"]]],
  ["paracetamol-er", "caplet", "665 mg", [["Napa Extend", "Beximco", 12, 24, "#174a9c", "#8fd0f5"], ["Ace XR", "Square", 10, 20, "#0f7d8c", "#ffd23c"]]],
  ["paracetamol-syrup", "syrup", "120 mg in 5 ml, 60 ml", [["Napa Syrup", "Beximco", 1, 35, "#e4202c", "#ffd8b0"], ["Ace Syrup Orange", "Square", 1, 35, "#f08a1c", "#fff1c9"]]],
  ["tolfenamic-acid", "tablet", "200 mg", [["Tufnil", "Eskayef", 10, 100, "#2b2f77", "#f5a6bd", "#f7e08a", 5], ["Migrex 200", "Incepta", 10, 100, "#b3261e", "#ffe3d6"]]],
  ["omeprazole", "capsule", "20 mg", [["Seclo 20", "Square", 10, 60, "#7a1fa2", "#ffd23c", "#c86bd8", 12], ["Losectil 20", "Eskayef", 10, 50, "#0a7f5a", "#c9f0dd", "#2fae82"], ["Xeldrin 20", "ACI", 10, 60, "#2464c9", "#ffffff", "#6da4ef"], ["PPI 20", "ACME", 10, 60, "#d4471f", "#ffe0a8", "#f29a4a"]]],
  ["esomeprazole", "capsule", "20 mg", [["Sergel 20", "Healthcare", 10, 80, "#1a4fa3", "#bfe3fa", "#3b7de0", 10], ["Maxpro 20", "Renata", 14, 98, "#00796b", "#ffd23c", "#37a596"], ["Exium 20", "Radiant", 10, 90, "#8e1b4a", "#fbd3e0", "#cf5c8a"], ["Esoprol 20", "Ziska", 10, 50, "#355e2b", "#e5f2c4", "#7fb05c"]]],
  ["pantoprazole", "tablet", "20 mg", [["Pantonix 20", "Incepta", 14, 98, "#e58a00", "#2b2f77", "#f4d489", 7], ["Trupan 20", "Square", 10, 70, "#a3195b", "#ffd6e6", "#f3c0d3"], ["Pantobex 20", "Beximco", 10, 70, "#22738f", "#d3effa", "#ffe08a"]]],
  ["domperidone", "tablet", "10 mg", [["Omidon 10", "Incepta", 15, 60, "#c9341c", "#ffe9b3"], ["Motigut 10", "Square", 10, 40, "#2f8f46", "#e1f6c9"], ["Deflux 10", "Beximco", 10, 45, "#3c4bb0", "#d6dcff"]]],
  ["antacid", "chewable tablet", "400 mg + 400 mg + 30 mg", [["Entacyd Plus", "Square", 10, 25, "#ec7fa6", "#ffffff", "#f7a9c4", 20]]],
  ["ors", "sachet", "for half a litre of water", [["Orsaline-N", "SMC", 1, 6, "#f28c1e", "#1d57b8", undefined, 20], ["ACI ORS", "ACI", 1, 6, "#1b8dc9", "#ffd23c", undefined, 20]]],
  ["sodium-bicarbonate", "sachet", "lemon, 5 g", [["ENO Lemon", "Haleon", 1, 15, "#86b817", "#1d4fa0", undefined, 30]]],
  ["cetirizine", "tablet", "10 mg", [["Alatrol", "Square", 10, 30, "#1f8f5f", "#ffffff", "#ffffff", 15], ["Atrizin 10", "Beximco", 10, 30, "#f0a51a", "#5b2a86"], ["Riz 10", "Orion", 10, 30, "#2a76c2", "#ffe5ec"]]],
  ["fexofenadine", "tablet", "120 mg", [["Fexo 120", "Square", 10, 90, "#e2607c", "#fff0c4", "#f6b2a2", 5], ["Fenadin 120", "Renata", 10, 90, "#13767c", "#c8f0ea", "#f7c3a8"], ["Fexofast 120", "Drug International", 10, 90, "#5a4bb5", "#ffd9a0", "#f5b98f"]]],
  ["montelukast", "tablet", "10 mg", [["Monas 10", "ACME", 15, 262.5, "#8a1c1c", "#f8d8a0", "#eab676", 2], ["Montair 10", "Incepta", 10, 175, "#22566f", "#ffd1a6", "#efc08e"], ["Provair 10", "Unimed Unihealth", 10, 175, "#3f7d20", "#f4f0bd", "#eec48f"], ["Montela 10", "Delta", 10, 100, "#c25a00", "#ffe9d1", "#f2c79c"]]],
  ["salbutamol", "inhaler", "100 mcg, 200 puffs", [["Azmasol", "Beximco", 1, 250, "#2f7fd1", "#bfe0fb"], ["Sultolin", "Square", 1, 250, "#4a6fd0", "#ffffff"]]],
  ["losartan", "tablet", "50 mg", [["Osartil 50", "Incepta", 10, 100, "#167a4a", "#ffffff", "#bfe6c9", 5], ["Angilock 50", "Square", 10, 100, "#c62342", "#ffe0e6", "#ffffff"], ["Prosan 50", "Beximco", 10, 80, "#22449c", "#ffd76a"], ["Losardil 50", "Drug International", 10, 80, "#7c4a1f", "#f7e4c8"]]],
  ["amlodipine", "tablet", "5 mg", [["Amdocal 5", "Beximco", 15, 82.35, "#d13b6a", "#d8f1ff", "#ffffff", 10], ["Camlodin 5", "Square", 10, 50, "#0f8577", "#fff2b8"], ["Amlopin 5", "ACME", 10, 55, "#4c56a8", "#ffdccc"]]],
  ["bisoprolol", "tablet", "2.5 mg", [["Bislol 2.5", "Opsonin", 14, 98, "#a01f3c", "#ffe7a6", "#f7d8dd", 5], ["Bisocor 2.5", "Square", 10, 70, "#1e6fae", "#d9f3e3"]]],
  ["atorvastatin", "tablet", "10 mg", [["Atova 10", "Beximco", 15, 180, "#234f8c", "#ffcf87", "#ffffff", 2], ["Anzitor 10", "Square", 10, 120, "#b0422a", "#dcefff"], ["Tiginor 10", "Incepta", 10, 115, "#0c7a55", "#ffe3ef"], ["ATV 10", "Delta", 10, 50, "#6b3f96", "#e9f7c3"]]],
  ["rosuvastatin", "tablet", "10 mg", [["Rosuva 10", "Square", 10, 240, "#c23a72", "#fff0d9", "#f4a9bd", 3], ["Rocovas 10", "Incepta", 10, 200, "#28628f", "#fbdce4", "#f0b3a4"]]],
  ["clopidogrel", "tablet", "75 mg", [["Clopid 75", "Drug International", 14, 168.7, "#94204e", "#ffe2b8", "#f0a4b5", 2], ["Lopirel 75", "Incepta", 10, 120, "#1f7a86", "#ffd6dc", "#f3b9b4"], ["Anclog 75", "Square", 10, 120, "#314a9f", "#ffe8a8", "#f1aebb"]]],
  ["aspirin", "tablet", "75 mg", [["Ecosprin 75", "ACME", 14, 11.2, "#f0b400", "#a3131f", "#fff3c2", 20], ["Carva 75", "Square", 15, 12, "#d6402b", "#ffffff", "#ffe08a", 20]]],
  ["metformin", "tablet", "500 mg", [["Comet 500", "Square", 10, 50, "#1f56b3", "#ffffff", "#ffffff", 10], ["Nobesit 500", "Incepta", 10, 40, "#3a8a2e", "#fff0a8"], ["Oramet 500", "Drug International", 10, 40, "#c25312", "#dff0ff"], ["Informet 500", "Beximco", 10, 32, "#7a2a80", "#ffe3cf"]]],
  ["gliclazide", "tablet", "60 mg", [["Diamicron MR 60", "Servier", 15, 330, "#0f5f8e", "#f6dd8c", "#ffffff", 2], ["Comprid XR 60", "Square", 10, 120, "#a52a4a", "#e2f5d8"], ["Consucon 60 MR", "Incepta", 10, 120, "#2b7d64", "#ffe2c6"]]],
  ["insulin", "vial", "100 IU per ml, 10 ml", [["Mixtard 30", "Novo Nordisk", 1, 415, "#8a4a1c", "#ffffff"]]],
  ["levothyroxine", "tablet", "50 mcg", [["Thyrox 50", "Renata", 30, 75, "#5b3fa0", "#ffd3e3", "#ffffff", 3], ["Thyrin 50", "Square", 30, 67.5, "#0c7f86", "#fff0c9"]]],
  ["azithromycin", "tablet", "500 mg", [["Zimax 500", "Square", 6, 240, "#b8252f", "#dcecff", "#ffffff", 2], ["Azithrocin 500", "Beximco", 6, 240, "#1e5fa8", "#ffe1a3"]]],
  ["metronidazole", "tablet", "400 mg", [["Flagyl 400", "Synovia", 10, 17, "#1a4f9d", "#ffffff", "#f7edb0", 20], ["Filmet 400", "Beximco", 10, 17, "#b4531b", "#ffeec2", "#f7edb0"], ["Amodis 400", "Square", 10, 17, "#3a7d44", "#ffdfe2", "#f7edb0"]]],
  ["vitamin-c", "chewable tablet", "250 mg", [["Ceevit", "Square", 10, 19, "#f57c00", "#ffffff", "#f8a13a", 20], ["Vasco 250", "Opsonin", 10, 19, "#e0a800", "#c62828", "#f7b84a"], ["Ascobex", "Beximco", 10, 19, "#cf4a1c", "#ffe9a8", "#f8a13a"]]],
  ["vitamin-d3", "capsule", "40,000 IU", [["D-Rise 40000", "Beximco", 10, 350, "#f2a900", "#1f3b8a", "#f5b942"], ["Sun D 40000", "Delta", 10, 150, "#e8641b", "#fff3bf", "#f5b942"], ["D-Cap 40000", "Drug International", 10, 350, "#2d6fb0", "#ffe08a", "#f5b942"]]],
  ["vitamin-e", "softgel", "400 mg", [["E-Cap 400", "Drug International", 15, 105, "#2e7d32", "#ffe082", "#f2b63c", 4], ["E-Gel DS 400", "Renata", 10, 70, "#b5541c", "#fff0cf", "#f2b63c"]]],
  ["calcium-d", "tablet", "600 mg + 400 IU", [["Coralcal-DX", "Radiant", 10, 200, "#ef7d6a", "#ffffff", "#ffffff", 3], ["Marincal-DX", "Incepta", 10, 170, "#1679a5", "#e3f7f5"]]],
  ["vitamin-b", "tablet", "100 mg + 200 mg + 200 mcg", [["Neuro-B", "Square", 30, 345, "#c2283e", "#ffe4b0", "#e5637a"], ["Neurobest", "Renata", 10, 115, "#19637c", "#ffd4c2", "#f0a0a0"], ["Neuralgin", "Ibn Sina", 10, 60, "#5e8c1f", "#fff2c2", "#e58e8e"]]],
  ["b-complex-zinc", "tablet", "daily", [["Xinc B", "Eskayef", 30, 105, "#e0671a", "#fff0d0", "#d9793a"], ["Bicozin", "Square", 30, 90, "#6d2f8f", "#ffe08a", "#c77b3f"]]],
  ["iron", "tablet", "48 mg + 0.5 mg + 22.5 mg", [["Hemofix FZ", "Beximco", 10, 70, "#a1182f", "#ffd9d9", "#a8324a", 5], ["Feglo-FZ", "ACI", 10, 70, "#35407f", "#ffcfd8", "#94384f"]]],
  ["folic-acid", "tablet", "5 mg", [["Folison", "Jayson", 10, 3.5, "#4b9b3d", "#fff3b8", "#f6e27a", 25]]],
];

const kinds: Record<string, string> = { tablet: "strip", "chewable tablet": "strip", caplet: "caplets", capsule: "caps", softgel: "gels", syrup: "syrup", sachet: "sachet", inhaler: "inhaler", vial: "vial" };
const vit: Record<string, CatId> = { "Vitamins and minerals": "supplements", "Diabetes medicine": "diabetes" };
const medicine = meds.flatMap(([gen, form, strength, list]) => list.map(([name, maker, n, mrp, main, second, inside, box]): Product => {
  const g = generics[gen], fam = gen === "ors" ? "sachet" : form;
  return { slug: slugOf(name), name, sub: form === "syrup" ? `Syrup, ${strength}` : form === "sachet" ? `Sachet, ${strength}` : `${strength} ${form}`, cat: "medicine", sec: g.sec, also: vit[g.sec] ? [vit[g.sec]] : [], probs: g.probs, maker, mrp, price: r2(mrp * 0.9), plain: g.plain, look: [kinds[fam] ?? "strip", main, second, inside], rx: g.rx, gen, unit: ["syrup", "vial", "inhaler"].includes(form) ? (form === "syrup" ? "bottle" : form) : form.replace("chewable ", ""), n, box };
}));

/* ------------------------------------------------------------------ everything else
   [name, size, category, shelf, maker, printed price, our price, one plain sentence, look, more] */
type R = [name: string, sub: string, cat: CatId, sec: string, maker: string, mrp: number, price: number, plain: string, look: Look, more?: { slug?: string; also?: CatId[]; probs?: ProblemId[]; milk?: boolean; gen?: string }];
const rest: R[] = [
  ["Omron HEM-7120", "Blood pressure monitor", "devices", "Blood pressure", "Omron", 4427, 4200, "Upper-arm monitor. One button, and it remembers your last reading.", ["bp", "#f4f6fa", "#1f5fae"], { probs: ["pressure"] }],
  ["Microlife BP A2 Classic", "Blood pressure monitor", "devices", "Blood pressure", "Microlife", 2675, 2327, "Upper-arm monitor with a large, easy display.", ["bp", "#e9edf2", "#0f8577"], { probs: ["pressure"] }],
  ["Contour Plus Meter", "Blood glucose meter", "devices", "Blood sugar", "Ascensia", 1650, 1568, "Checks blood sugar in 5 seconds from a small drop.", ["gluco", "#1c2b5e", "#8fd0f5"], { also: ["diabetes"], probs: ["diabetes"] }],
  ["Accu-Chek Instant S Meter", "Blood glucose meter", "devices", "Blood sugar", "Roche", 3430, 3190, "Shows at a glance if your sugar is low, normal or high.", ["gluco", "#f2f4f8", "#1f6fd1"], { also: ["diabetes"], probs: ["diabetes"] }],
  ["Accu-Chek Instant Strips", "25 test strips", "diabetes", "Test strips", "Roche", 775, 736, "For Accu-Chek Instant meters only.", ["strips", "#2a63c4", "#ffd23c"], { also: ["devices"], probs: ["diabetes"] }],
  ["Contour Plus Strips", "25 test strips", "diabetes", "Test strips", "Ascensia", 695, 660, "For Contour Plus meters only.", ["strips", "#1c2b5e", "#8fd0f5"], { also: ["devices"], probs: ["diabetes"] }],
  ["VivaChek Ino Strips", "25 test strips", "diabetes", "Test strips", "VivaChek", 550, 500, "For VivaChek Ino meters only.", ["strips", "#12806a", "#ffffff"], { probs: ["diabetes"] }],
  ["Insulin Syringe", "100 IU, 1 piece", "diabetes", "Needles and lancets", "Medica", 11, 10, "For U-100 insulin. Use each one once.", ["syringe", "#f08a1c", "#ffffff"], { also: ["firstaid"], probs: ["diabetes"] }],
  ["NovoFine Pen Needle", "32G, 1 piece", "diabetes", "Needles and lancets", "Novo Nordisk", 12.15, 12, "A thin needle for insulin pens. Use each one once.", ["carton", "#17498f", "#ffd23c"], { probs: ["diabetes"] }],
  ["Blood Lancets", "Box of 100", "diabetes", "Needles and lancets", "Assorted", 80, 70, "For a finger prick before a sugar test.", ["carton", "#c62342", "#ffffff"], { probs: ["diabetes"] }],
  ["Zerocal Sachets", "75 sachets", "diabetes", "Sugar-free", "Square", 250, 235, "Sweetens tea and coffee with almost no calories.", ["carton", "#2b9a5b", "#e9f8c6"], { also: ["food"], probs: ["diabetes"] }],
  ["Zerocal Tablets", "100 tablets", "diabetes", "Sugar-free", "Square", 140, 120, "Small sweetener tablets for tea and coffee.", ["tub", "#ffffff", "#2b9a5b"], { also: ["food"], probs: ["diabetes"] }],
  ["Marks Diabetic Diet", "400 g", "diabetes", "Sugar-free", "Marks", 1400, 1380, "Milk drink made for people with diabetes.", ["tin", "#1f4f9e", "#f7c948"], { also: ["food"], probs: ["diabetes"] }],
  ["Digital Thermometer", "LCD, with beep", "devices", "Fever and oxygen", "Top Thermo", 170, 150, "Shows body temperature in about a minute.", ["thermo", "#ffffff", "#2f8fd6"], { probs: ["fever"] }],
  ["Jumper Oximeter", "Fingertip, JPD-500D", "devices", "Fever and oxygen", "Jumper", 1650, 1600, "Clip it on a finger to see oxygen and pulse.", ["oxi", "#2f6fd0", "#ffffff"], { probs: ["asthma"] }],
  ["Camry Weight Scale", "Digital, up to 180 kg", "devices", "Weight and comfort", "Camry", 1500, 1250, "Glass bathroom scale with a clear screen.", ["scale", "#cfe8f7", "#1b1e46"], { slug: "camry-scale" }],
  ["Hot Water Bag", "2 litre, with cover", "devices", "Weight and comfort", "Assorted", 350, 299, "Warmth for back pain and period cramps.", ["hotbag", "#d6334a", "#ffffff"], { probs: ["period", "bone"] }],
  ["Pill Cutter", "With storage", "devices", "Weight and comfort", "Assorted", 160, 121, "Cuts a tablet into two even halves.", ["cutter", "#8fd0f5", "#ffffff"]],

  ["Viodin Solution", "10% povidone iodine, 100 ml", "firstaid", "Clean and cover", "Square", 90, 81, "Cleans cuts and wounds and stops germs.", ["bottle", "#7a3414", "#f6c667"], { probs: ["wound"], also: ["medicine"] }],
  ["Savlon Antiseptic Cream", "30 g", "firstaid", "Clean and cover", "ACI", 60, 58, "For small cuts, scratches and insect bites.", ["tube", "#ffffff", "#1c8b4b"], { slug: "savlon-cream", probs: ["wound"] }],
  ["Hyperoxi", "Hydrogen peroxide solution", "firstaid", "Clean and cover", "Assorted", 36, 34, "For cleaning the skin around a small wound.", ["bottle", "#2c6fbf", "#ffffff"], { probs: ["wound"] }],
  ["One-Time Bandage", "Box of 100", "firstaid", "Clean and cover", "Assorted", 100, 94, "Small sticky bandages for everyday cuts.", ["plaster", "#f6e3cf", "#d6334a"], { probs: ["wound"] }],
  ["Alcohol Pads", "Box of 100", "firstaid", "Clean and cover", "Assorted", 80, 74, "Cleans the skin before an injection.", ["carton", "#e7f3fb", "#1d57b8"], { probs: ["wound", "diabetes"], also: ["diabetes"] }],
  ["Face Mask, 3 layers", "Box of 50", "firstaid", "Masks and hands", "Assorted", 180, 150, "Disposable masks with soft ear loops.", ["mask", "#8fd0f5", "#ffffff"], { slug: "face-mask-50", probs: ["cold"] }],
  ["Hexisol Hand Rub", "250 ml", "firstaid", "Masks and hands", "ACI", 140, 130, "Kills germs on hands without water.", ["pump", "#e9f6ff", "#1a73b8"]],
  ["Thai Adult Diaper, L", "Pant system, 10 pieces", "firstaid", "Care for older people", "Thai", 760, 667, "Pull-up diaper for adults, size L.", ["bag", "#3a86c8", "#ffffff"], { slug: "adult-diaper-l" }],
  ["Aspire Underpads", "10 pieces", "firstaid", "Care for older people", "Aspire", 850, 819, "Keeps the bed dry for someone who stays in bed.", ["bag", "#6fb8a8", "#ffffff"]],

  ["Centrum Women", "120 tablets", "supplements", "Multivitamins", "Centrum", 3000, 2970, "A daily multivitamin made for women.", ["tub", "#ffffff", "#b03a86"], { probs: ["weak"] }],
  ["Revital H Women", "30 tablets", "supplements", "Multivitamins", "Sun Pharma", 1165, 1048, "Multivitamin with ginseng for busy days.", ["gels2", "#c8323f", "#ffe1ec", "#c4202c"], { probs: ["weak"] }],
  ["Garlic Oil Softgels", "1500 mg, 100 softgels", "supplements", "Omega and herbs", "NOW Foods", 2990, 1700, "Garlic oil in a softgel, without the smell.", ["gels2", "#c98a1e", "#f8d98c", "#e2a12c"], { probs: ["heart"] }],
  ["Calcium Magnesium Zinc", "100 caplets", "supplements", "Calcium and minerals", "Puritan's Pride", 2490, 1400, "Three minerals for bones and muscles.", ["gels2", "#2f7d63", "#f1e6c4", "#f6f3ea"], { probs: ["bone"] }],
  ["Ashwagandha KSM-66", "60 capsules", "supplements", "Omega and herbs", "Applied Nutrition", 3850, 2145, "Ashwagandha root extract in a capsule.", ["gels2", "#3a4a3f", "#d9b45a", "#c9b38a"], { slug: "ashwagandha-ksm66" }],

  ["Supermom Baby Pants, L", "8 to 15 kg, 48 pieces", "baby", "Diapers and wipes", "Supermom", 1200, 960, "Pull-up diaper pants for active babies.", ["bag", "#f7a9c0", "#ffffff"], { slug: "supermom-pants-l", probs: ["babycare"] }],
  ["Bashundhara Diapant, XL", "12 to 17 kg, 32 pieces", "baby", "Diapers and wipes", "Bashundhara", 890, 670, "Everyday diaper pants, size XL.", ["bag", "#58b7e8", "#fff1a8"], { slug: "bashundhara-diapant-xl", probs: ["babycare"] }],
  ["Happy Nappy Wipes", "20 wipes", "baby", "Diapers and wipes", "Fresh", 50, 45, "Soft wet wipes for hands, face and changing.", ["wipes", "#a9dcf5", "#ffffff"], { probs: ["babycare"] }],
  ["Sudocrem", "Diaper rash cream, 125 g", "baby", "Baby skin and hair", "Teva", 1000, 690, "Calms and protects skin from diaper rash.", ["jar", "#e9edf2", "#d6334a"], { probs: ["babycare"] }],
  ["Himalaya Baby Lotion", "200 ml", "baby", "Baby skin and hair", "Himalaya", 390, 315, "Light lotion with almond and olive oil.", ["shampoo", "#ffffff", "#5bb8a0"], { probs: ["babycare"] }],
  ["Johnson's Baby Shampoo", "100 ml", "baby", "Baby skin and hair", "Johnson's", 500, 299, "Gentle shampoo that does not sting the eyes.", ["shampoo", "#f8c62c", "#ffffff"], { probs: ["babycare"] }],
  ["Meril Baby Oil", "100 ml", "baby", "Baby skin and hair", "Square Toiletries", 280, 270, "Massage oil for soft baby skin.", ["shampoo", "#fbe3a0", "#e2607c"], { probs: ["babycare"] }],
  ["Twinkle Feeder", "150 ml", "baby", "Feeding", "Twinkle", 120, 120, "Feeding bottle with a soft nipple.", ["feeder", "#8fd0f5", "#f7a9c0"], { milk: true }],
  ["Biomil 1", "Infant formula, 0 to 6 months, 350 g", "baby", "Feeding", "Biomil", 650, 650, "Infant formula. Use it only when a doctor advises.", ["tin", "#ffffff", "#2a63c4"], { milk: true }],
  ["Avent Manual Breast Pump", "SCF430/01", "baby", "For mothers", "Philips", 5750, 3450, "Quiet hand pump that is easy to clean.", ["pumpbottle", "#f0f3f8", "#b79ad6"], { probs: ["babycare"] }],
  ["Breast Milk Storage Bags", "200 ml, 25 pieces", "baby", "For mothers", "Momeasy", 790, 520, "Clean, sealed bags for the fridge or freezer.", ["carton", "#e6def5", "#7a55b5"], { probs: ["babycare"] }],

  ["Senora Confidence", "Regular flow, 16 pads", "women", "Pads", "Square Toiletries", 165, 157, "Soft pads with wings for regular days.", ["bag", "#7a3fa8", "#ffd3e6"], { probs: ["period"] }],
  ["Freedom Heavy Flow", "16 pads", "women", "Pads", "ACI", 200, 180, "Longer pads for heavy days.", ["bag", "#d6336c", "#ffffff"], { probs: ["period"] }],
  ["Joya All Night", "Wings, 8 pads", "women", "Pads", "SMC", 115, 105, "Extra-long pads for the night.", ["bag", "#2b3a8c", "#f7b3cf"], { probs: ["period"] }],
  ["Whisper Ultra XL", "With wings, 15 pads", "women", "Pads", "Whisper", 499, 479, "Thin pads for heavy flow.", ["bag", "#1fa38a", "#ffffff"], { probs: ["period"] }],
  ["V Wash", "Intimate wash, 100 ml", "women", "Intimate care", "V Wash", 499, 475, "Gentle wash for daily outer use.", ["pump", "#f6c9dc", "#a3245f"]],
  ["Freedom Intimate Wash", "100 ml", "women", "Intimate care", "ACI", 200, 190, "Mild daily wash for outer use.", ["shampoo", "#ffd9e6", "#d6336c"]],
  ["Veet Cream", "Normal skin, 50 g", "women", "Hair removal", "Veet", 210, 179, "Removes hair in a few minutes. Test on a small area first.", ["tube", "#f59ab5", "#ffffff"]],
  ["Aloe Vera Wax Strips", "All skin types", "women", "Hair removal", "Beauty Formulas", 299, 275, "Ready-to-use wax strips.", ["carton", "#bfe3b4", "#2f7d4f"]],

  ["Panther", "Dotted condom, 3 pieces", "wellness", "Condoms", "SMC", 25, 22, "Dotted latex condoms.", ["packet", "#1b1e46", "#f7a600"]],
  ["U & Me", "Long Love condom, 3 pieces", "wellness", "Condoms", "SMC", 70, 65, "Latex condoms that help you last longer.", ["packet", "#b3132b", "#ffd9c9"], { slug: "u-and-me" }],
  ["Moods Ultra Thin", "Condom, 3 pieces", "wellness", "Condoms", "Moods", 65, 61.75, "Very thin latex condoms.", ["packet", "#3b2a78", "#d6c9f7"]],
  ["Durex Love", "Easy On condom, 12 pieces", "wellness", "Condoms", "Durex", 1860, 1200, "Shaped to put on easily.", ["packet", "#1a62b5", "#ffffff"]],
  ["KY Jelly", "Personal lubricant, 50 g", "wellness", "Lubricants", "K-Y", 450, 350, "Water-based gel. Safe with latex condoms.", ["tube", "#eaf3fb", "#2464c9"]],
  ["Eazy Jelly", "Personal lubricant, 50 g", "wellness", "Lubricants", "Eazy", 175, 164, "Water-based gel for everyday comfort.", ["tube", "#d5efe6", "#0f8577"]],
  ["Pregnancy Test", "Cassette, 1 test", "wellness", "Tests", "Freedom", 60, 54, "Use it from the first day of a late period.", ["testkit", "#ffffff", "#e2607c"], { also: ["women"], probs: ["pregnancy"] }],
  ["Ovulation Test Strips", "1 pack", "wellness", "Tests", "Sweet Honey", 100, 70, "Shows the days when pregnancy is most likely.", ["testkit", "#ffffff", "#6a55c2"], { also: ["women"], probs: ["pregnancy"] }],
  ["Norix 1", "Emergency pill, 1 tablet", "wellness", "Family planning", "SMC", 75, 71, "The emergency pill. Works best as soon as possible, within 72 hours.", ["strip1", "#5fae7d", "#ffffff", "#ffffff"], { gen: "levonorgestrel", also: ["women"] }],
  ["Femicon", "28 pills", "wellness", "Family planning", "SMC", 42, 40, "A daily pill for family planning.", ["strip28", "#f29cb7", "#2b3a8c", "#ffffff"], { gen: "oral-pill", also: ["women"] }],

  ["CeraVe Moisturising Cream", "56 ml", "skin", "Moisturisers", "CeraVe", 1760, 1295, "Rich cream for normal to dry skin.", ["jar", "#ffffff", "#1f6fb8"], { slug: "cerave-cream", probs: ["skin"] }],
  ["Vaseline Gluta-Hya", "Serum-in-lotion, 200 ml", "skin", "Moisturisers", "Vaseline", 700, 592, "Light body lotion that sinks in fast.", ["pump", "#f7c1cf", "#b5204e"], { probs: ["skin"] }],
  ["Niacinamide 10% + Zinc 1%", "Serum, 30 ml", "skin", "Serums", "The Ordinary", 1850, 1090, "Serum for oily skin and marks left by pimples.", ["dropper", "#e8eaee", "#20242c"], { slug: "ordinary-niacinamide", probs: ["skin"] }],
  ["Glycolic Acid 7% Toner", "240 ml", "skin", "Serums", "The Ordinary", 4175, 2890, "Night toner for dull skin. Use sunscreen the next day.", ["shampoo", "#d9dde2", "#20242c"], { slug: "ordinary-glycolic" }],
  ["COSRX Salicylic Cleanser", "150 ml", "skin", "Face wash", "COSRX", 1500, 1050, "Daily face wash for skin with pimples.", ["tube", "#ffffff", "#d23c3c"], { probs: ["skin"] }],
  ["Bioderma Sebium Gel", "200 ml", "skin", "Face wash", "Bioderma", 2300, 1645, "Foaming wash for oily skin.", ["tube", "#bfe6d3", "#0f7d64"], { slug: "bioderma-sebium", probs: ["skin"] }],
  ["Simple Facial Wash", "Vitamin B5 + E, 150 ml", "skin", "Face wash", "Simple", 800, 699, "Mild face wash with no perfume or colour.", ["tube", "#d8f0d0", "#3d8b40"], { probs: ["skin"] }],
  ["Pond's Daily Face Wash", "50 g", "skin", "Face wash", "Pond's", 100, 86, "Everyday face wash for soft skin.", ["tube", "#fbd3de", "#c2336b"], { slug: "ponds-face-wash" }],
  ["Skin Cafe Sunscreen", "SPF 50 PA+++, 60 g", "skin", "Sunscreen", "Skin Cafe", 650, 555, "Broad sun protection for face and neck.", ["tube", "#ffd45c", "#ffffff"]],
  ["Centella Sun Serum", "SPF 50+ PA++++, 50 ml", "skin", "Sunscreen", "SKIN1004", 2100, 1500, "Light sun serum that leaves no white cast.", ["tube", "#eef2ea", "#7a9a5c"], { slug: "skin1004-sun-serum" }],

  ["Mamaearth Onion Shampoo", "250 ml", "hair", "Shampoo", "Mamaearth", 699, 550, "Shampoo with onion oil for weak hair.", ["pump", "#a04a7a", "#f7e3c8"], { probs: ["hairfall"] }],
  ["Tresemme Keratin Smooth", "580 ml", "hair", "Shampoo", "TRESemmé", 850, 575, "Salon-size shampoo for frizzy hair.", ["pump", "#16181f", "#c4a35a"], { slug: "tresemme-keratin" }],
  ["Select Plus Shampoo", "Anti-dandruff, 75 ml", "hair", "Dandruff", "Square Toiletries", 215, 207, "Medicated shampoo for dandruff.", ["shampoo", "#1d57b8", "#bfe3fa"], { probs: ["hairfall"] }],
  ["Nizoder Shampoo", "Ketoconazole 2%, 120 ml", "hair", "Dandruff", "Unimed Unihealth", 300, 285, "Medicated shampoo for strong dandruff. Leave on for 3 to 5 minutes, then rinse.", ["shampoo", "#e2452f", "#ffffff"], { also: ["medicine"], probs: ["hairfall"] }],
  ["Dove Conditioner", "Intense repair, 170 ml", "hair", "Oil and conditioner", "Dove", 300, 218, "Conditioner for dry, damaged hair.", ["tube", "#ffffff", "#2a5fa8"]],
  ["Parachute Onion Oil", "Advansed Secrets, 200 ml", "hair", "Oil and conditioner", "Marico", 240, 180, "Coconut and onion hair oil.", ["shampoo", "#7d2f5b", "#f6d37a"], { probs: ["hairfall"] }],
  ["Streax Walnut Serum", "115 ml", "hair", "Oil and conditioner", "Streax", 500, 350, "A few drops make hair smooth and shiny.", ["dropper", "#c98a3c", "#3a1f10"]],
  ["Kirkland Minoxidil 5%", "60 ml", "hair", "Hair growth", "Kirkland", 1490, 799, "For hair loss in men. Results take about 4 months.", ["dropper", "#ffffff", "#c62828"], { slug: "kirkland-minoxidil", probs: ["hairfall"] }],

  ["Himalaya Toothpaste", "Total Fresh, 80 g", "personal", "Teeth", "Himalaya", 127, 99, "Herbal toothpaste for fresh breath.", ["tube", "#2f9e5b", "#ffffff"]],
  ["Dettol Body Wash", "Refill pouch, 170 ml", "personal", "Bath and hands", "Dettol", 99, 94, "Refreshing body wash in a refill pack.", ["pouch", "#7fcf8f", "#1a6b3a"]],
  ["Dettol Skincare Soap", "25 g", "personal", "Bath and hands", "Dettol", 15, 15, "A small bar for travel or guests.", ["soap", "#f29cb7", "#ffffff"], { slug: "dettol-soap" }],
  ["Sepnil Hand Sanitizer", "40 ml", "personal", "Bath and hands", "Square Toiletries", 80, 75, "Fits in a pocket or a school bag.", ["shampoo", "#d7f0fb", "#1b8dc9"], { also: ["firstaid"] }],
  ["Ice Blast Powder", "Prickly heat, 100 g", "personal", "Bath and hands", "Perfect Care", 70, 60, "Cools itchy heat rash in summer.", ["shaker", "#4fb3e0", "#ffffff"]],
  ["Muuchstac Face Wash", "Ocean, for men, 100 ml", "personal", "For men", "Muuchstac", 950, 490, "Deep-cleaning face wash for men.", ["tube", "#123a5c", "#4fc0e8"], { also: ["skin"] }],
  ["Bellavita Klub", "Eau de parfum, 100 ml", "personal", "Perfume", "Bellavita", 1350, 1099, "Warm, woody perfume for men.", ["perfume", "#c98a3c", "#1b1e46"]],
  ["Bellavita Glam", "Eau de parfum, 100 ml", "personal", "Perfume", "Bellavita", 1350, 1099, "Soft, floral perfume for women.", ["perfume", "#f29cb7", "#8c1f4a"]],

  ["Quaker Oats", "450 g", "food", "Breakfast", "Quaker", 350, 330, "Whole-grain oats. Ready in 3 minutes.", ["pouch", "#d8372b", "#f6e7c8"], { probs: ["heart"] }],
  ["Oats and Chia", "500 g", "food", "Breakfast", "Food Care", 395, 350, "Oats mixed with chia seeds.", ["pouch", "#c9a66b", "#4a2f16"]],
  ["Horlicks", "400 g", "food", "Health drinks", "Horlicks", 350, 343, "Malted drink for the family.", ["jarfood", "#f0a21a", "#1f3b8a"], { slug: "horlicks-400" }],
  ["SMC Fruity", "Orange electrolyte drink, 10 g", "food", "Health drinks", "SMC", 8, 7.2, "Orange electrolyte drink for hot days. Not for diarrhoea.", ["sachet", "#f57c00", "#ffe9b3"]],
  ["Nutrilife Cranberry", "1 litre", "food", "Health drinks", "Nutrilife", 410, 399, "Cranberry juice drink.", ["juice", "#a81434", "#ffd9df"]],
  ["Ama Sugar-Free Coffee", "10 sticks", "food", "Sugar-free", "Ama", 150, 145, "3-in-1 coffee without added sugar.", ["carton", "#5a341c", "#f2d9b0"], { also: ["diabetes"] }],
  ["Acure Almonds", "Premium, 250 g", "food", "Snacks", "Acure", 490, 450, "Whole raw almonds.", ["pouch", "#e9dcc3", "#8a4b12"]],

  ["Dabur Honey", "250 g", "herbal", "Honey and vinegar", "Dabur", 300, 280, "Pure honey. Not for babies under one year.", ["honey", "#e39a1c", "#c62828"], { also: ["food"], probs: ["cold"] }],
  ["Karkuma Organic Honey", "400 g", "herbal", "Honey and vinegar", "Karkuma", 750, 675, "Organic honey. Not for babies under one year.", ["honey", "#c9761a", "#1f5e4a"], { also: ["food"] }],
  ["Bragg Apple Cider Vinegar", "473 ml", "herbal", "Honey and vinegar", "Bragg", 1090, 1050, "Raw vinegar. Always mix it with water.", ["glass", "#c98326", "#f7d64a"], { slug: "bragg-vinegar" }],
  ["Ashwagandha Powder", "100 g", "herbal", "Powders and seeds", "Assorted", 160, 152, "Ground ashwagandha root. অশ্বগন্ধা গুঁড়া।", ["pouch", "#d9c39a", "#5a4320"]],
  ["Trifala Powder", "Acure", "herbal", "Powders and seeds", "Acure", 80, 70.4, "Amla, haritaki and bahera. ত্রিফলা গুঁড়া।", ["pouch", "#b9c48a", "#3f5a1f"], { probs: ["gastric"] }],
  ["Moringa Powder", "80 g", "herbal", "Powders and seeds", "Neofarmers", 399, 329, "Dried moringa leaf. সজনে পাতা গুঁড়া।", ["pouch", "#6fa84a", "#f4f0d0"]],
  ["Chia Seed", "100 g", "herbal", "Powders and seeds", "Acure", 145, 127.6, "Soak in water for 15 minutes before eating.", ["pouch", "#e6e2ec", "#3c3350"], { also: ["food"] }],
  ["Turmeric Ginger Tea", "30 tea bags", "herbal", "Tea and syrup", "Dr. H&H", 190, 157, "Caffeine-free spiced tea.", ["carton", "#e8901c", "#5a2a0c"], { probs: ["cold"] }],
  ["Adovas Syrup", "Herbal cough syrup, 100 ml", "herbal", "Tea and syrup", "Square", 75, 70, "Basak leaf syrup for a cough with phlegm.", ["syrup", "#2f7d4f", "#e5f2c4"], { also: ["medicine"], probs: ["cold"] }],

  ["Calcarea Phosphorica 12X", "Biochemic tablets, 450 g", "homeopathy", "Biochemic tablets", "Pragati Homoeo", 950, 902.5, "Biochemic tablets for those who use homeopathy.", ["tub", "#f3efe2", "#1f5e4a"], { slug: "calcarea-phos" }],
  ["Natrum Phosphoricum 12X", "Biochemic tablets, 450 g", "homeopathy", "Biochemic tablets", "Pragati Homoeo", 950, 902.5, "Biochemic tablets for those who use homeopathy.", ["tub", "#f3efe2", "#a3245f"], { slug: "natrum-phos" }],
  ["Kali Muriaticum 12X", "Biochemic tablets, 450 g", "homeopathy", "Biochemic tablets", "Pragati Homoeo", 950, 902.5, "Biochemic tablets for those who use homeopathy.", ["tub", "#f3efe2", "#22449c"], { slug: "kali-mur" }],
  ["Silicea 12X", "Biochemic tablets, 450 g", "homeopathy", "Biochemic tablets", "Pragati Homoeo", 950, 902.5, "Biochemic tablets for those who use homeopathy.", ["tub", "#f3efe2", "#c25a00"], { slug: "silicea" }],

  ["HIT Mosquito Spray", "Lime fresh, 475 ml", "home", "Mosquitoes and insects", "Godrej", 390, 385, "Kills mosquitoes. Leave the room for 15 minutes.", ["spray", "#1c1f27", "#c6e03a"], { slug: "hit-mosquito", probs: ["mosquito"] }],
  ["Good Knight Power Activ+", "Machine and refill", "home", "Mosquitoes and insects", "Godrej", 180, 175, "Plug-in liquid that works all night.", ["carton", "#d32f2f", "#ffe14a"], { slug: "good-knight", probs: ["mosquito"] }],
  ["Odomos Cream", "Mosquito repellent, 50 g", "home", "Mosquitoes and insects", "Dabur", 180, 160, "Put it on open skin to keep mosquitoes away.", ["tube", "#f7941d", "#1d4fa0"], { probs: ["mosquito", "babycare"] }],
  ["Domex Lime", "Toilet cleaner, 750 ml", "home", "Cleaning", "Domex", 180, 126, "Thick cleaner that kills germs in the toilet.", ["cleaner", "#1c4fa8", "#b8dc3a"]],
  ["Wheel Powder", "Clean and Fresh, 500 g", "home", "Cleaning", "Wheel", 85, 79, "Washing powder for everyday clothes.", ["pouch", "#2a9a4a", "#ffe14a"]],
  ["Proclean Garbage Bags", "15 to 30 litres, 50 pieces", "home", "Cleaning", "Proclean", 280, 240, "Strong bags on a roll.", ["carton", "#2b2f36", "#f2b61c"]],
  ["Odonil Lavender Spray", "300 ml", "home", "Fresh air", "Dabur", 340, 323, "Room spray with a lavender scent.", ["spray", "#8f6cc4", "#ffffff"], { slug: "odonil-lavender" }],

  ["Wanpy Kitten Food", "Chicken, dry, 500 g", "pet", "Cat food", "Wanpy", 500, 400, "Grain-free dry food for kittens.", ["pouch", "#f2a7b8", "#5a2540"], { slug: "wanpy-kitten" }],
  ["Whiskas Tuna", "Adult, 80 g pouch", "pet", "Cat food", "Whiskas", 100, 82, "Wet food for grown cats.", ["sachet", "#6a2c91", "#ffd23c"]],
  ["SmartHeart Kitten Pouch", "Tuna in jelly, 85 g", "pet", "Cat food", "SmartHeart", 91, 85, "Soft wet food for kittens.", ["sachet", "#e4572e", "#fff0d0"], { slug: "smartheart-kitten" }],
  ["Happy Life Dog Food", "Chicken, dry, 2.5 kg", "pet", "Dog food", "Versele-Laga", 1600, 1450, "Dry food for grown dogs of any breed.", ["bag", "#2f7d4f", "#f7e3b0"]],
  ["Chicken Dog Treat", "Oven roasted, 100 g", "pet", "Dog food", "Wanpy", 600, 520, "Chewy chicken treats for training.", ["pouch", "#b5652b", "#fff0d9"]],
  ["Tidy Cats Litter", "Lavender, 5 litres", "pet", "Clean and groom", "Tidy Cats", 450, 300, "Clumping litter that holds the smell.", ["bag", "#8a78c9", "#fff3b8"]],
  ["Bengal Flea Shampoo", "250 ml", "pet", "Clean and groom", "Bengal", 400, 360, "Shampoo against fleas and ticks.", ["shampoo", "#1f8a8a", "#ffe7a6"]],
];

const other = rest.map(([name, sub, cat, sec, maker, mrp, price, plain, look, more = {}]): Product => ({ slug: more.slug ?? slugOf(name), name, sub, cat, sec, maker, mrp, price, plain, look, also: more.also ?? [], probs: more.probs ?? [], rx: false, milk: more.milk, gen: more.gen }));
export const products: Product[] = [...medicine, ...other];
const map = new Map(products.map((p) => [p.slug, p]));
export const product = (slug: string) => map.get(slug);
/** The real photo when we have one (lib/photos.ts), else our own drawing. */
export const pic = (slug: string) => `${base}/${photos[slug] ? "photos" : "packs"}/${slug}.webp`;

export const off = (p: Product) => (p.milk ? 0 : Math.round((1 - p.price / p.mrp) * 100));
/** Price of one tablet or capsule. */
export const each = (p: Product) => (p.n && p.n > 1 ? r2(p.price / p.n) : 0);
export const packOf = (p: Product) => (p.gen && p.unit && p.n ? (p.n > 1 ? `Strip of ${p.n} ${p.unit}s` : p.unit === "sachet" ? "1 sachet" : `1 ${p.unit}`) : p.sub);
export const generic = (p: Product): Generic | undefined => (p.gen ? generics[p.gen] : undefined);
export const sameAs = (p: Product) => products.filter((x) => x.gen && x.gen === p.gen).sort((a, b) => (each(a) || a.price) - (each(b) || b.price));
export const inCat = (id: string) => products.filter((p) => p.cat === id || p.also.includes(id as CatId));
export const shelves = (id: string) => [...new Set(products.filter((p) => p.cat === id).map((p) => p.sec))];
export const makers = [...new Set(products.map((p) => p.maker))].filter((m) => m !== "Assorted").sort((a, b) => a.localeCompare(b));

if (process.env.NODE_ENV !== "production") {
  if (map.size !== products.length) throw new Error("Two products share a slug: " + products.map((p) => p.slug).filter((s, i, a) => a.indexOf(s) !== i));
  for (const c of cats) for (const s of c.show) if (!map.has(s)) throw new Error(`Category ${c.id} shows a missing product: ${s}`);
}
/** Twelve of the bigger discounts, a new set every day. */
export function todays(day: string): Product[] { const n = day.split("-").reduce((s, x) => s * 31 + +x, 7), good = products.filter((p) => off(p) >= 12 && p.cat !== "medicine" && p.cat !== "wellness"); return good.map((p, i) => ({ p, k: ((i + 1) * 7919 + n * 104729) % 997 })).sort((a, b) => a.k - b.k).slice(0, 12).map((x) => x.p); }
