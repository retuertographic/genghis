import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { BookNowButton } from "../booking-modal";
import { ASSETS, SITE_URL } from "../data";
import { getDictionary, localizedPath, type Dictionary, type Lang } from "../i18n";
import { PageBanner } from "../page-sections";
import { Reveal } from "../reveal";
import { BgSection, Display } from "../shared";
import { Tilt } from "../tilt";
import { getBlogContent, readingMinutes } from "./content";
import { Markdown } from "./markdown";
import { BLOG_SECTIONS, PUBLISHED_POSTS as POSTS, type BlogContent, type BlogPost, type PostId, type SectionId } from "./posts";
import { ShareButtons } from "./share-buttons";
import { blogPath } from "./slugs";

/** Cover photo of an article (see public/sites/genghiskhan/blog/CREDITS.md). */
export const coverSrc = (id: PostId) => `${ASSETS}/blog/${id}.jpg`;

const formatDate = (lang: Lang, iso: string) =>
  new Intl.DateTimeFormat(lang, { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }).format(new Date(iso));

/* ---------- Building blocks ---------- */

function Crumbs({ items, light }: { items: { label: string; href?: string }[]; light?: boolean }) {
  return (
    <nav aria-label="Breadcrumb" className={cn("font-poppins text-[13px] leading-[20px]", light ? "text-white/80" : "text-[#777]")}>
      <ol className="flex flex-wrap items-center gap-x-[8px] gap-y-[2px]">
        {items.map((item, i) => (
          <li key={item.label} className="flex items-center gap-[8px]">
            {i > 0 && <span aria-hidden>/</span>}
            {item.href ? (
              <Link href={item.href} className={cn("transition-colors", light ? "hover:text-white" : "hover:text-[#cfa670]")}>
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className={light ? "text-white" : "text-[#222529]"}>
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Article card: 16:10 photo, section, title, excerpt, "Read →". */
export function BlogCard({ lang, post, content, t }: { lang: Lang; post: BlogPost; content: BlogContent; t: Dictionary["blog"] }) {
  const text = content.posts[post.id];
  return (
    <Link
      href={blogPath.post(lang, post.id)}
      className="group flex h-full flex-col overflow-hidden rounded-[12px] bg-white shadow-[0_2px_30px_rgba(0,0,0,0.08)] transition-shadow hover:shadow-[0_8px_40px_rgba(0,0,0,0.16)]"
    >
      <span className="relative block aspect-[16/10] overflow-hidden bg-[#111]">
        <Image
          src={coverSrc(post.id)}
          alt={text.imageAlt}
          fill
          sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </span>
      <span className="flex flex-1 flex-col px-[22px] pb-[22px] pt-[18px]">
        <span className="font-poppins text-[11px] font-semibold uppercase tracking-[2px] text-[#cfa670]">
          {content.sections[post.section].name}
        </span>
        <span className="mt-[8px] font-cinzel text-[21px] font-semibold leading-[1.25] tracking-[-0.5px] text-[#222529]">
          {text.title}
        </span>
        <span className="mt-[10px] flex-1 font-poppins text-[14px] leading-[22px] text-[#777]">{text.excerpt}</span>
        <span className="mt-[16px] flex items-center justify-between font-poppins text-[13px] text-[#999]">
          <time dateTime={post.date}>{formatDate(lang, post.date)}</time>
          <span className="flex items-center gap-[6px] font-semibold text-[#222529] transition-colors group-hover:text-[#cfa670]">
            {t.read} <ArrowRight className="size-[15px]" />
          </span>
        </span>
      </span>
    </Link>
  );
}

function CardGrid({ lang, posts, content, t }: { lang: Lang; posts: BlogPost[]; content: BlogContent; t: Dictionary["blog"] }) {
  return (
    <div className="grid grid-cols-1 gap-[26px] sm:grid-cols-2 lg:grid-cols-3">
      {posts.map((post, i) => (
        <Reveal key={post.id} delay={(i % 3) * 120}>
          <BlogCard lang={lang} post={post} content={content} t={t} />
        </Reveal>
      ))}
    </div>
  );
}

function SectionNav({ lang, content, t, current }: { lang: Lang; content: BlogContent; t: Dictionary["blog"]; current?: SectionId }) {
  const pill = "rounded-full border px-[18px] py-[8px] font-poppins text-[13px] leading-[20px] transition-colors";
  return (
    <nav aria-label={t.sectionsLabel} className="flex flex-wrap justify-center gap-[10px]">
      <Link
        href={blogPath.index(lang)}
        aria-current={!current ? "page" : undefined}
        className={cn(pill, !current ? "border-black bg-black text-white" : "border-[#ccc] text-[#222529] hover:border-[#cfa670] hover:text-[#cfa670]")}
      >
        {t.allArticles}
      </Link>
      {BLOG_SECTIONS.map((s) => (
        <Link
          key={s}
          href={blogPath.section(lang, s)}
          aria-current={current === s ? "page" : undefined}
          className={cn(pill, current === s ? "border-black bg-black text-white" : "border-[#ccc] text-[#222529] hover:border-[#cfa670] hover:text-[#cfa670]")}
        >
          {content.sections[s].name}
        </Link>
      ))}
    </nav>
  );
}

/** "Ready to light the grill?" call to action with Book Now and the menu. */
function BlogCta({ lang, t }: { lang: Lang; t: Dictionary["blog"] }) {
  return (
    <section className="gk-container pb-[70px] pt-[10px]">
      <div className="rounded-[14px] bg-[#0c0a1f] px-[30px] py-[44px] text-center text-white">
        <h2 className="font-cinzel text-[30px] font-semibold uppercase leading-[1.15] tracking-[-1px] max-md:text-[24px]">{t.ctaTitle}</h2>
        <p className="mx-auto mt-[12px] max-w-[560px] font-poppins text-[15px] leading-[24px] text-white/75">{t.ctaText}</p>
        <div className="mt-[24px] flex flex-wrap items-center justify-center gap-[14px]">
          <BookNowButton className="border-[#cfa670] bg-[#cfa670] px-[30px] py-[14px] text-[16px] hover:border-white hover:bg-white hover:text-black" />
          <Link
            href={localizedPath(lang, "/menu/")}
            className="rounded-[10px] border-[3px] border-white/70 px-[30px] py-[11px] font-poppins text-[16px] leading-[18px] text-white transition-colors hover:border-[#cfa670] hover:text-[#cfa670]"
          >
            {t.seeMenu}
          </Link>
        </div>
      </div>
    </section>
  );
}

/** End of every article: "Book Now" opens the reservation system (dish.co) in a modal, plus a link to the menu. */
function ArticleBookingCta({ lang, t }: { lang: Lang; t: Dictionary["blog"] }) {
  return (
    <aside className="mt-[36px] rounded-[14px] border border-[#cfa670]/40 bg-[#0c0a1f] px-[26px] py-[30px] text-center text-white">
      <h2 className="font-cinzel text-[24px] font-semibold uppercase leading-[1.2] tracking-[-0.5px] max-md:text-[20px]">{t.ctaTitle}</h2>
      <p className="mx-auto mt-[10px] max-w-[520px] font-poppins text-[14px] leading-[22px] text-white/75">{t.ctaText}</p>
      <div className="mt-[20px] flex flex-wrap items-center justify-center gap-[12px]">
        <BookNowButton className="border-[#cfa670] bg-[#cfa670] px-[32px] py-[15px] text-[17px] hover:border-white hover:bg-white hover:text-black" />
        <Link
          href={localizedPath(lang, "/menu/")}
          className="rounded-[10px] border-[3px] border-white/70 px-[26px] py-[12px] font-poppins text-[15px] leading-[18px] text-white transition-colors hover:border-[#cfa670] hover:text-[#cfa670]"
        >
          {t.seeMenu}
        </Link>
      </div>
    </aside>
  );
}

function JsonLd({ data }: { data: object }) {
  // JSON-LD must be raw JSON text; built from the site's own data, not user input.
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

/* ---------- /blog/ ---------- */

export function BlogIndexPage({ lang }: { lang: Lang }) {
  const t = getDictionary(lang).blog;
  const content = getBlogContent(lang);
  return (
    <>
      <PageBanner image={coverSrc(POSTS[0].id)} script={t.script} lines={[t.title]} overlay="bg-black/50" />
      <section className="gk-container pb-[20px] pt-[40px] text-center">
        <p className="mx-auto max-w-[640px] font-poppins text-[16px] leading-[26px] text-[#777]">{t.intro}</p>
        <div className="mt-[26px]">
          <SectionNav lang={lang} content={content} t={t} />
        </div>
      </section>
      {BLOG_SECTIONS.map((s) => (
        <section key={s} id={s} className="gk-container py-[40px]">
          <div className="mb-[28px] flex flex-wrap items-end justify-between gap-[12px]">
            <div>
              <Display className="text-[34px] leading-[38px] text-black max-md:text-[28px] max-md:leading-[32px]">
                <Link href={blogPath.section(lang, s)} className="transition-colors hover:text-[#cfa670]">
                  {content.sections[s].name}
                </Link>
              </Display>
              <p className="mt-[8px] max-w-[620px] font-poppins text-[14px] leading-[22px] text-[#777]">{content.sections[s].description}</p>
            </div>
          </div>
          <CardGrid lang={lang} posts={POSTS.filter((p) => p.section === s)} content={content} t={t} />
        </section>
      ))}
      <BlogCta lang={lang} t={t} />
    </>
  );
}

/* ---------- /blog/<section>/ ---------- */

export function BlogSectionPage({ lang, section }: { lang: Lang; section: SectionId }) {
  const dict = getDictionary(lang);
  const t = dict.blog;
  const content = getBlogContent(lang);
  const posts = POSTS.filter((p) => p.section === section);
  return (
    <>
      <PageBanner image={coverSrc(posts[0].id)} script={t.title} lines={[content.sections[section].name]} overlay="bg-black/50" />
      <section className="gk-container pb-[10px] pt-[34px] text-center">
        <div className="flex justify-center">
          <Crumbs
            items={[
              { label: dict.common.nav.home, href: localizedPath(lang, "/") },
              { label: t.title, href: blogPath.index(lang) },
              { label: content.sections[section].name },
            ]}
          />
        </div>
        <p className="mx-auto mt-[16px] max-w-[640px] font-poppins text-[16px] leading-[26px] text-[#777]">{content.sections[section].description}</p>
        <div className="mt-[24px]">
          <SectionNav lang={lang} content={content} t={t} current={section} />
        </div>
      </section>
      <section className="gk-container py-[40px]">
        <CardGrid lang={lang} posts={posts} content={content} t={t} />
      </section>
      <BlogCta lang={lang} t={t} />
    </>
  );
}

/* ---------- /blog/<section>/<article>/ ---------- */

export function BlogArticlePage({ lang, id }: { lang: Lang; id: PostId }) {
  const dict = getDictionary(lang);
  const t = dict.blog;
  const content = getBlogContent(lang);
  const post = POSTS.find((p) => p.id === id)!;
  const text = content.posts[id];
  const url = SITE_URL + blogPath.post(lang, id);
  const related = [...POSTS.filter((p) => p.section === post.section && p.id !== id), ...POSTS.filter((p) => p.section !== post.section)].slice(0, 3);
  const crumbs = [
    { label: dict.common.nav.home, href: localizedPath(lang, "/") },
    { label: t.title, href: blogPath.index(lang) },
    { label: content.sections[post.section].name, href: blogPath.section(lang, post.section) },
    { label: text.title },
  ];

  return (
    <article>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "BlogPosting",
              headline: text.title,
              description: text.excerpt,
              image: SITE_URL + coverSrc(id).replace(/^.*\/sites\//, "/sites/"),
              datePublished: post.date,
              dateModified: post.date,
              inLanguage: lang,
              mainEntityOfPage: url,
              author: { "@type": "Organization", name: dict.meta.siteName, url: SITE_URL + localizedPath(lang, "/") },
              publisher: { "@type": "Organization", name: dict.meta.siteName, logo: { "@type": "ImageObject", url: `${SITE_URL}/sites/genghiskhan/images/logo.png` } },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: crumbs.map((c, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: c.label,
                ...(c.href ? { item: SITE_URL + c.href } : { item: url }),
              })),
            },
          ],
        }}
      />

      <BgSection image={coverSrc(id)} overlay="bg-black/55" priority className="flex min-h-[46vh] items-end max-md:min-h-[52vh]">
        <div className="gk-container relative z-[2] w-full pb-[90px] pt-[60px] max-md:pb-[60px]">
          <Crumbs items={crumbs} light />
          <p className="mt-[18px] font-poppins text-[12px] font-semibold uppercase tracking-[2.5px] text-[#cfa670]">
            {content.sections[post.section].name}
          </p>
          <h1 className="mt-[8px] max-w-[880px] font-cinzel text-[46px] font-semibold leading-[1.12] tracking-[-1.5px] text-white max-md:text-[30px]">
            {text.title}
          </h1>
          <p className="mt-[14px] font-poppins text-[14px] text-white/80">
            {t.published} <time dateTime={post.date}>{formatDate(lang, post.date)}</time> · {readingMinutes(text.body)} {t.readingTime}
          </p>
        </div>
        <Tilt position="bottom" />
      </BgSection>

      <div className="gk-container py-[40px]">
        <div className="mx-auto max-w-[760px]">
          <p className="gk-lead">{text.excerpt}</p>
          <div className="gk-prose">
            <Markdown body={text.body} lang={lang} />
          </div>
          <ArticleBookingCta lang={lang} t={t} />
          <div className="mt-[40px] flex flex-wrap items-center justify-between gap-[20px] border-t border-[#eee] pt-[24px]">
            <ShareButtons url={url} title={text.title} labels={{ share: t.share, copyLink: t.copyLink, linkCopied: t.linkCopied }} />
            <Link href={blogPath.index(lang)} className="flex items-center gap-[8px] font-poppins text-[14px] text-[#222529] transition-colors hover:text-[#cfa670]">
              <ArrowLeft className="size-[16px]" /> {t.backToBlog}
            </Link>
          </div>
        </div>
      </div>

      <section className="gk-container pb-[40px] pt-[10px]">
        <Display className="mb-[26px] text-center text-[30px] leading-[34px] text-black max-md:text-[24px] max-md:leading-[28px]">{t.related}</Display>
        <CardGrid lang={lang} posts={related} content={content} t={t} />
      </section>
    </article>
  );
}

/* ---------- Home: latest articles ---------- */

export function LatestPosts({ lang }: { lang: Lang }) {
  const t = getDictionary(lang).blog;
  const content = getBlogContent(lang);
  return (
    <section className="gk-container py-[60px]">
      <Display className="text-center text-[35px] leading-[35px] text-black max-md:text-[30px] max-md:leading-[32px]">{t.latest}</Display>
      <div className="mt-[34px]">
        <CardGrid lang={lang} posts={POSTS.slice(0, 3)} content={content} t={t} />
      </div>
      <div className="mt-[30px] text-center">
        <Link
          href={blogPath.index(lang)}
          className="inline-flex items-center gap-[8px] rounded-[10px] border-[3px] border-black px-[28px] py-[12px] font-poppins text-[15px] text-black transition-colors hover:border-[#cfa670] hover:bg-[#cfa670] hover:text-white"
        >
          {t.viewAll} <ArrowRight className="size-[16px]" />
        </Link>
      </div>
    </section>
  );
}
