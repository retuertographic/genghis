import { localizedPath, type Lang } from "../../i18n/config";
import { POSTS, type BaseBlogSlugs, type BlogSlugs, type PostId, type ScheduledLotSlugs, type SectionId } from "../posts";
import { de } from "./de";
import { en } from "./en";
import { es } from "./es";
import { fr } from "./fr";
import { it } from "./it";
import { nl } from "./nl";
import { scheduledSlugs as deScheduled } from "./scheduled/de";
import { scheduledSlugs as enScheduled } from "./scheduled/en";
import { scheduledSlugs as esScheduled } from "./scheduled/es";
import { scheduledSlugs as frScheduled } from "./scheduled/fr";
import { scheduledSlugs as itScheduled } from "./scheduled/it";
import { scheduledSlugs as nlScheduled } from "./scheduled/nl";

const merge = (base: BaseBlogSlugs, scheduled: ScheduledLotSlugs): BlogSlugs => ({
  sections: base.sections,
  posts: { ...base.posts, ...scheduled } as BlogSlugs["posts"],
});

/** URL slugs of every language. Small on purpose: the header's language switcher needs them in the browser. */
const SLUGS: Record<Lang, BlogSlugs> = {
  en: merge(en, enScheduled),
  es: merge(es, esScheduled),
  de: merge(de, deScheduled),
  fr: merge(fr, frScheduled),
  it: merge(it, itScheduled),
  nl: merge(nl, nlScheduled),
};

export function blogSlugs(lang: Lang): BlogSlugs {
  return SLUGS[lang];
}

const sectionOf = (id: PostId): SectionId => POSTS.find((p) => p.id === id)!.section;

/** Language-neutral paths (no /<lang> prefix); wrap them in localizedPath() for links. */
export const blogNeutralPath = {
  index: () => "/blog/",
  section: (lang: Lang, section: SectionId) => `/blog/${SLUGS[lang].sections[section]}/`,
  post: (lang: Lang, id: PostId) => `/blog/${SLUGS[lang].sections[sectionOf(id)]}/${SLUGS[lang].posts[id]}/`,
};

/** Final link paths (with the language prefix). */
export const blogPath = {
  index: (lang: Lang) => localizedPath(lang, blogNeutralPath.index()),
  section: (lang: Lang, section: SectionId) => localizedPath(lang, blogNeutralPath.section(lang, section)),
  post: (lang: Lang, id: PostId) => localizedPath(lang, blogNeutralPath.post(lang, id)),
};

/** Finds the section (and article) a /blog/… path of `lang` points to. */
export function resolveBlogPath(lang: Lang, path: string): { section?: SectionId; post?: PostId } | null {
  const [, blog, sectionSlug, postSlug] = path.split("/");
  if (blog !== "blog") return null;
  if (!sectionSlug) return {};
  const s = SLUGS[lang];
  const section = (Object.keys(s.sections) as SectionId[]).find((id) => s.sections[id] === sectionSlug);
  if (!section) return null;
  if (!postSlug) return { section };
  const post = (Object.keys(s.posts) as PostId[]).find((id) => s.posts[id] === postSlug && sectionOf(id) === section);
  return post ? { section, post } : null;
}

/** Same blog page in another language (language-neutral path), e.g. for the language switcher. */
export function translateBlogPath(path: string, from: Lang, to: Lang): string {
  const target = resolveBlogPath(from, path);
  if (!target) return path;
  if (target.post) return blogNeutralPath.post(to, target.post);
  if (target.section) return blogNeutralPath.section(to, target.section);
  return blogNeutralPath.index();
}
