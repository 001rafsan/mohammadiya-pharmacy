/** Everything you need to change before going live is in this file. */
export const site = {
  name: "Mohammadiya",
  bangla: "মোহাম্মদীয়া",
  tagline: "Medicine and health care, brought home",
  url: process.env.NEXT_PUBLIC_SITE ?? "https://mohammadiya.example",
  phone: "09600-000000",
  whatsapp: "01700-000000",
  email: "help@mohammadiya.example",
  hours: "Every day, 8 am to 11 pm",
  licence: "Drug licence number goes here",
  /** While this is true, search engines are asked to stay away. Set to false on launch day. */
  demo: true,
  /** One point for every ৳100 paid. One point is worth ৳1. */
  pointPer: 100,
  freeFrom: 999,
};

/** Speeds and prices follow the ones customers already know from Bangladeshi online pharmacies. */
export const speeds = [
  { id: "urgent", name: "Urgent", time: "in 2 to 4 hours", price: 130, zone: "dhaka" },
  { id: "next", name: "Next day", time: "in 24 to 36 hours", price: 60, zone: "dhaka" },
  { id: "courier", name: "Courier", time: "in 2 to 5 working days", price: 110, zone: "outside" },
] as const;
export type SpeedId = (typeof speeds)[number]["id"];

export const areas: { name: string; bn: string; zone: "dhaka" | "outside" }[] = [
  ...[["Dhanmondi", "ধানমন্ডি"], ["Mirpur", "মিরপুর"], ["Uttara", "উত্তরা"], ["Gulshan", "গুলশান"], ["Banani", "বনানী"], ["Mohammadpur", "মোহাম্মদপুর"], ["Bashundhara", "বসুন্ধরা"], ["Badda", "বাড্ডা"], ["Farmgate", "ফার্মগেট"], ["Motijheel", "মতিঝিল"], ["Khilgaon", "খিলগাঁও"], ["Jatrabari", "যাত্রাবাড়ী"], ["Old Dhaka", "পুরান ঢাকা"]].map(([name, bn]) => ({ name, bn, zone: "dhaka" as const })),
  ...[["Chattogram", "চট্টগ্রাম"], ["Sylhet", "সিলেট"], ["Khulna", "খুলনা"], ["Rajshahi", "রাজশাহী"], ["Barishal", "বরিশাল"], ["Rangpur", "রংপুর"], ["Mymensingh", "ময়মনসিংহ"], ["Cumilla", "কুমিল্লা"], ["Gazipur", "গাজীপুর"], ["Narayanganj", "নারায়ণগঞ্জ"], ["Cox's Bazar", "কক্সবাজার"], ["Bogura", "বগুড়া"], ["Jashore", "যশোর"], ["Other district", "অন্য জেলা"]].map(([name, bn]) => ({ name, bn, zone: "outside" as const })),
];

/** Sample prices for the membership. */
export const plusPlans = [{ name: "1 month", months: 1, price: 99 }, { name: "3 months", months: 3, price: 249 }, { name: "1 year", months: 12, price: 799 }];

export const codes = [
  { code: "PROTHOM", title: "First order", text: "15% off medicine, up to ৳150", off: 15, cap: 150, min: 300, only: "medicine", first: true },
  { code: "MAASH10", title: "A month of medicine", text: "10% more off when medicine is over ৳1,500", off: 10, cap: 400, min: 1500, only: "medicine", first: false },
  { code: "JOTNO", title: "Skin and hair", text: "12% off skin and hair care, up to ৳300", off: 12, cap: 300, min: 800, only: "skin,hair", first: false },
] as const;
