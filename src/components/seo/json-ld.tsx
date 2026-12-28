import type { Thing, WithContext } from "schema-dts";

type JsonLdProps = { data: WithContext<Thing> };

export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      // Escaping "<" stops content from closing the script tag early (XSS).
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
