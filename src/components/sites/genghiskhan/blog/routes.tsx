import type { Metadata } from "next";
import { BASE_PATH, SITE_URL } from "../data";
import { DEFAULT_LANG, getDictionary, LANGS, localizedPath, type Lang } from "../i18n";
import { BlogArticlePage, BlogIndexPage, BlogSectionPage, coverSrc } from "./blog-pages";
import { getBlogContent } from "./content";
import { BLOG_SECTIONS, PUBLISHED_POSTS as POSTS, type PostId, type SectionId } from "./posts";
import { blogNeutralPath, blogSlugs, resolveBlogPath } from "./slugs";

/* Route modules for /blog/, /blog/<section>/ and /blog/<section>/<article>/ in every language. */

function metadata(lang: Lang, title: string, description: string, neutral: (l: Lang) => string, image?: string): Metadata {
  const siteName = getDictionary(lang).meta.siteName;
  const languages: Record<string, string> = {};
  for (const l of LANGS) languages[l] = SITE_URL + localizedPath(l, neutral(l));
  languages["x-default"] = SITE_URL + localizedPath(DEFAULT_LANG, neutral(DEFAULT_LANG));
  const og = image ?? `${SITE_URL}/sites/genghiskhan/_img/og-image.jpg`;
  return {
    title: `${title} – ${siteName}`,
    description,
    icons: { icon: `${BASE_PATH}/favicon.png` },
    alternates: { canonical: languages[lang], languages },
    openGraph: { title, description, siteName, locale: lang, url: languages[lang], type: "article", images: [{ url: og }] },
    twitter: { card: "summary_large_image", title, description, images: [og] },
  };
}

const coverUrl = (id: PostId) => SITE_URL + coverSrc(id).slice(BASE_PATH.length);

export function blogIndexMetadata(lang: Lang): Metadata {
  const t = getDictionary(lang).meta.pages.blog;
  return metadata(lang, t.title, t.description, () => blogNeutralPath.index());
}

export function blogSectionMetadata(lang: Lang, section: SectionId): Metadata {
  const s = getBlogContent(lang).sections[section];
  return metadata(lang, `${s.name} · Blog`, s.description, (l) => blogNeutralPath.section(l, section), coverUrl(POSTS.find((p) => p.section === section)!.id));
}

export function blogPostMetadata(lang: Lang, id: PostId): Metadata {
  const p = getBlogContent(lang).posts[id];
  return metadata(lang, p.title, p.excerpt, (l) => blogNeutralPath.post(l, id), coverUrl(id));
}

/** Static params of one language: every section slug, and every (section, article) pair. */
export const sectionParams = (lang: Lang) => BLOG_SECTIONS.map((s) => ({ section: blogSlugs(lang).sections[s] }));
export const postParams = (lang: Lang) =>
  POSTS.map((p) => ({ section: blogSlugs(lang).sections[p.section], post: blogSlugs(lang).posts[p.id] }));

type SectionParams = { section: string };
type PostParams = { section: string; post: string };

function lookup(lang: Lang, section: string, post?: string) {
  const found = resolveBlogPath(lang, `/blog/${section}/${post ? `${post}/` : ""}`);
  if (!found?.section || (post && !found.post)) throw new Error(`Unknown blog path for ${lang}: ${section}/${post ?? ""}`);
  return found as { section: SectionId; post?: PostId };
}

export const BlogIndex = BlogIndexPage;

export async function sectionPageFor(lang: Lang, params: Promise<SectionParams>) {
  const { section } = await params;
  return <BlogSectionPage lang={lang} section={lookup(lang, section).section} />;
}
export async function sectionMetadataFor(lang: Lang, params: Promise<SectionParams>) {
  const { section } = await params;
  return blogSectionMetadata(lang, lookup(lang, section).section);
}
export async function postPageFor(lang: Lang, params: Promise<PostParams>) {
  const { section, post } = await params;
  return <BlogArticlePage lang={lang} id={lookup(lang, section, post).post!} />;
}
export async function postMetadataFor(lang: Lang, params: Promise<PostParams>) {
  const { section, post } = await params;
  return blogPostMetadata(lang, lookup(lang, section, post).post!);
}
