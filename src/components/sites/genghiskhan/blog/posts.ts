/**
 * Blog structure: sections and articles, shared by every language.
 * Texts live in content/<lang>.ts (server only) and URL slugs in slugs/<lang>.ts (small, also used by the
 * header's language switcher). The cover photo of each article is public/sites/genghiskhan/blog/<id>.jpg.
 */
export const BLOG_SECTIONS = ["experience", "menu", "visit"] as const;
export type SectionId = (typeof BLOG_SECTIONS)[number];

export const POST_IDS = [
  "tabletop-grill",
  "cooking-with-fire",
  "travellers-choice-2025",
  "family-dining",
  "la-caleta",
  "lamb-shoulder",
  "menu-guide",
  "premium-meats",
  "seafood-grill",
  "how-to-book",
  "groups-events",
  "gift-cards",
] as const;

/** Articles written in advance; each appears on the site on its date (see PUBLISHED_POSTS). */
export const SCHEDULED_POST_IDS = [
  // Lot 1 · December 2026 – March 2027
  "christmas-groups",
  "new-year-terrace",
  "winter-outdoor-dining",
  "carnival-dinner",
  "valentines-dinner",
  "house-sauces",
  "easter-costa-adeje",
  // Lot 2 · April – June 2027
  "starters-salads",
  "chicken-skewers",
  "side-dishes",
  "kids-grill-tips",
  "summer-sunset",
  "pork-ribs",
  // Lot 3 · July – September 2027
  "summer-seafood",
  "friends-celebrations",
  "doneness-guide",
  "charcoal-flavour",
  "weeknight-dinner",
  "lamb-beyond-shoulder",
  // Lot 4 · October – December 2027
  "birthdays-anniversaries",
  "sharing-plates",
  "autumn-terrace-nights",
  "travellers-choice-anniversary",
  "christmas-gift-card",
  "company-dinners",
] as const;

export type BasePostId = (typeof POST_IDS)[number];
export type ScheduledPostId = (typeof SCHEDULED_POST_IDS)[number];
export type PostId = BasePostId | ScheduledPostId;

export type BlogPost = { id: PostId; section: SectionId; date: string };

/** Every article, newest first. `date` is the publication date (ISO, Canary Islands time). */
export const POSTS: BlogPost[] = [
  // Scheduled: published automatically on their date by the daily build (.github/workflows/pages.yml).
  { id: "company-dinners", section: "visit", date: "2027-12-15" },
  { id: "christmas-gift-card", section: "visit", date: "2027-12-01" },
  { id: "travellers-choice-anniversary", section: "experience", date: "2027-11-15" },
  { id: "autumn-terrace-nights", section: "experience", date: "2027-11-01" },
  { id: "sharing-plates", section: "menu", date: "2027-10-15" },
  { id: "birthdays-anniversaries", section: "visit", date: "2027-10-01" },
  { id: "lamb-beyond-shoulder", section: "menu", date: "2027-09-15" },
  { id: "weeknight-dinner", section: "visit", date: "2027-09-01" },
  { id: "charcoal-flavour", section: "experience", date: "2027-08-15" },
  { id: "doneness-guide", section: "menu", date: "2027-08-01" },
  { id: "friends-celebrations", section: "visit", date: "2027-07-15" },
  { id: "summer-seafood", section: "menu", date: "2027-07-01" },
  { id: "pork-ribs", section: "menu", date: "2027-06-15" },
  { id: "summer-sunset", section: "visit", date: "2027-06-01" },
  { id: "kids-grill-tips", section: "experience", date: "2027-05-15" },
  { id: "side-dishes", section: "menu", date: "2027-05-01" },
  { id: "chicken-skewers", section: "menu", date: "2027-04-15" },
  { id: "starters-salads", section: "menu", date: "2027-04-01" },
  { id: "easter-costa-adeje", section: "visit", date: "2027-03-15" },
  { id: "house-sauces", section: "menu", date: "2027-03-01" },
  { id: "valentines-dinner", section: "experience", date: "2027-02-15" },
  { id: "carnival-dinner", section: "experience", date: "2027-02-01" },
  { id: "winter-outdoor-dining", section: "experience", date: "2027-01-15" },
  { id: "new-year-terrace", section: "experience", date: "2027-01-01" },
  { id: "christmas-groups", section: "visit", date: "2026-12-15" },
  // Published

  { id: "how-to-book", section: "visit", date: "2026-11-27" },
  { id: "lamb-shoulder", section: "menu", date: "2026-11-25" },
  { id: "tabletop-grill", section: "experience", date: "2026-11-23" },
  { id: "travellers-choice-2025", section: "experience", date: "2026-11-20" },
  { id: "menu-guide", section: "menu", date: "2026-11-18" },
  { id: "groups-events", section: "visit", date: "2026-11-16" },
  { id: "cooking-with-fire", section: "experience", date: "2026-11-13" },
  { id: "premium-meats", section: "menu", date: "2026-11-11" },
  { id: "family-dining", section: "experience", date: "2026-11-09" },
  { id: "gift-cards", section: "visit", date: "2026-11-06" },
  { id: "seafood-grill", section: "menu", date: "2026-11-04" },
  { id: "la-caleta", section: "experience", date: "2026-11-02" },
];

/** Today in the Canary Islands (YYYY-MM-DD). BLOG_TODAY=YYYY-MM-DD overrides it (previews, tests). */
export function blogToday(): string {
  if (process.env.BLOG_TODAY) return process.env.BLOG_TODAY;
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Atlantic/Canary", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
}

/**
 * Articles visible on the site: those dated today or earlier at build time. The site is rebuilt every day, so
 * a scheduled article appears on its date. BLOG_PREVIEW_ALL=1 shows every article (local previews only).
 */
export const PUBLISHED_POSTS: BlogPost[] =
  process.env.BLOG_PREVIEW_ALL === "1" ? POSTS : POSTS.filter((p) => p.date <= blogToday());

export type PostText = {
  title: string;
  /** One or two sentences for cards and the meta description (max ~160 characters). */
  excerpt: string;
  /** Describes the cover photo. */
  imageAlt: string;
  /**
   * Article body in light Markdown: paragraphs separated by a blank line, "## " subheadings, "- " bullet
   * lists, and inline **bold** / [label](href). Hrefs starting with "/" are site pages (localised automatically).
   */
  body: string;
};

/** Texts of the blog in one language. */
export type BlogContent = {
  sections: Record<SectionId, { name: string; description: string }>;
  posts: Record<PostId, PostText>;
};

/** content/<lang>.ts: the first twelve articles. */
export type BaseBlogContent = {
  sections: Record<SectionId, { name: string; description: string }>;
  posts: Record<BasePostId, PostText>;
};

/** content/scheduled/<lang>/lot-<n>.ts: the texts of one lot of scheduled articles. */
export type ScheduledLot = Partial<Record<ScheduledPostId, PostText>>;

/** slugs/scheduled/<lang>/lot-<n>.ts: the URL slugs of one lot of scheduled articles. */
export type ScheduledLotSlugs = Partial<Record<ScheduledPostId, string>>;

/** URL slugs in one language (lowercase, ascii, hyphens). */
export type BlogSlugs = { sections: Record<SectionId, string>; posts: Record<PostId, string> };
export type BaseBlogSlugs = { sections: Record<SectionId, string>; posts: Record<BasePostId, string> };
