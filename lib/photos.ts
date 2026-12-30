/**
 * Real photos of the packs, in public/photos/<slug>.webp. A product that is not in this list shows our own drawing from public/packs.
 * All of them come from the Open Food Facts family of sites, under CC BY-SA 3.0: people may use them in a shop if they are credited, and the changed photos keep the same licence.
 * To use a photo of your own: save it as public/photos/<slug>.webp (640 x 640, clear background) and add the slug here with "own".
 */
const sites = { beauty: ["Open Beauty Facts", "https://world.openbeautyfacts.org/product/"], food: ["Open Food Facts", "https://world.openfoodfacts.org/product/"], pet: ["Open Pet Food Facts", "https://world.openpetfoodfacts.org/product/"], own: ["our shop", ""] } as const;
type Photo = keyof typeof sites | `${Exclude<keyof typeof sites, "own">} ${string}`;
export const photos: Record<string, Photo> = {
  "bioderma-sebium": "beauty 3401578653709",
  "cerave-cream": "beauty 3337875598996",
  "dove-conditioner": "beauty 8909106019690",
  "himalaya-baby-lotion": "beauty 8901138846411",
  "johnson-s-baby-shampoo": "beauty 6223000659243",
  "mamaearth-onion-shampoo": "beauty 8906087772187",
  "odomos-cream": "beauty 8901207037948",
  "simple-facial-wash": "beauty 8909106061781",
  "skin1004-sun-serum": "beauty 8809913830450",
  "tresemme-keratin": "beauty 0055451451093",
  "vaseline-gluta-hya": "beauty 8901030957048",
  "bragg-vinegar": "food 0074305701160",
  "centrum-women": "food 00160474",
  "nutrilife-cranberry": "food 8906038710299",
  "quaker-oats": "food 5000108478119",
  "whiskas-tuna": "pet 0112215703451",
};
/** Where a photo comes from, or nothing when the picture is our own drawing. */
export const source = (slug: string) => { const v = photos[slug]; if (!v) return; const [k, code] = v.split(" ") as [keyof typeof sites, string?], [who, at] = sites[k]; return { who, href: code ? at + code : "" }; };
