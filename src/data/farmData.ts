export interface ProductDivision {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  anchorId?: string;
}

export interface GalleryItem {
  src: string;
  alt: string;
  caption: string;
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
    description:
      "Fresh, graded table eggs in crates of 30 across pullet, medium, large, and extra-large sizes.",
    image: "/images/product-eggs.webp",
    imageAlt: "Stacks of fresh brown table eggs in plastic 30-egg crates",
  },
  {
    id: "Animal Feed",
    title: "Animal Feed",
    description:
      "Compounded poultry mash and pellets plus floating and sinking catfish feeds in 25kg and 50kg sacks.",
    image: "/images/product-feed.webp",
    imageAlt: "Quality yellow maize kernels and grain sacks for animal feed milling",
  },
  {
    id: "Catfish Fingerlings",
    title: "Catfish Fingerlings",
    description:
      "Healthy, fast-growing African catfish fingerlings and juveniles, size-graded and oxygen-packed.",
    image: "/images/product-catfish.webp",
    imageAlt: "Hands holding a healthy live African catfish at the aquaculture farm",
    anchorId: "hatchery",
  },
  {
    id: "Poultry Equipment",
    title: "Poultry Equipment",
    description:
      "Galvanized A-frame and H-frame battery cages, nipple drinkers, pan feeders, brooders, and crates.",
    image: "/images/product-equipment.webp",
    imageAlt: "Galvanized poultry battery cages with layer hens, feed troughs, and eggs",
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
  },
  {
    src: "/images/gallery-3.webp",
    alt: "Commercial battery cage laying house with nipple drinkers",
    caption: "Battery Cage Layer House",
  },
  {
    src: "/images/gallery-5.webp",
    alt: "Pelletized animal feed ready for livestock and aquaculture",
    caption: "Pelletized Animal Feed",
  },
  {
    src: "/images/gallery-2.webp",
    alt: "Aerated aquaculture fish pond",
    caption: "Aquaculture Pond & Hatchery",
  },
  {
    src: "/images/gallery-4.webp",
    alt: "Green maize crop field for feed raw material",
    caption: "Screened Maize Raw Inputs",
  },
  {
    src: "/images/gallery-6.webp",
    alt: "Healthy poultry flock at the farm",
    caption: "Healthy Poultry Flock",
  },
];

export const CUSTOMERS_SERVED = [
  "Wholesale Egg Traders",
  "Bakeries & Hotels",
  "Supermarkets",
  "Poultry Farmers",
  "Fish Farmers",
  "NGOs & Cooperatives",
] as const;
