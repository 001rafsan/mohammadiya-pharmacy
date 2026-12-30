/** Categories follow Arogga, Osudpotro and Apollo Pharmacy, joined where they overlap. `show` = the pictures on the shelf. */
export const cats = [
  { id: "medicine", name: "Medicines", bn: "ওষুধ", text: "Prescription and over-the-counter medicine, with the price of one tablet always shown.", show: ["napa-500", "seclo-20", "napa-syrup", "monas-10"] },
  { id: "diabetes", name: "Diabetes care", bn: "ডায়াবেটিস", text: "Meters, strips, needles and sugar substitutes.", show: ["contour-plus-meter", "accu-chek-instant-strips", "zerocal-sachets"] },
  { id: "devices", name: "Health devices", bn: "ডিভাইস", text: "Check pressure, sugar, fever and weight at home.", show: ["omron-hem-7120", "jumper-oximeter", "digital-thermometer"] },
  { id: "firstaid", name: "First aid and surgical", bn: "ফার্স্ট এইড", text: "Cuts, burns, clean hands, masks and care for older people.", show: ["viodin-solution", "one-time-bandage", "face-mask-50"] },
  { id: "supplements", name: "Vitamins and supplements", bn: "ভিটামিন", text: "Vitamins, calcium, iron and daily multivitamins.", show: ["centrum-women", "revital-h-women", "garlic-oil-softgels"] },
  { id: "baby", name: "Baby and mom", bn: "মা ও শিশু", text: "Diapers, wipes, lotion, feeding and care for new mothers.", show: ["supermom-pants-l", "himalaya-baby-lotion", "sudocrem", "twinkle-feeder"] },
  { id: "women", name: "Women's care", bn: "নারীর যত্ন", text: "Pads, intimate care and hair removal. Always sent in a plain packet.", show: ["senora-confidence", "v-wash", "veet-cream"] },
  { id: "wellness", name: "Sexual wellness", bn: "যৌন স্বাস্থ্য", text: "Condoms, family planning and tests. Always sent in a plain packet.", show: ["u-and-me", "pregnancy-test", "ky-jelly"] },
  { id: "skin", name: "Skin care", bn: "ত্বকের যত্ন", text: "Face wash, moisturiser, serum and sunscreen.", show: ["cerave-cream", "ordinary-niacinamide", "skin-cafe-sunscreen", "bioderma-sebium"] },
  { id: "hair", name: "Hair care", bn: "চুলের যত্ন", text: "Shampoo, oil and help for hair fall.", show: ["mamaearth-onion-shampoo", "parachute-onion-oil", "kirkland-minoxidil"] },
  { id: "personal", name: "Personal care", bn: "ব্যক্তিগত যত্ন", text: "Teeth, bath, shaving and perfume.", show: ["himalaya-toothpaste", "bellavita-klub", "dettol-body-wash"] },
  { id: "food", name: "Food and nutrition", bn: "খাবার ও পুষ্টি", text: "Oats, health drinks, sugar-free and electrolyte drinks.", show: ["quaker-oats", "horlicks-400", "smc-fruity"] },
  { id: "herbal", name: "Herbal", bn: "হারবাল", text: "Honey, herbs, teas and vinegar.", show: ["dabur-honey", "bragg-vinegar", "ashwagandha-powder"] },
  { id: "homeopathy", name: "Homeopathy", bn: "হোমিওপ্যাথি", text: "Biochemic tablets, for those who use them.", show: ["calcarea-phos", "natrum-phos"] },
  { id: "home", name: "Home care", bn: "ঘরের যত্ন", text: "Mosquitoes, floors, laundry and fresh air.", show: ["hit-mosquito", "domex-lime", "odomos-cream"] },
  { id: "pet", name: "Pet care", bn: "পোষা প্রাণী", text: "Food, litter and grooming for cats and dogs.", show: ["wanpy-kitten", "whiskas-tuna", "bengal-flea-shampoo"] },
] as const;
export type CatId = (typeof cats)[number]["id"];
export const cat = (id: string) => cats.find((c) => c.id === id);

/** `find` holds what people really type: English, Bangla and Banglish. */
export const problems = [
  { id: "fever", name: "Fever", bn: "জ্বর", find: "fever jor jwor jor temperature" },
  { id: "headache", name: "Headache", bn: "মাথাব্যথা", find: "headache matha betha migraine matha batha" },
  { id: "cold", name: "Cough and cold", bn: "সর্দি কাশি", find: "cough cold kashi sordi flu shordi thanda" },
  { id: "allergy", name: "Allergy", bn: "অ্যালার্জি", find: "allergy elergy chulkani itching sneezing hachi" },
  { id: "asthma", name: "Asthma", bn: "হাঁপানি", find: "asthma hapani shash koshto inhaler breathing" },
  { id: "gastric", name: "Gastric and acidity", bn: "গ্যাস্ট্রিক", find: "gastric gas acidity ulcer buk jala pet betha heartburn" },
  { id: "loose", name: "Loose motion", bn: "ডায়রিয়া", find: "diarrhea diarrhoea loose motion patla paykhana saline orsaline dehydration" },
  { id: "vomit", name: "Nausea and vomiting", bn: "বমি", find: "vomit vomiting nausea bomi" },
  { id: "pressure", name: "High blood pressure", bn: "উচ্চ রক্তচাপ", find: "pressure bp high blood pressure rokto chap hypertension" },
  { id: "heart", name: "Heart and cholesterol", bn: "হার্ট ও কোলেস্টেরল", find: "heart cholesterol hridrog hart" },
  { id: "diabetes", name: "Diabetes", bn: "ডায়াবেটিস", find: "diabetes sugar diabetis" },
  { id: "thyroid", name: "Thyroid", bn: "থাইরয়েড", find: "thyroid" },
  { id: "infection", name: "Infection", bn: "সংক্রমণ", find: "infection antibiotic" },
  { id: "weak", name: "Weakness and vitamins", bn: "দুর্বলতা", find: "weakness vitamin durbol tired tiredness iron anemia" },
  { id: "bone", name: "Bones and nerves", bn: "হাড় ও স্নায়ু", find: "bone calcium har joint nerve hat pa jhinjhin" },
  { id: "skin", name: "Pimples and skin", bn: "ব্রণ ও ত্বক", find: "acne pimple bron skin dry" },
  { id: "hairfall", name: "Hair fall and dandruff", bn: "চুল পড়া", find: "hair fall chul pora dandruff khushki" },
  { id: "wound", name: "Cuts and wounds", bn: "কাটা ছেঁড়া", find: "cut wound burn kata bandage antiseptic" },
  { id: "period", name: "Periods", bn: "মাসিক", find: "period mashik pad napkin menstruation" },
  { id: "pregnancy", name: "Pregnancy", bn: "গর্ভাবস্থা", find: "pregnancy pregnant gorbhoboti folic ovulation" },
  { id: "babycare", name: "Baby care", bn: "শিশুর যত্ন", find: "baby bachcha shishu rash diaper" },
  { id: "mosquito", name: "Mosquitoes", bn: "মশা", find: "mosquito mosha dengue" },
] as const;
export type ProblemId = (typeof problems)[number]["id"];
export const problem = (id: string) => problems.find((p) => p.id === id);
