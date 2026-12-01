import type { MetadataRoute } from "next";
import { BLOG_SECTIONS, PUBLISHED_POSTS as POSTS } from "@/components/sites/genghiskhan/blog/posts";
import { blogNeutralPath } from "@/components/sites/genghiskhan/blog/slugs";
import { SITE_URL } from "@/components/sites/genghiskhan/data";
import { LANGS, localizedPath, type Lang } from "@/components/sites/genghiskhan/i18n";
import { PAGES } from "@/components/sites/genghiskhan/routes";

export const dynamic = "force-static";

type Entry = { neutral: (lang: Lang) => string; priority: number; lastModified?: Date };

/** Every page in every language, each listing its translations (hreflang). */
export default function sitemap(): MetadataRoute.Sitemap {
  const built = new Date();
  const latestPost = new Date(POSTS[0].date);
  const entries: Entry[] = [
    ...Object.values(PAGES).map(({ path }) => ({
      neutral: () => path,
      priority: path === "/" ? 1 : path === "/menu/" || path === "/bookings/" ? 0.9 : 0.7,
    })),
    { neutral: () => blogNeutralPath.index(), priority: 0.7, lastModified: latestPost },
    ...BLOG_SECTIONS.map((s) => ({ neutral: (l: Lang) => blogNeutralPath.section(l, s), priority: 0.5, lastModified: latestPost })),
    ...POSTS.map((p) => ({ neutral: (l: Lang) => blogNeutralPath.post(l, p.id), priority: 0.6, lastModified: new Date(p.date) })),
  ];
  return entries.flatMap(({ neutral, priority, lastModified }) => {
    const languages = Object.fromEntries(LANGS.map((l) => [l, SITE_URL + localizedPath(l, neutral(l))]));
    return LANGS.map((lang) => ({
      url: languages[lang],
      lastModified: lastModified ?? built,
      changeFrequency: "monthly" as const,
      priority,
      alternates: { languages },
    }));
  });
}
