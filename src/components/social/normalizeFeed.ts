export type FeedPost = {
  id: string;
  imageUrl: string;
  href: string;
  caption: string;
};

type AnyRecord = Record<string, unknown>;

const str = (v: unknown) => (typeof v === "string" ? v : "");

function isSafeUrl(url: string) {
  return /^https:\/\//i.test(url);
}

/** Pick the best image from a post object across common feed shapes. */
function pickImage(p: AnyRecord): string {
  const sizes = p.sizes as AnyRecord | undefined;
  const medium = sizes?.medium as AnyRecord | undefined;
  const mediaType = str(p.mediaType || p.media_type).toUpperCase();
  const candidates = [
    str(medium?.mediaUrl),
    // Videos: prefer the thumbnail over the video file.
    mediaType === "VIDEO" ? str(p.thumbnailUrl || p.thumbnail_url) : "",
    str(p.mediaUrl),
    str(p.media_url),
    str(p.thumbnailUrl),
    str(p.thumbnail_url),
    str(p.image),
    str(p.imageUrl),
    str(p.full_picture),
    str(p.picture),
  ];
  return candidates.find((u) => u && isSafeUrl(u)) ?? "";
}

/**
 * Turns an unknown JSON feed payload into a clean list of posts.
 * Works with Behold, Instagram Graph API-style, and simple custom feeds.
 * Anything unrecognised is skipped rather than throwing.
 */
export function normalizeFeed(payload: unknown, max: number): FeedPost[] {
  let list: unknown = payload;
  if (list && typeof list === "object" && !Array.isArray(list)) {
    const o = list as AnyRecord;
    list = o.posts ?? o.data ?? o.items ?? [];
  }
  if (!Array.isArray(list)) return [];

  const posts: FeedPost[] = [];
  for (const [i, raw] of list.entries()) {
    if (!raw || typeof raw !== "object") continue;
    const p = raw as AnyRecord;
    const imageUrl = pickImage(p);
    if (!imageUrl) continue;
    const link = str(p.permalink || p.permalink_url || p.link || p.url);
    const caption = str(p.prunedCaption || p.caption || p.message || p.alt).trim();
    posts.push({
      id: str(p.id) || `post-${i}`,
      imageUrl,
      href: isSafeUrl(link) ? link : "",
      caption,
    });
    if (posts.length >= max) break;
  }
  return posts;
}
