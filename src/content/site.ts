// All business content lives here so the spa can update it in one place.

export const site = {
  name: "By the Sea",
  description:
    "Non-invasive facials and skin tightening on Main Street in Annapolis, Maryland.",
  url: "https://by-the-sea.vercel.app",
  phone: "410-571-5489",
  phoneHref: "tel:+14105715489",
  email: "OraSemprecs@gmail.com",
  address: {
    street: "216 Main St, Suite A",
    city: "Annapolis",
    region: "MD",
    postalCode: "21401",
  },
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=216+Main+St+Suite+A+Annapolis+MD+21401",
  bookingUrl:
    "https://api.leadconnectorhq.com/widget/group/I4ImZalQQ0PfIQbX7JrH",
  hours: [
    { days: "Monday to Friday", time: "9 am – 5 pm" },
    { days: "Saturday", time: "9 am – 2 pm" },
    { days: "Sunday", time: "9 am – 2 pm" },
  ],
} as const;

export const nav = [
  { href: "/treatments", label: "Treatments" },
  { href: "/packages", label: "Packages" },
  { href: "/for-men", label: "For men" },
  { href: "/contact", label: "Contact" },
] as const;

export type Treatment = {
  name: string;
  summary: string;
  /** Price is shown when set. The spa will add prices later. */
  price?: string;
};

export type TreatmentGroup = {
  id: string;
  name: string;
  forWhom: string;
  image: { src: string; alt: string };
  treatments: Treatment[];
};

export const treatmentGroups: TreatmentGroup[] = [
  {
    id: "refresh",
    name: "Refresh",
    forWhom: "For skin that feels dull, dry, or congested.",
    image: {
      src: "/images/facial-mask.webp",
      alt: "A client relaxing with a hydrating mask during a facial",
    },
    treatments: [
      {
        name: "Signature Facial",
        summary:
          "Planned at your appointment around what your skin needs that day, whether that is hydration, brightening, or calming. Add aromatherapy or a warm-towel finish if you like.",
      },
      {
        name: "HydrAqua Facial",
        summary:
          "Deep cleansing, gentle exfoliation, and a long drink of hydration for clearer pores and a fresh finish.",
      },
      {
        name: "Oxygen Jet Facial",
        summary:
          "A cool stream of oxygen and hydrating serum that leaves skin looking plump and rested.",
      },
      {
        name: "Dermaplaning",
        summary:
          "Fine hair and dead skin are gently lifted away, so skin feels smooth and makeup sits better.",
      },
    ],
  },
  {
    id: "correct",
    name: "Correct",
    forWhom: "For uneven tone, breakouts, and reactive skin.",
    image: {
      src: "/images/facial-brush.webp",
      alt: "An esthetician brushing a treatment mask onto a client's face",
    },
    treatments: [
      {
        name: "Brightening Facial",
        summary:
          "For hyperpigmentation and uneven tone. Works on dark spots over a series of visits.",
      },
      {
        name: "LED Light Therapy",
        summary:
          "Red and blue light to calm, balance, and support firmer-looking skin. Can be added to any facial.",
      },
      {
        name: "Calm Skin Facial",
        summary:
          "Our gentlest facial, for sensitive skin and for teens managing breakouts.",
      },
      {
        name: "Nanocrystal Facial",
        summary:
          "Refines texture and helps serums absorb, for smoother, clearer-looking skin.",
      },
    ],
  },
  {
    id: "lift",
    name: "Lift",
    forWhom: "For lost firmness along the face, jaw, and neck.",
    image: {
      src: "/images/facial-touch.webp",
      alt: "An esthetician's hands working along a client's jawline",
    },
    treatments: [
      {
        name: "Skin Tightening",
        summary:
          "Energy-based tightening, including 10D MFU and Venus Legacy, matched to your skin and goals at consultation.",
      },
      {
        name: "Double Lift, Face and Neck",
        summary:
          "Tightening for the jawline and neck in the same visit, for a more defined profile.",
      },
      {
        name: "Lymphatic Sculpting Facial",
        summary:
          "Gentle massage that de-puffs and contours, leaving the face lifted and relaxed.",
      },
    ],
  },
  {
    id: "restore",
    name: "Restore",
    forWhom: "For tired skin that needs a reset.",
    image: {
      src: "/images/facial-sea-glass.webp",
      alt: "A client receiving a facial treatment with a gentle tool",
    },
    treatments: [
      {
        name: "Cryo Facial",
        summary:
          "Cold therapy that tightens the look of pores, eases puffiness, and wakes up tired skin.",
      },
      {
        name: "24K Gold and Collagen Facial",
        summary:
          "A nourishing facial with gold-infused, collagen-supporting care, for skin that looks bouncy and rested.",
      },
    ],
  },
];

export const menPicks = [
  "HydrAqua Facial",
  "Skin Tightening",
  "Cryo Facial",
  "LED Light Therapy",
];

export type Package = {
  name: string;
  price: number;
  /** Existing Affirm checkout page. Replace when the new store is ready. */
  affirmUrl: string;
};

const oldStore = "https://affirm.orasempreannapolis.com/product-page";

export const packages: Package[] = [
  { name: "Pink", price: 850, affirmUrl: `${oldStore}/pink-plan` },
  { name: "Bronze", price: 2500, affirmUrl: `${oldStore}/bronze-plan` },
  { name: "Silver", price: 3500, affirmUrl: `${oldStore}/silverplan` },
  { name: "Luxury", price: 4500, affirmUrl: `${oldStore}/luxury-plan` },
  { name: "Gold", price: 5500, affirmUrl: `${oldStore}/goldplan` },
  { name: "Platinum", price: 7500, affirmUrl: `${oldStore}/platinum-plan` },
  { name: "Diamond", price: 8500, affirmUrl: `${oldStore}/diamond-plan` },
  { name: "Deluxe", price: 10500, affirmUrl: `${oldStore}/deluxe-plan` },
];

export const formatPrice = (n: number) =>
  `$${n.toLocaleString("en-US")}`;
