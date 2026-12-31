import type { Route } from "next";
import Link from "next/link";

const TOKENS = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/;

const linkStyle =
  "text-lilac-bright underline decoration-lilac-bright/40 underline-offset-4 transition-colors hover:decoration-lilac-bright";

function TextAnchor({ label, href }: { label: string; href: string }) {
  if (href.startsWith("/")) {
    return (
      <Link href={href as Route} prefetch={false} className={linkStyle}>
        {label}
      </Link>
    );
  }
  const isWebsite = href.startsWith("http");
  return (
    <a
      href={href}
      className={linkStyle}
      {...(isWebsite && { target: "_blank", rel: "noopener" })}
    >
      {label}
    </a>
  );
}

/** Shows `**bold**` and `[label](address)` inside a line of text. */
export function RichText({ children }: { children: string }) {
  return children.split(TOKENS).map((part, index) => {
    if (part.startsWith("**")) {
      return (
        <strong key={index} className="font-medium text-white/85">
          {part.slice(2, -2)}
        </strong>
      );
    }
    const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    return link ? (
      <TextAnchor key={index} label={link[1]} href={link[2]} />
    ) : (
      part
    );
  });
}
