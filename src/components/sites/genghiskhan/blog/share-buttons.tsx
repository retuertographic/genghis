"use client";

import { useState } from "react";
import { Link2 } from "lucide-react";
import { FacebookFIcon, TwitterIcon, WhatsappIcon } from "../brand-icons";

/** Share the article (WhatsApp, Facebook, X) or copy its link. */
export function ShareButtons({
  url,
  title,
  labels,
}: {
  url: string;
  title: string;
  labels: { share: string; copyLink: string; linkCopied: string };
}) {
  const [copied, setCopied] = useState(false);
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  const links = [
    { label: "WhatsApp", href: `https://wa.me/?text=${t}%20${u}`, Icon: WhatsappIcon },
    { label: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${u}`, Icon: FacebookFIcon },
    { label: "X", href: `https://twitter.com/intent/tweet?url=${u}&text=${t}`, Icon: TwitterIcon },
  ];
  const button =
    "flex size-[40px] items-center justify-center rounded-full border border-[#ddd] text-[18px] text-[#222529] transition-colors hover:border-[#cfa670] hover:bg-[#cfa670] hover:text-white";

  return (
    <div className="flex flex-wrap items-center gap-[10px]">
      <span className="mr-[4px] font-poppins text-[13px] font-semibold uppercase tracking-[1px] text-[#222529]">{labels.share}</span>
      {links.map(({ label, href, Icon }) => (
        <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${labels.share}: ${label}`} className={button}>
          <Icon />
        </a>
      ))}
      <button
        type="button"
        aria-label={labels.copyLink}
        className={button}
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(url);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 2500);
          } catch {
            window.prompt(labels.copyLink, url);
          }
        }}
      >
        <Link2 className="size-[18px]" />
      </button>
      <span role="status" className="font-poppins text-[13px] text-[#777]">
        {copied ? labels.linkCopied : ""}
      </span>
    </div>
  );
}
