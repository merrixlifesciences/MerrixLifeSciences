import React from "react";
import Link from "next/link";

/** [words](address) or a plain email address. */
const TOKEN = /\[([^\]\n]+)\]\(([^)\s]+)\)|([^\s@()<>,;]+@[^\s@()<>,;]+\.[A-Za-z]{2,})/g;
/** Only these can become links, so typed text can never run a script. */
const SAFE_HREF = /^(\/(?!\/)|#|https?:\/\/|mailto:|tel:)/i;
const LINK = "text-[#b04508] underline";

/** Admin text with its links and email addresses made clickable. */
export function RichText({ text }: { text: string }) {
  const out: React.ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(TOKEN)) {
    const [whole, words, href, email] = match;
    out.push(text.slice(last, match.index));
    if (email) {
      out.push(
        <a key={match.index} href={`mailto:${email}`} className={LINK}>
          {email}
        </a>
      );
    } else if (SAFE_HREF.test(href)) {
      out.push(
        <Link key={match.index} href={href} className={LINK}>
          {words}
        </Link>
      );
    } else {
      out.push(words);
    }
    last = match.index + whole.length;
  }
  out.push(text.slice(last));
  return <>{out}</>;
}
