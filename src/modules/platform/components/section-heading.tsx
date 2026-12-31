import type { ReactNode } from "react";
import { Eyebrow } from "@/components/ui/eyebrow";

type SectionHeadingProps = {
  id: string;
  eyebrow: string;
  title: ReactNode;
  text?: string;
  /** Letter spacing and size details. Most of these titles use -2%. */
  titleClassName?: string;
  tone?: "dark" | "light";
  /** Sets the space above the text and how wide it runs. */
  textClassName?: string;
};

/** The label, title and intro centred at the top of a section. */
export function SectionHeading({
  id,
  eyebrow,
  title,
  text,
  tone = "dark",
  titleClassName = "tracking-[-0.02em]",
  textClassName = "",
}: SectionHeadingProps) {
  return (
    <div className="flex flex-col items-center text-center">
      <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
      <h2
        id={id}
        className={`relative mt-6 type-heading text-balance max-md:text-2xl max-md:leading-[1.1] ${titleClassName} ${tone === "light" ? "text-hero" : ""}`}
      >
        {title}
      </h2>
      {text && (
        <p
          className={`mt-3 leading-[21px] tracking-[-0.02em] text-white/60 ${textClassName}`}
        >
          {text}
        </p>
      )}
    </div>
  );
}
