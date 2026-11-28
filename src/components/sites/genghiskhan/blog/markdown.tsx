import type { Lang } from "../i18n/config";
import { Rich } from "../i18n/rich";

type Block = { type: "h2"; text: string } | { type: "p"; text: string } | { type: "ul"; items: string[] };

/** Splits the light Markdown of an article body into headings, paragraphs and bullet lists. */
export function parseMarkdown(body: string): Block[] {
  return body
    .trim()
    .split(/\n\s*\n/)
    .map((chunk): Block => {
      const lines = chunk.trim().split("\n").map((l) => l.trim());
      if (lines[0].startsWith("## ")) return { type: "h2", text: lines[0].slice(3).trim() };
      if (lines.every((l) => l.startsWith("- "))) return { type: "ul", items: lines.map((l) => l.slice(2).trim()) };
      return { type: "p", text: lines.join(" ") };
    });
}

/** Renders an article body; links to site pages get the language prefix. */
export function Markdown({ body, lang }: { body: string; lang: Lang }) {
  return (
    <>
      {parseMarkdown(body).map((block, i) => {
        if (block.type === "h2") return <h2 key={i}>{block.text}</h2>;
        if (block.type === "ul")
          return (
            <ul key={i}>
              {block.items.map((item) => (
                <li key={item}>
                  <Rich text={item} lang={lang} />
                </li>
              ))}
            </ul>
          );
        return (
          <p key={i}>
            <Rich text={block.text} lang={lang} />
          </p>
        );
      })}
    </>
  );
}
