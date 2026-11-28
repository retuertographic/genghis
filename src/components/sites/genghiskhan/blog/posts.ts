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
export type PostId = (typeof POST_IDS)[number];

export type BlogPost = { id: PostId; section: SectionId; date: string };

/** Newest first. `date` is the publication date (ISO). */
export const POSTS: BlogPost[] = [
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

/** Texts of the blog in one language. */
export type BlogContent = {
  sections: Record<SectionId, { name: string; description: string }>;
  posts: Record<
    PostId,
    {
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
    }
  >;
};

/** URL slugs in one language (lowercase, ascii, hyphens). */
export type BlogSlugs = { sections: Record<SectionId, string>; posts: Record<PostId, string> };
