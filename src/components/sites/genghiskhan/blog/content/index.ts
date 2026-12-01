import type { Lang } from "../../i18n/config";
import { SCHEDULED_POST_IDS, type BaseBlogContent, type BlogContent, type ScheduledLot } from "../posts";
import { de } from "./de";
import { en } from "./en";
import { es } from "./es";
import { fr } from "./fr";
import { it } from "./it";
import { nl } from "./nl";
import { scheduled as deScheduled } from "./scheduled/de";
import { scheduled as enScheduled } from "./scheduled/en";
import { scheduled as esScheduled } from "./scheduled/es";
import { scheduled as frScheduled } from "./scheduled/fr";
import { scheduled as itScheduled } from "./scheduled/it";
import { scheduled as nlScheduled } from "./scheduled/nl";

/** First twelve articles + the scheduled lots; the build fails if a language is missing an article. */
function merge(lang: Lang, base: BaseBlogContent, scheduled: ScheduledLot): BlogContent {
  const missing = SCHEDULED_POST_IDS.filter((id) => !scheduled[id]);
  if (missing.length) throw new Error(`Blog (${lang}): missing scheduled articles ${missing.join(", ")}`);
  return { sections: base.sections, posts: { ...base.posts, ...scheduled } as BlogContent["posts"] };
}

const CONTENT: Record<Lang, BlogContent> = {
  en: merge("en", en, enScheduled),
  es: merge("es", es, esScheduled),
  de: merge("de", de, deScheduled),
  fr: merge("fr", fr, frScheduled),
  it: merge("it", it, itScheduled),
  nl: merge("nl", nl, nlScheduled),
};

/** Blog texts of one language (server only: articles are not sent to the browser as data). */
export function getBlogContent(lang: Lang): BlogContent {
  return CONTENT[lang];
}

/** Estimated reading time in minutes (≈200 words per minute). */
export function readingMinutes(body: string): number {
  return Math.max(1, Math.round(body.split(/\s+/).filter(Boolean).length / 200));
}
