/**
 * Reflex Supplements — content source of truth.
 * All copy, categories, brands, store data and article metadata are drawn from
 * the live Reflex sites (reflexsupplements.com / shop.reflexsupplements.com).
 * Nothing here is invented; contested numbers use the brand's own public phrasing.
 */

export const SITE = "https://reflexsupplements.com";
export const SHOP = "https://shop.reflexsupplements.com";

/**
 * The Shopify store (shop.reflexsupplements.com) is currently OFFLINE (HTTP 404),
 * so every shopping link falls back to the live site. Flip this to `true` when the
 * store is restored and all deep-links below resolve to their real collections.
 */
export const STORE_ONLINE = false;
export const storeHref = (path: string) => (STORE_ONLINE ? `${SHOP}${path}` : SITE);

/** Unsplash (royalty-free) editorial fitness imagery, treated monochrome in-app. */
export const img = (id: string, w = 1000) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`;

export const nav = [
  { label: "Shop", href: "#shop" },
  { label: "Goals", href: "#goals" },
  { label: "Brands", href: "#brands" },
  { label: "Expert Advice", href: "#advice" },
  { label: "Locations", href: "#locations" },
  { label: "About", href: "#about" },
];

export const tickerMessages = [
  "Free Canada-Wide Shipping On Orders Over $99",
  "Expert Advice In Every Store",
  "Trusted Sports Nutrition Since 1994",
  "20+ Locations Across Western Canada",
];

export type Goal = {
  n: string;
  title: string;
  sub: string;
  photo: string;
  href: string;
  featured?: boolean;
  alt: string;
};

export const goals: Goal[] = [
  { n: "01", title: "Build Muscle", sub: "Protein · Creatine · Mass Gainers", photo: "1541534741688-6078c6bfb5c5", href: storeHref("/collections/muscle-building"), featured: true, alt: "Athlete performing a heavy barbell back squat" },
  { n: "02", title: "Get Strong", sub: "Creatine · Pre-Workout", photo: "1517836357463-d25dfeac3438", href: storeHref("/collections/muscle-building"), alt: "Loaded barbell deadlift" },
  { n: "03", title: "Recover", sub: "Aminos · Sleep · Greens", photo: "1571019613454-1cb2f99b2d8b", href: storeHref("/collections/recovery"), alt: "Athlete stretching and recovering" },
  { n: "04", title: "Energy", sub: "Pre-Workout · Endurance", photo: "1599058917765-a780eda07a3e", href: storeHref("/collections/our-products/energy"), alt: "Athlete training with battle ropes" },
  { n: "05", title: "Health & Wellness", sub: "Vitamins · Immune · Joint", photo: "1607962837359-5e7e89f86776", href: storeHref("/collections/vitamins"), alt: "Group running outdoors" },
];

export type Category = { n: string; name: string; meta: string; photo: string; href: string };

export const categories: Category[] = [
  { n: "01", name: "Protein", meta: "Whey · Iso · Vegan · Casein", photo: "1583454110551-21f2fa2afe61", href: storeHref("/collections/our-products/protein") },
  { n: "02", name: "Pre-Workout", meta: "Stim · Pump · Focus", photo: "1599058917765-a780eda07a3e", href: storeHref("/collections/types?q=PRE-WORKOUT") },
  { n: "03", name: "Creatine", meta: "Mono · HCL · Blends", photo: "1517836357463-d25dfeac3438", href: storeHref("/collections/types?q=Creatine") },
  { n: "04", name: "Vitamins & Health", meta: "Immune · Joint · Sleep", photo: "1571019613454-1cb2f99b2d8b", href: storeHref("/collections/vitamins") },
  { n: "05", name: "Amino Acids", meta: "BCAA · EAA · Glutamine", photo: "1517963879433-6ad2b056d712", href: storeHref("/collections/our-products/aminos") },
  { n: "06", name: "Muscle Building", meta: "Mass Gainers · Test · HMB", photo: "1581009146145-b5ef050c2e1e", href: storeHref("/collections/muscle-building") },
];

// Real brands carried, per reflexsupplements.com/brands-we-carry.
export const brandsRowA = ["Allmax", "Optimum Nutrition", "Mutant", "PVL", "BSN", "Dymatize", "Magnum", "Cellucor", "ANS Performance", "Beyond Yourself", "Nutrabolics", "ProSupps", "GAT", "Perfect Sports", "Progressive"];
export const brandsRowB = ["PharmaFreak", "MusclePharm", "Mammoth", "Quest", "Vega", "Vitargo", "TC Nutrition", "Rivalus", "JYM", "Gaspari Nutrition", "Ballistic Labs", "Interactive Nutrition", "Pro Line", "Himalaya"];

export type Pillar = { idx: string; kicker: string; title: string; body: string; tag: string };

// Verbatim / lightly-trimmed from the About page "The Reflex Difference".
export const pillars: Pillar[] = [
  { idx: "01", kicker: "01 — Expert Advice", title: "We Live It.", body: "Sports nutrition is our passion. We live and breathe fitness, and our owners and managers include IFBB Pro and amateur bodybuilders, fitness and figure competitors, kinesiologists, naturopaths, certified personal trainers, and competitive runners and cyclists — committed to educating you on how to get real results.", tag: "Real people. Real experience." },
  { idx: "02", kicker: "02 — Quality Products", title: "Only The Best.", body: "We stand behind the brands we carry, the products we sell, and the people we represent. Every brand and product line is carefully researched so we stock only the best, healthiest and most reliable products on the market.", tag: "Researched & trusted" },
  { idx: "03", kicker: "03 — Best Price", title: "Honest Pricing.", body: "We believe in helping you achieve your goals, not emptying your wallet. We’re committed to competitive, honest pricing — and we guarantee to beat any price by 5% when you work with Reflex Supplements.", tag: "Beat any price by 5%" },
  { idx: "04", kicker: "04 — Since 1994", title: "Three Decades Strong.", body: "Since 1994, Reflex Supplements has been a trusted leader in sports nutrition — providing expert advice to those looking to fuel their fitness, athletic, or active lifestyle goals across Western Canada.", tag: "30 years & counting" },
];

export type Store = { city: string; prov: "BC" | "AB" | "YT"; address: string; phone: string; tel: string; maps: string };

const maps = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Reflex Supplements " + q)}`;

