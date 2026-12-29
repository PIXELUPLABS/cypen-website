import Image from "next/image";
import type { ReactNode } from "react";

type FeatureCardProps = {
  /** File name in `public/images/attack-surface`. */
  icon: string;
  /**
   * Paper texture, saved 15 times brighter so its fine grain survives
   * compression. `sizes` is how wide it is shown.
   */
  paper: { name: string; sizes: string };
  title: ReactNode;
  text: string;
  className?: string;
  textClassName?: string;
  children: ReactNode;
};

/** A dark paper card with an icon, a title and an illustration. */
export function FeatureCard({
  icon,
  paper,
  title,
  text,
  className = "",
  textClassName = "",
  children,
}: FeatureCardProps) {
  return (
    <li
      className={`relative isolate overflow-hidden border border-white/10 bg-[#101010] md:bg-black ${className}`}
    >
      <Image
        src={`/images/attack-surface/${paper.name}.webp`}
        alt=""
        fill
        sizes={`${paper.sizes}, (min-width: 768px) 96vw, 1px`}
        className="-z-10 object-cover opacity-[0.0667] max-md:hidden"
      />
      <div
        className={`relative z-1 px-6 pt-6 pb-4 md:px-[39px] md:pt-[31px] ${textClassName}`}
      >
        <Image
          src={`/images/attack-surface/${icon}.svg`}
          alt=""
          width={24}
          height={24}
          className="size-6"
        />
        <h2 className="mt-4 type-title text-xl leading-6 md:text-2xl md:leading-[27px]">
          {title}
        </h2>
        <p className="mt-2 text-sm leading-5 tracking-[-0.02em] text-white/60 md:mt-2.5 md:text-base md:leading-[21px]">
          {text}
        </p>
      </div>
      {children}
    </li>
  );
}
