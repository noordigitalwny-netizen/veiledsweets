/**
 * Veiled Sweets: central site configuration.
 *
 * Everything the site shows about the business lives here. Edit this one file
 * to update links, copy, treats and gallery images. No other file needs to
 * change for day-to-day updates.
 *
 * ⚠️ PLACEHOLDER values are marked with `TODO(placeholder)`. Replace them
 *    with the real accounts before launch.
 *
 * Site rules (keep these true when editing):
 *  - Never add a physical street address anywhere.
 *  - Every order / contact action goes to Instagram or Facebook (no forms).
 */

export type Treat = {
  name: string;
  description: string;
  /** Short tag shown on the card, e.g. "Bestseller" or "Seasonal". */
  tag?: string;
  /** Optional price hint, e.g. "From $45". Leave undefined to hide. */
  priceHint?: string;
  image: string;
  imageAlt: string;
};

export type GalleryImage = {
  src: string;
  alt: string;
  /** Optional link to the original Instagram post. */
  href?: string;
};

/** Parses NEXT_PUBLIC_SOCIAL_WIDGET_ATTRIBUTES, a JSON object of string values. */
function parseAttributes(raw: string | undefined): Record<string, string> | undefined {
  if (!raw) return undefined;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      return Object.fromEntries(
        Object.entries(parsed as Record<string, unknown>).map(([k, v]) => [k, String(v ?? "")]),
      );
    }
  } catch {
    // Ignore malformed JSON; the widget just gets no extra attributes.
  }
  return undefined;
}

