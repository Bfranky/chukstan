export interface ProductDivision {
  id: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  anchorId?: string;
  specs: string[];
  packaging: string;
}

export interface GalleryItem {
  src: string;
  alt: string;
  caption: string;
  division: string;
}

export const FARM_CONTACT = {
  name: "Chukstan Zenox Farm",
  address: "Uratta Road, Aba, Abia State, Nigeria",
  shortAddress: "Uratta Road, Aba",
  phoneDisplay: "0906 422 8367",
  phoneHref: "tel:+2349064228367",
  whatsappHref:
    "https://wa.me/2349064228367?text=Hello%20Chukstan%20Zenox%20Farm%2C%20I%20would%20like%20to%20make%20an%20enquiry.",
  email: "stanleyezeamama@yahoo.com",
  emailHref: "mailto:stanleyezeamama@yahoo.com",
  principal: "Stanley Ezeamama",
} as const;

export const QUICK_STATS = [
  {
    value: "4 Product Lines",
    label: "Eggs, Feed, Fingerlings & Equipment",
  },
  {
    value: "Aba-Based",
    label: "Uratta Road, Abia State Hub",
  },
  {
    value: "Bulk & Retail",
    label: "Crates, 25kg/50kg Bags & Farm Kits",
  },
  {
    value: "Pickup or Delivery",
    label: "Farm-Gate & Regional Waybill",
  },
] as const;

export const HERO_TELEMETRY = [
  {
    label: "Table Eggs",
    value: "30-Egg Crates",
    sub: "Pullet · Medium · Large · XL",
  },
  {
    label: "Feed Milling",
    value: "25kg & 50kg",
    sub: "Poultry Mash, Pellets & Floating Fish",
  },
  {
    label: "Catfish Hatchery",
    value: "O₂ Transit Ready",
    sub: "Size-graded Fingerlings & Juveniles",
  },
  {
    label: "Supply Corridor",
    value: "4 States",
    sub: "Abia · Imo · Rivers · Akwa Ibom",
  },
] as const;

export const ABOUT_POINTS = [
  {
    title: "Integrated Production",
    detail:
      "Backward-integrated layer houses, feed mill, and hatchery keep quality consistent and costs competitive.",
  },
  {
    title: "Quality Feed",
    detail:
      "Screened maize, soybean meal, and balanced premixes formulated per poultry and catfish growth stage.",
  },
  {
    title: "Trusted Supply",
    detail:
      "Dependable daily stock for Aba markets, commercial farms, supermarkets, and empowerment programs.",
  },
] as const;

export const PRODUCT_DIVISIONS: ProductDivision[] = [
  {
    id: "Table Eggs",
    title: "Table Eggs",
    tagline: "Division A · Commercial Layer Production",
    description:
      "Fresh, graded table eggs in crates of 30 across pullet, medium, large, and extra-large sizes.",
    image: "/images/product-eggs.webp",
    imageAlt: "Stacks of fresh brown table eggs in plastic 30-egg crates",
    packaging: "Crates of 30 eggs (retail & wholesale stacks)",
    specs: [
      "Daily egg collection, sanitization, and size grading (Pullet, Medium, Large, Extra-Large)",
      "Battery cage & deep-litter flock management with strict vaccination & biosecurity",
      "Ambient and cold-ready storage before dispatch to markets, bakeries, and supermarkets",
    ],
  },
  {
    id: "Animal Feed",
    title: "Animal Feed",
    tagline: "Division B · Feed Milling & Formulation",
    description:
      "Compounded poultry mash and pellets plus floating and sinking catfish feeds in 25kg and 50kg sacks.",
    image: "/images/product-feed.webp",
    imageAlt: "Quality yellow maize kernels and grain sacks for animal feed milling",
    packaging: "25kg and 50kg branded sacks (mash, crumble & pellets)",
    specs: [
      "Poultry lines: Chick Starter, Grower Mash, Layer Mash/Pellets, Broiler Starter & Finisher",
      "Aquaculture lines: Floating & sinking catfish (Clarias gariepinus) & tilapia feeds",
      "Moisture & mycotoxin screening on maize, soybean meal, GNC, wheat offal, fishmeal & premixes",
    ],
  },
  {
    id: "Catfish Fingerlings",
    title: "Catfish Fingerlings",
    tagline: "Division C · Aquaculture Hatchery",
    description:
      "Healthy, fast-growing African catfish fingerlings and juveniles, size-graded and oxygen-packed.",
    image: "/images/product-catfish.webp",
    imageAlt: "Hands holding a healthy live African catfish at the aquaculture farm",
    anchorId: "hatchery",
    packaging: "Oxygenated live-transit bags for farm delivery",
    specs: [
      "Selected broodstock conditioning and controlled hormonal spawning in hatchery troughs",
      "Strict size grading (fry, fingerlings, post-fingerlings, juveniles) to prevent cannibalism",
      "Continuous tank monitoring for pH, dissolved oxygen, ammonia, and temperature",
    ],
  },
  {
    id: "Poultry Equipment",
    title: "Poultry Equipment",
    tagline: "Division D · Commercial Farm Hardware",
    description:
      "Galvanized A-frame and H-frame battery cages, nipple drinkers, pan feeders, brooders, and crates.",
    image: "/images/product-equipment.webp",
    imageAlt: "Galvanized poultry battery cages with layer hens, feed troughs, and eggs",
    packaging: "Single units, full cage tiers & turnkey farm kits",
    specs: [
      "Galvanized A-frame & H-frame battery cages with integrated nipple drinkers and feed troughs",
      "Manual & automatic pan feeders, bell drinkers, gas/electric brooders, and heat lamps",
      "Plastic & paper egg crates, debeakers, egg weighing scales, and live-bird transport crates",
    ],
  },
];

