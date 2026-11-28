import type { Lang } from "../../i18n/config";
import type { BlogContent } from "../posts";
import { de } from "./de";
import { en } from "./en";
import { es } from "./es";
import { fr } from "./fr";
import { it } from "./it";
import { nl } from "./nl";

const CONTENT: Record<Lang, BlogContent> = { en, es, de, fr, it, nl };

/** Blog texts of one language (server only: articles are not sent to the browser as data). */
export function getBlogContent(lang: Lang): BlogContent {
  return CONTENT[lang];
}

/** Estimated reading time in minutes (≈200 words per minute). */
export function readingMinutes(body: string): number {
  return Math.max(1, Math.round(body.split(/\s+/).filter(Boolean).length / 200));
}
