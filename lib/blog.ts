import { site } from "./site";

// Blog posts are English only. Each post is a list of typed blocks so pages stay consistent.
export type Block =
  | { t: "p"; text: string }
  | { t: "h2"; text: string }
  | { t: "ul"; items: string[] }
  | { t: "check"; items: string[] }
  | { t: "pLink"; before: string; anchor: string; href: string; after: string };

export type Post = {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  excerpt: string;
  date: string; // ISO yyyy-mm-dd
  readMinutes: number;
  cover: { src: string; alt: string };
  blocks: Block[];
};

export const posts: Post[] = [
  {
    slug: "landlord-guide-apartment-between-tenants-dubai",
    title: "Landlord Guide: Getting Your Apartment Ready Between Tenants",
    metaTitle: "Landlord Guide: Apartment Turnover Between Tenants in Dubai",
    description:
      "A simple step-by-step guide for Dubai landlords: inspection, cleaning, repairs, furniture, paperwork and pricing, so your apartment rents again quickly.",
    excerpt:
      "Six steps to follow between one tenant leaving and the next moving in: inspection, cleaning, repairs, furniture, paperwork and pricing.",
    date: "2026-11-30",
    readMinutes: 5,
    cover: { src: "/services/rentals-feature.webp", alt: "Modern residence in Dubai" },
    blocks: [
      { t: "p", text: "Every week your apartment sits empty is a week of lost rent. The days between one tenant leaving and the next one moving in are also the only time you can fix, clean and improve the unit properly." },
      { t: "p", text: "Landlords who use this gap well usually rent faster, attract better tenants and face fewer complaints later. This guide covers the six steps to follow, in order." },

      { t: "h2", text: "Step 1: Do a proper move-out inspection" },
      { t: "p", text: "Inspect the apartment with the tenant on the handover day, not after they have left. Compare the condition against the move-in report and photos." },
      { t: "ul", items: [
        "Check walls, floors, doors, kitchen cabinets, bathrooms and balcony.",
        "Test every AC unit, light, tap, appliance and socket.",
        "Collect all keys, access cards and parking cards.",
        "Take dated photos and videos of every room.",
      ] },
      { t: "p", text: "Normal wear and tear is the landlord’s cost. Damage beyond that can be deducted from the security deposit, but only with clear evidence. Settle the deposit quickly and in writing to avoid disputes." },

      { t: "h2", text: "Step 2: Deep clean, service the AC and treat for pests" },
      { t: "p", text: "A standard clean is not enough between tenants. Book a deep cleaning that covers the kitchen, bathrooms, windows, balcony and inside all cupboards." },
      { t: "p", text: "In Dubai’s climate, AC servicing matters as much as cleaning. Have the units serviced and the filters and ducts cleaned before any viewing. A weak or smelly AC is one of the most common reasons a viewer walks away." },
      { t: "p", text: "Add a pest control treatment while the unit is empty. It is cheaper and easier now than after a tenant complains." },

      { t: "h2", text: "Step 3: Fix, paint and maintain" },
      { t: "p", text: "Small defects make a good apartment look neglected. Fix them all before you take listing photos." },
      { t: "ul", items: [
        "Repaint the walls in a neutral colour. Fresh paint gives the biggest visual lift for the lowest cost.",
        "Repair leaking taps, loose handles, damaged sealant and sticking doors.",
        "Replace dead bulbs, broken switches and worn shower fittings.",
        "Check the water heater, kitchen appliances and any signs of damp.",
      ] },
      { t: "p", text: "Fix problems once, properly. A cheap patch that fails in month two costs more in call-outs and in tenant goodwill." },

      { t: "h2", text: "Step 4: Decide what to do with the old furniture" },
      { t: "p", text: "Furniture is where many landlords lose time. Go through each item and place it in one of three groups: keep, replace or remove." },
      { t: "ul", items: [
        "Keep items that are clean, solid and neutral in style.",
        "Replace anything stained, broken or dated, especially mattresses, sofas and dining chairs. Tenants notice these first.",
        "Remove items left behind by the previous tenant and pieces that no longer suit the unit.",
      ] },
      {
        t: "pLink",
        before: "Do not let unwanted furniture delay your listing or fill up a storage unit. If you are switching from furnished to unfurnished, or upgrading the whole set, the quickest route is to call ",
        anchor: "used furniture buyers in Dubai",
        href: "https://furniturebuyersdubai.com/",
        after: " who collect from the apartment and pay on the spot. You clear the unit in one visit and recover part of the cost of the new pieces.",
      },
      { t: "p", text: "Also think about which format suits your building. Furnished units usually ask a higher rent and suit short-stay and newly arrived tenants. Unfurnished units tend to attract longer-term tenants and need less upkeep." },

      { t: "h2", text: "Step 5: Close the paperwork and utilities" },
      { t: "p", text: "A new tenancy cannot be registered cleanly while the old one is still open. Before the next tenant signs:" },
      { t: "ul", items: [
        "Make sure the previous Ejari registration is cancelled.",
        "Confirm the outgoing tenant has closed the DEWA account and paid the final bill. Do the same for district cooling and gas if your building has them.",
        "Clear any service charges due to the owners’ association or developer.",
        "Ask building management about move-in and move-out permits, and book the lift if required.",
        "Prepare the new tenancy contract and keep the title deed and owner ID copies ready for Ejari.",
      ] },
      { t: "p", text: "Rules and fees change, so confirm current requirements with the Dubai Land Department or your property consultant." },

      { t: "h2", text: "Step 6: Price it right and list it well" },
      { t: "p", text: "An overpriced apartment stays empty, and one empty month can cost more than a small rent reduction. Check the Dubai Land Department rental index and recent listings in your own building before you set the rent." },
      { t: "p", text: "Then present the unit properly:" },
      { t: "ul", items: [
        "Take photos in daylight, after cleaning and painting, with lights on and curtains open.",
        "Write an honest description with size, view, parking, chiller status and nearby transport.",
        "List through a licensed brokerage so the advert carries the required permit.",
        "Keep the apartment ready for same-day viewings.",
      ] },
      { t: "p", text: "Screen applicants before you accept an offer. A reliable tenant at a fair rent is worth more than a top price from a risky one." },

      { t: "h2", text: "Quick checklist" },
      { t: "check", items: [
        "Move-out inspection done with photos",
        "Keys and access cards collected",
        "Security deposit settled in writing",
        "Deep cleaning, AC service and pest control completed",
        "Repairs and painting finished",
        "Old furniture kept, replaced or sold",
        "Previous Ejari cancelled and utilities closed",
        "Rent checked against the market",
        "New photos taken and listing live",
      ] },
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
export const postPath = (slug: string) => `/blog/${slug}`;
export const postUrl = (slug: string) => `${site.url}${postPath(slug)}`;
export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
