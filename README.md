# Mohammadiya (মোহাম্মদীয়া): online pharmacy

Live demo: https://001rafsan.github.io/mohammadiya-pharmacy/

Arogga, Osudpotro ar Apollo Pharmacy r function, category ar product dhore banano pharmacy website er full design. Next.js 15, React 19, three.js, GSAP.

Eta ekhono **demo**. Shob kaj browser er bhitore hoy (localStorage). Kono taka kata hoy na, kono SMS jay na, kono order apnar kache ashe na.

## Chalano

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # asol speed dekhte
```

## GitHub e live kora

GitHub Pages e kono server nei, tai site ta age plain file e lekha hoy. `main` branch e code, `gh-pages` branch e ready file.

```bash
node scripts/pages.mjs      # "out" folder e puro site (age npm run dev bondho korun)
bash scripts/publish.sh     # out folder ta gh-pages branch e pathay
```

Onno thikanay nile `OWNER=... REPO=... node scripts/pages.mjs`.

## Page gula

| Page | Ki ache |
| --- | --- |
| `/` | Kacher moto 3D organ ar travel site er moto form (medicine, prescription, lab test, doctor), offer code, "Where does it hurt?", beshi bikri product, 16 category r card, prescription, ajker offer, same medicine kom dame, service, brand |
| `/shop`, `/shop/[cat]`, `/shop?q=` | Category, search (English, Bangla, Banglish, ektu bhul banan o chole), filter, sort |
| `/p/[slug]` | 3D pack ghurano, strip ba box, koyta tablet lagbe tar hishab, English ar Bangla te medicine er tottho, onno brand er dam, review |
| `/problem/[id]`, `/generic`, `/generic/[id]`, `/brands`, `/brand/[id]` | Shomossha, generic name ar company dhore khoja |
| `/prescription` | Photo pathano, ba "Napa 500 1+1+1 5 days" likhe shathe shathe dam dekha |
| `/checkout`, `/orders` | Address, prescription, delivery speed, payment, offer code, point, order track, cancel, abar order, bill print |
| `/lab-tests`, `/doctors` | Bashay lab test ar doctor er call book kora |
| `/account` | Ajker medicine er list, koto din cholbe, phone er alarm file, prescription ar report rakha, saved, address, point |
| `/plus`, `/offers`, `/help`, `/policies`, `/credits` | Membership, code, proshno, niyom, onner kaj er nam ar licence |

## Kothay ki bodlaben

| Ki | File |
| --- | --- |
| Nam, phone, WhatsApp, licence, delivery charge, area, offer code, Plus er dam | `lib/site.ts` |
| Product, dam, company, prescription lagbe kina | `lib/products.ts` |
| Medicine er tottho (English ar Bangla) | `lib/generics.ts` |
| Category ar shomossha | `lib/cats.ts`, `lib/advice.ts` |
| Lab test ar doctor | `lib/labs.ts` |
| Shorirer kon ongsho te kon medicine, test ar doctor | `lib/body.ts` |
| Onner kaj er nam ar licence (muchben na) | `lib/credits.ts` |
| Rong, font, button | `app/globals.css` |

16 ta product e asol photo ache (`public/photos`, talika `lib/photos.ts` e, Open Beauty/Food/Pet Food Facts theke, licence CC BY-SA 3.0, tai `/credits` page rakhte hobe). Baki chobi amader nijer 3D drawing. Notun product dile dev server chaliye `node scripts/pictures.mjs 3000 product-slug` din, chobi nije toiri hobe. Nijer asol photo thakle `public/photos/product-slug.webp` e rakhun (640 x 640, pichone khali) ar `lib/photos.ts` e `"product-slug": "own"` likhun.

## Live korar age obosshoi

1. **Pharmacist diye check.** `lib/generics.ts` er protita line, `rx` mark, `lib/advice.ts` ar safety list ekjon registered pharmacist ba doctor ke dekhate hobe. Egula shadharon tottho, ekhono keu check koreni.
2. **Dam ar product.** Nam, company, pack ar dam 28 December 2026 e public page theke neya, kichu ta sample. Apnar stock ar dam diye bodlan.
3. **Licence.** Drug licence number, pharmacist er nam, trade licence `lib/site.ts` ar footer e din.
4. **Brand er onumoti.** Product er nam gula company der trademark. Bikri korar odhikar thakle tobei rakhun.
5. **Shishur dudh ar feeder.** Breast-milk Substitutes Act 2013 er karone egulay kono offer, code ba point nai (`milk: true`). Lawyer ke diye dekhiye nin.
6. **Backend.** `lib/store.ts` er `save`, `place` ar `components/order/Upload.tsx` e apnar server er API boshate hobe: order, stock, payment (bKash, Nagad, SSLCommerz), SMS OTP, prescription photo r nirapod storage. Order er step gula ekhon nije nije agay.
7. **Policy.** `app/policies/page.tsx` khoshra. Lawyer diye dekhan.
8. Shob thik hole `lib/site.ts` e `url` bodlan ar `demo: false` korun. Ta na hole Google site ta dekhabe na.

## 3D organ

Kacher moto organ gulo Human Reference Atlas (HuBMAP) er model theke banano, licence **CC BY 4.0**. Ei licence e nam dewa baddhotamulok, tai `/credits` page ta muchben na. Model gulo shudhu dekhanor jonno, chikitshar kaje na.

- `public/organs/*.bin`: 3D model, `scripts/organs.mjs` diye banano
- `public/organs/*.webp`: 3D na cholle ba load howar age je chobi dekhay. Dev server chaliye `npm run glass -- 3000` dile abar toiri hoy.

## Font

Host Grotesk ar Source Serif 4 (travel website er moto), Noto Sans Bengali ar Reenie Beanie. Shob SIL Open Font License. Licence file `public/fonts` ar `node_modules/@fontsource-variable` e ache.
