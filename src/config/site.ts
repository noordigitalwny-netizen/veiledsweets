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
  tagline: "Handcrafted pastries, cakes & cookies, made to order.",
  description:
    "Veiled Sweets is a small made-to-order bakery creating custom cakes, pastries, cookies and sweet boxes for birthdays, weddings, Eid, showers and everyday treats. Order via Instagram or Facebook.",

  /**
   * Optional area served, e.g. "Buffalo, NY & surrounding areas". Shown in
   * structured data only when set. Never put a street address here.
   * TODO(placeholder): confirm with the baker before filling in.
   */
  serviceArea: undefined as string | undefined,

  // ── SEO ────────────────────────────────────────────────────────────────
  seo: {
    title: "Veiled Sweets | Made-to-Order Cakes, Pastries & Cookies",
    description:
      "Custom cakes, pastries, cookies and sweet boxes, baked fresh to order in small batches. Order by DM on Instagram or Facebook. No storefront; pickup or delivery is arranged privately.",
    keywords: [
      "made to order bakery",
      "custom cakes",
      "celebration cakes",
      "cookies",
      "pastries",
      "cupcakes",
      "macarons",
      "dessert boxes",
      "Veiled Sweets",
    ],
  },

  // ── Social & profiles ──────────────────────────────────────────────────
  instagram: {
    // TODO(placeholder): replace with the real Instagram handle and URL.
    handle: "@veiledsweets",
    url: "https://www.instagram.com/veiledsweets",
    // Opens a DM thread directly. TODO(placeholder): uses the same handle.
    dmUrl: "https://ig.me/m/veiledsweets",
  },
  facebook: {
    // TODO(placeholder): replace with the real Facebook Page URL.
    pageUrl: "https://www.facebook.com/veiledsweets",
    // Messenger link to the Page. TODO(placeholder): uses the same page name.
    messengerUrl: "https://m.me/veiledsweets",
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
        body: "DM us on Instagram or Facebook with your date, the treats you'd like, and how many people you're serving.",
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
        q: "Do you handle allergies or dietary requests?",
        a: "Tell us about any allergies when you message, and we'll be upfront about what we can and can't safely accommodate.",
      },
    ],
  },

  // ── Featured treats (placeholders until real photos are added) ─────────
  // To use a real photo: put it in /public/images/treats/ and set `image`
  // to "/images/treats/your-photo.jpg".
  featuredTreats: [
    {
      name: "Celebration Cakes",
      description: "Layered sponge, silky buttercream and fresh fruit, designed around your theme.",
      tag: "Custom",
      priceHint: "From $55",
      image: "/images/placeholders/celebration-cake.svg",
      imageAlt: "Layered celebration cake topped with berries",
    },
    {
      name: "Signature Cookies",
      description: "Thick, chewy cookies with brown butter and good chocolate. Boxes of 6 or 12.",
      tag: "Bestseller",
      priceHint: "From $18",
      image: "/images/placeholders/cookies.svg",
      imageAlt: "Chocolate chip cookies",
    },
    {
      name: "Cupcakes",
      description: "Soft cupcakes with piped frosting in your colors. Perfect for parties.",
      priceHint: "From $30 / dozen",
      image: "/images/placeholders/cupcakes.svg",
      imageAlt: "Two frosted cupcakes",
    },
    {
      name: "Buttery Pastries",
      description: "Flaky croissants and laminated pastries for brunches and gatherings.",
      tag: "Weekend",
      image: "/images/placeholders/croissants.svg",
      imageAlt: "Golden croissants",
    },
    {
      name: "Macarons",
      description: "Delicate almond shells with ganache and buttercream fillings in pastel shades.",
      image: "/images/placeholders/macarons.svg",
      imageAlt: "Pastel macarons stacked on a plate",
    },
    {
      name: "Sweet Gift Boxes",
      description: "Curated assortments for Eid, holidays, thank-yous and favors.",
      tag: "Seasonal",
      image: "/images/placeholders/gift-box.svg",
      imageAlt: "Gift box tied with a dusty rose ribbon",
    },
  ] satisfies Treat[],

  // ── Gallery fallback (shown until a live Instagram feed is connected) ──
  galleryImages: [
    { src: "/images/placeholders/celebration-cake.svg", alt: "Celebration cake with berries" },
    { src: "/images/placeholders/berry-tart.svg", alt: "Berry tart" },
    { src: "/images/placeholders/cookies.svg", alt: "Chocolate chip cookies" },
    { src: "/images/placeholders/cinnamon-rolls.svg", alt: "Glazed cinnamon rolls" },
    { src: "/images/placeholders/macarons.svg", alt: "Pastel macarons" },
    { src: "/images/placeholders/vanilla-cake.svg", alt: "Vanilla bean layer cake" },
    { src: "/images/placeholders/cupcakes.svg", alt: "Frosted cupcakes" },
    { src: "/images/placeholders/brownies.svg", alt: "Fudgy brownies" },
    { src: "/images/placeholders/croissants.svg", alt: "Croissants" },
    { src: "/images/placeholders/gift-box.svg", alt: "Veiled Sweets gift box" },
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
