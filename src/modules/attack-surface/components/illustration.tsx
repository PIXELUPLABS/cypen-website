"use client";

import { type CSSProperties, type ReactNode, useRef } from "react";
import { useInView } from "@/lib/use-in-view";
import styles from "./illustration.module.css";

type Size = { width: number; height: number };

type LayerProps = {
  /** File name in `public/images/attack-surface`, without "-mobile". */
  name: string;
  alt?: string;
  size: Size;
  mobileSize: Size;
  /** For a drawing that is on screen when the page opens. */
  priority?: boolean;
  className?: string;
  style?: CSSProperties;
};

/** The phone design has its own drawing, with larger labels. */
export function Layer({
  name,
  alt = "",
  size,
  mobileSize,
  priority = false,
  className = "",
  style,
}: LayerProps) {
  return (
    <picture>
      <source
        media="(min-width: 768px)"
        srcSet={`/images/attack-surface/${name}.svg`}
        {...size}
      />
      <img
        src={`/images/attack-surface/${name}-mobile.svg`}
        alt={alt}
        {...mobileSize}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding="async"
        className={className}
        style={style}
      />
    </picture>
  );
}

type IllustrationProps = {
  /** The still part of the drawing. */
  base: Omit<LayerProps, "className" | "style">;
  className: string;
  /** What moves, on top of it. */
  children: ReactNode;
};

/** A drawing that comes together when it is scrolled to. */
export function Illustration({ base, className, children }: IllustrationProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref);

  return (
    <div
      ref={ref}
      data-playing={isInView || undefined}
      className={`relative w-[calc(100%+1px)] md:absolute md:-bottom-px md:-left-px ${styles.stage} ${className}`}
    >
      <Layer {...base} className="block h-auto w-full max-w-none" />
      {children}
    </div>
  );
}