export const provinces = [
  { code: "BC" as const, label: "British Columbia", count: "09" },
  { code: "AB" as const, label: "Alberta", count: "03" },
  { code: "YT" as const, label: "Yukon", count: "01" },
];

export const stores: Store[] = [
  { city: "Abbotsford", prov: "BC", address: "#216 – 32500 South Fraser Way, V2T 1X3", phone: "(604) 746-7966", tel: "+16047467966", maps: maps("Abbotsford BC") },
  { city: "Delta", prov: "BC", address: "7231 120th St, V4C 6P5", phone: "(778) 438-3070", tel: "+17784383070", maps: maps("Delta BC") },
  { city: "Fort St. John", prov: "BC", address: "#5 – 9831 98 Street, V1J 1S3", phone: "(250) 787-1808", tel: "+12507871808", maps: maps("Fort St John BC") },
  { city: "Langley", prov: "BC", address: "#113 – 6360 202 St, V2Y 1N2", phone: "(778) 278-1666", tel: "+17782781666", maps: maps("Langley BC") },
  { city: "Prince George", prov: "BC", address: "2299 Westwood Dr, V2N 4V6", phone: "(250) 564-6002", tel: "+12505646002", maps: maps("Prince George BC") },
  { city: "Quesnel", prov: "BC", address: "785 Rita Rd, V2J 0C2", phone: "(250) 983-1998", tel: "+12509831998", maps: maps("Quesnel BC") },
  { city: "Surrey", prov: "BC", address: "Fleetwood · #101 – 15428 Fraser Hwy, V3R 3P5", phone: "(604) 951-1666", tel: "+16049511666", maps: maps("Surrey Fleetwood BC") },
  { city: "White Rock", prov: "BC", address: "#5 – 1920 152nd St., V4A 4N6", phone: "(604) 560-6404", tel: "+16045606404", maps: maps("White Rock BC") },
  { city: "Williams Lake", prov: "BC", address: "Unit F – 118 1 Ave N, V2G 1Y8", phone: "(778) 267-5041", tel: "+17782675041", maps: maps("Williams Lake BC") },
  { city: "Canyon Meadows", prov: "AB", address: "Calgary · #130, 13226 Macleod Trail SE, T2J 7C6", phone: "(403) 453-1118", tel: "+14034531118", maps: maps("Canyon Meadows Calgary") },
  { city: "Sage Hill", prov: "AB", address: "Calgary · 78 Sagehill Passage NW, T3R 0S4", phone: "(403) 452-4578", tel: "+14034524578", maps: maps("Sage Hill Calgary") },
  { city: "Trinity Hills", prov: "AB", address: "Calgary · 160 Na’a Common SW, T3B 5V6", phone: "(403) 475-3539", tel: "+14034753539", maps: maps("Trinity Hills Calgary") },
  { city: "Whitehorse", prov: "YT", address: "#102 – 108 Jarvis Street, Y1A 2G8", phone: "(867) 667-4922", tel: "+18676674922", maps: maps("Whitehorse Yukon") },
];

export type Article = { title: string; category: string; date: string; href: string; photo: string };

export const featureArticle: Article = {
  title: "The Science of Pre-Workout Supplements",
  category: "Supplements",
  date: "Mar 7, 2024",
  href: `${SITE}/the-science-of-pre-workout-supplements/`,
  photo: "1517963879433-6ad2b056d712",
};

export const articles: Article[] = [
  { title: "Ingredient Spotlight: Creatine for Performance", category: "Bodybuilding", date: "Apr 9, 2024", href: `${SITE}/ingredient-spotlight-creatine-for-enhanced-performance/`, photo: "1517836357463-d25dfeac3438" },
  { title: "Supplements for Beginners", category: "Supplements", date: "Mar 21, 2024", href: `${SITE}/supplements-for-beginners/`, photo: "1534438327276-14e5300c3a48" },
  { title: "The Importance of Protein for Athletes", category: "Food", date: "Sep 28, 2023", href: `${SITE}/the-importance-of-protein-for-athletes/`, photo: "1583454110551-21f2fa2afe61" },
  { title: "Transitioning Safely to Winter Running", category: "Exercise", date: "Dec 6, 2024", href: `${SITE}/tips-for-transitioning-safely-to-winter-running/`, photo: "1607962837359-5e7e89f86776" },
];

export const social = [
  { name: "Instagram", href: "https://www.instagram.com/reflexsupplements/" },
  { name: "Facebook", href: "https://www.facebook.com/ReflexSupplements" },
  { name: "X", href: "https://twitter.com/CanadaReflex" },
];