export const siteConfig = {
  // ── Brand ──────────────────────────────────────────────────────────────
  name: "Veiled Sweets",
  domain: "https://www.veiledsweets.com",
  tagline: "Elegant custom treats for your special events, made to order.",
  description:
    "Veiled Sweets makes elegant custom treats for special events in Buffalo, NY & Western New York: cupcakes, dipped Oreos, dipped pretzels, gelatin-free marshmallow pops, cheesecake minis and celebration cakes. Everything is made to order. Order by DM on Instagram or Facebook.",

  /**
   * Area served, from the bakery's own Instagram/Facebook bios. Used in
   * structured data. Never put a street address here. Set to undefined to hide.
   */
  serviceArea: "Buffalo, NY & Western New York" as string | undefined,

  // ── SEO ────────────────────────────────────────────────────────────────
  seo: {
    title: "Veiled Sweets | Custom Cupcakes, Dipped Treats & Cakes in Buffalo, NY",
    description:
      "Made-to-order cupcakes, dipped Oreos, dipped pretzels, gelatin-free marshmallow pops and celebration cakes in Buffalo, NY & WNY. Order by DM on Instagram or Facebook. No storefront; pickup or delivery is arranged privately.",
    keywords: [
      "made to order desserts Buffalo NY",
      "custom cupcakes Buffalo",
      "chocolate covered Oreos",
      "dipped pretzels",
      "gelatin-free marshmallow pops",
      "custom birthday cake WNY",
      "dessert table treats",
      "Veiled Sweets",
    ],
  },

  // ── Social & profiles ──────────────────────────────────────────────────
  instagram: {
    handle: "@veiledsweets",
    url: "https://www.instagram.com/veiledsweets/",
    // Opens a DM thread directly.
    dmUrl: "https://ig.me/m/veiledsweets",
  },
  facebook: {
    pageUrl: "https://www.facebook.com/p/Veiledsweets-61596628988628/",
    // Messenger link to the Page (by Page ID).
    messengerUrl: "https://m.me/61596628988628",
  },
  /**
   * Google Business Profile (optional). Leave as `undefined` to hide the link.
   * TODO(placeholder): paste the share link from Google Business Profile, e.g.
   * "https://g.page/r/XXXXXXXXXXXX" (no street address is shown either way).
   */
  googleBusinessUrl: undefined as string | undefined,

  // ── Ordering ───────────────────────────────────────────────────────────
  ordering: {
    badge: "Made to Order",
    // TODO(placeholder): confirm lead times with the baker.
    leadTime: "Please order at least 5–7 days ahead. Custom & tiered cakes need 2 weeks.",
    note: "Every treat is baked fresh to order in small batches. No walk-in storefront: pickup or delivery details are shared privately once your order is confirmed.",
    steps: [
      {
        title: "Send a message",
        body: "DM us on Instagram or Facebook with your date, theme and guest count.",
      },
      {
        title: "Design it together",
        body: "We'll talk flavors, colors and any inspiration photos, then send a quote.",
      },
      {
        title: "Confirm & we bake",
        body: "Once your deposit is in, your date is reserved and everything is baked fresh for you.",
      },
      {
        title: "Pickup or delivery",
        body: "We'll arrange a pickup time or delivery privately. No storefront, no waiting in line.",
      },
    ],
    // Keep answers short. Shown on the homepage and the How to Order page.
    faqs: [
      {
        q: "How far in advance should I order?",
        a: "Most orders need 5–7 days' notice. Custom celebration and tiered cakes need about 2 weeks. For last-minute requests, send a message and we'll let you know if we can fit you in.",
      },
      {
        q: "Can you make something custom?",
        a: "Yes. Custom flavors, colors, themes and messages are what we love most. Send your idea and any inspiration photos in a DM and we'll put together a quote.",
      },
      {
        q: "How do pickup and delivery work?",
        a: "Pickup or delivery is arranged privately by DM on Instagram or Facebook once your order is confirmed. We'll share the time and details there.",
      },
      {
        q: "Is there a shop I can walk into?",
        a: "No. Veiled Sweets is a made-to-order bakery with no walk-in storefront. Everything is baked fresh for confirmed orders only.",
      },
      {
        q: "Are your marshmallow pops gelatin-free?",
        a: "Yes. Our marshmallows are 100% gelatin-free and vegetarian.",
      },
      {
        q: "Do you handle allergies or dietary requests?",
        a: "Tell us about any allergies when you message, and we'll be upfront about what we can and can't safely accommodate.",
      },
    ],
  },

  // ── Featured treats (real photos in /public/images/treats/) ────────────
  // To use a real photo: put it in /public/images/treats/ and set `image`
  // to "/images/treats/your-photo.jpg".
  featuredTreats: [
    // From the Veiled Sweets menu posted on Instagram. "Standard" prices are
    // per dozen; custom designs start at the higher price.
    {
      name: "Freshly Baked Cupcakes",
      description: "Vanilla or chocolate base with smooth vanilla, chocolate or cream cheese frosting.",
      tag: "Bestseller",
      priceHint: "$30/dozen · Custom $35+",
      image: "/images/treats/cupcakes-baby-shower.jpg",
      imageAlt: "Pink and blue frosted cupcakes on a tiered stand with an Oh Baby topper",
    },
    {
      name: "Custom Dipped Oreos",
      description: "Classic Oreos fully coated in a smooth, glossy candy shell, decorated to your theme.",
      tag: "Custom",
      priceHint: "$24/dozen · Custom $30+",
      image: "/images/treats/dipped-oreo-pop.jpg",
      imageAlt: "White candy-dipped Oreo pop with blue drizzle and pearl sprinkles",
    },
    {
      name: "Celebration Cakes",
      description: "Birthday and special-occasion cakes, like our red velvet, decorated around your theme. Message us for a quote.",
      tag: "Custom",
      image: "/images/treats/red-velvet-cake.jpg",
      imageAlt: "Red velvet cake topped with red velvet crumbs and piped cream cheese frosting",
    },
    {
      name: "Gelatin-Free Marshmallow Pops",
      description: "Our marshmallows are 100% gelatin-free and vegetarian, dipped and decorated on a stick.",
      priceHint: "$24/dozen · Custom $30+",
      image: "/images/placeholders/marshmallow-pops.svg",
      imageAlt: "Dipped marshmallow pops",
    },
    {
      name: "Dipped Pretzels",
      description: "The perfect sweet and salty twist, with a clean 1-inch handle.",
      priceHint: "$15/dozen · Custom $22+",
      image: "/images/treats/dipped-pretzels.jpg",
      imageAlt: "Green and white dipped pretzel rods in holographic favor bags with a thank-you tag",
    },
    {
      name: "Oreo Cheesecake Minis",
      description: "Creamy no-bake Oreo cheesecake on an Oreo cookie crust, topped with whipped cream and Oreo crumbs.",
      tag: "New",
      priceHint: "$4 each · 6 for $21 · 12 for $40",
      image: "/images/treats/oreo-cheesecake-minis.jpg",
      imageAlt: "Box of mini Oreo cheesecakes topped with whipped cream and Oreo crumbs",
    },
  ] satisfies Treat[],

  // ── Gallery fallback (shown until a live Instagram feed is connected) ──
  // Photos supplied by Veiled Sweets (also posted on Instagram).
  galleryImages: [
    { src: "/images/treats/cupcakes-gold-toppers.jpg", alt: "Chocolate cupcakes with gold glitter toppers for a celebration", href: "https://www.instagram.com/veiledsweets/" },
    { src: "/images/treats/cupcakes-baby-shower.jpg", alt: "Pink and blue cupcakes for a baby shower", href: "https://www.instagram.com/veiledsweets/" },
    { src: "/images/treats/red-velvet-cake.jpg", alt: "Red velvet cake", href: "https://www.instagram.com/veiledsweets/" },
    { src: "/images/treats/dipped-oreo-pop.jpg", alt: "Candy-dipped Oreo pop with pearl sprinkles", href: "https://www.instagram.com/veiledsweets/" },
    { src: "/images/treats/dipped-pretzels.jpg", alt: "Dipped pretzels wrapped as party favors", href: "https://www.instagram.com/veiledsweets/" },
    { src: "/images/treats/oreo-cheesecake-minis.jpg", alt: "Mini Oreo cheesecakes", href: "https://www.instagram.com/veiledsweets/" },
  ] satisfies GalleryImage[],

  // ── Social showcase (homepage) ─────────────────────────────────────
  /**
   * Keeps the homepage fresh from Instagram/Facebook without code edits.
   * Pick ONE source (checked in this order). Values can be set here or with
   * environment variables (see .env.example); env vars win when present.
   *
   *  1. widget: a hosted feed widget (Elfsight, Behold, SociableKit, Curator…).
   *     Paste the widget's <script src> and the class/attributes of the <div>
   *     it renders into. The script is only loaded when the visitor scrolls
   *     near the section.
   *  2. jsonFeedUrl: a JSON feed endpoint returning posts (e.g. Behold JSON
   *     feed). Accepts an array or { posts | data | items: [...] } with fields
   *     like mediaUrl / media_url / thumbnailUrl, permalink, caption.
   *  3. Neither set → the fallback photo grid (galleryImages) + profile cards.
   *
   * If the widget or feed fails, is blocked, or is slow, the fallback shows.
   */
  socialFeed: {
    widget: {
      // TODO(placeholder): e.g. "https://static.elfsight.com/platform/platform.js"
      scriptSrc: process.env.NEXT_PUBLIC_SOCIAL_WIDGET_SCRIPT_SRC || "",
      // TODO(placeholder): e.g. "elfsight-app-xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
      containerClass: process.env.NEXT_PUBLIC_SOCIAL_WIDGET_CLASS || "",
      // Extra attributes some widgets need on their container div,
      // e.g. { "data-elfsight-app-lazy": "" } or { "data-behold-id": "abc123" }.
      containerAttributes: parseAttributes(process.env.NEXT_PUBLIC_SOCIAL_WIDGET_ATTRIBUTES) ?? {},
    },
    // TODO(placeholder): e.g. "https://feeds.behold.so/XXXXXXXXXXXX"
    jsonFeedUrl: process.env.NEXT_PUBLIC_SOCIAL_FEED_URL || "",
    /** Max posts shown from a JSON feed. */
    maxItems: 8,
    /** Show the fallback if the widget/feed hasn't rendered within this time. */
    timeoutMs: 10000,
  },

  // ── Navigation ─────────────────────────────────────────────────────────
  nav: [
    { label: "Home", href: "/" },
    { label: "Treats", href: "/treats" },
    { label: "Gallery", href: "/gallery" },
    { label: "How to Order", href: "/order" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
