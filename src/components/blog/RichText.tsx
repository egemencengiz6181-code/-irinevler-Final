import Link from 'next/link';
import { Fragment } from 'react';

// **kalın** ve [metin](/yol) sözdizimini React düğümlerine çevirir.
export function RichText({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|\[(.+?)\]\((.+?)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(<Fragment key={i++}>{text.slice(last, m.index)}</Fragment>);
    if (m[1]) {
      parts.push(
        <strong key={i++} className="font-semibold text-slate-900 dark:text-white">
          {m[1]}
        </strong>
      );
    } else {
      const href = m[3];
      const external = href.startsWith('http');
      parts.push(
        external ? (
          <a key={i++} href={href} target="_blank" rel="noopener noreferrer" className="text-[#E21F26] underline underline-offset-4 hover:text-[#BE1821]">
            {m[2]}
          </a>
        ) : (
          <Link key={i++} href={href} className="text-[#E21F26] underline underline-offset-4 hover:text-[#BE1821]">
            {m[2]}
          </Link>
        )
      );
    }
    last = re.lastIndex;
  }
  if (last < text.length) parts.push(<Fragment key={i++}>{text.slice(last)}</Fragment>);
  return <>{parts}</>;
}