export const WHY_CHOOSE_US = [
  {
    title: "One-Stop Farm",
    description:
      "Source table eggs, poultry and fish feed, catfish fingerlings, and farm hardware from a single hub.",
  },
  {
    title: "Quality Control",
    description:
      "Strict farm-gate biosecurity, hatchery water monitoring, and moisture-tested feed ingredients.",
  },
  {
    title: "Bulk Pricing",
    description:
      "Direct mill and farm-gate wholesale rates tailored for traders, agro-dealers, and commercial farms.",
  },
  {
    title: "Regional Delivery",
    description:
      "Reliable loading and coordinated waybill dispatch across Abia, Imo, Rivers, and Akwa Ibom states.",
  },
] as const;

export const ORDER_STEPS = [
  {
    step: "01",
    title: "Call or Message",
    description:
      "Reach our team on 0906 422 8367, send a WhatsApp message, or submit the enquiry form below.",
  },
  {
    step: "02",
    title: "Confirm Quantity",
    description:
      "Lock in your crate count, feed formulation and tonnage, fingerling batch size, or equipment specs.",
  },
  {
    step: "03",
    title: "Pickup or Delivery",
    description:
      "Collect directly at our Uratta Road, Aba facility or arrange scheduled regional delivery.",
  },
] as const;

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    src: "/images/gallery-1.webp",
    alt: "Hand collecting fresh farm eggs from nest",
    caption: "Daily Table Egg Collection",
    division: "Table Eggs",
  },
  {
    src: "/images/gallery-3.webp",
    alt: "Commercial battery cage laying house with nipple drinkers",
    caption: "Battery Cage Layer House",
    division: "Poultry Equipment",
  },
  {
    src: "/images/gallery-5.webp",
    alt: "Pelletized animal feed ready for livestock and aquaculture",
    caption: "Pelletized Animal Feed",
    division: "Animal Feed",
  },
  {
    src: "/images/gallery-2.webp",
    alt: "Aerated aquaculture fish pond",
    caption: "Aquaculture Pond & Hatchery",
    division: "Catfish Fingerlings",
  },
  {
    src: "/images/gallery-4.webp",
    alt: "Green maize crop field for feed raw material",
    caption: "Screened Maize Raw Inputs",
    division: "Animal Feed",
  },
  {
    src: "/images/gallery-6.webp",
    alt: "Healthy poultry flock at the farm",
    caption: "Healthy Poultry Flock",
    division: "Table Eggs",
  },
];

export const CUSTOMERS_SERVED = [
  "Wholesale Egg Traders (Ariaria, Ahia Ohuru, Cemetery Market)",
  "Bakeries & Hotels",
  "Supermarkets",
  "Commercial & Smallholder Poultry Farmers",
  "Aquaculture Fish Farmers",
  "NGOs & Empowerment Programs",
] as const;

export const HATCHERY_TELEMETRY = [
  { metric: "Water pH Range", target: "6.8 – 7.5", pct: 86 },
  { metric: "Dissolved Oxygen (DO)", target: "> 5.0 mg/L", pct: 92 },
  { metric: "Ammonia Control (NH₃)", target: "< 0.02 mg/L", pct: 95 },
  { metric: "Rearing Temp", target: "26°C – 29°C", pct: 88 },
] as const;

export const COMPLIANCE_PILLARS = [
  { code: "CAC", label: "Corporate Affairs Commission Registration" },
  { code: "NAFDAC", label: "Commercial Animal Feed Facility Standards" },
  { code: "SON", label: "MANCAP Feed & Equipment Readiness" },
  { code: "ABIA AGRIC", label: "Hatchery & Livestock Movement Permits" },
] as const;
