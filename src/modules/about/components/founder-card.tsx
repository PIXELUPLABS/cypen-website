"use client";

import Image from "next/image";
import { useRef } from "react";
import { Artwork } from "@/components/ui/artwork";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { useHalftoneGlow } from "../hooks/use-halftone-glow";
import { useStoryScroll } from "../hooks/use-story-scroll";
import styles from "./founder-card.module.css";
import { FounderStory } from "./founder-story";

/**
 * The founder's story. On desktop the card stays in place while the text moves
 * inside it, see `founder-card.module.css`. Phones, and visitors who prefer
 * reduced motion, get the whole text at once.
 */
export function FounderCard({
  containerClassName,
}: {
  containerClassName: string;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const windowRef = useRef<HTMLDivElement>(null);
  const storyRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLCanvasElement>(null);
  useHalftoneGlow(glowRef);
  useStoryScroll(trackRef, windowRef, storyRef);

  return (
    <div
      ref={trackRef}
      className={`relative mt-6 lg:mt-[68.5px] ${styles.track}`}
    >
      <div className={styles.pinned}>
        {/* Art behind both cards, placed from the top of this one. */}
        <div className="absolute top-[29px] left-1/2 -z-10 w-[1152px] -translate-x-[526.5px] md:w-full md:min-w-[1152px] md:-translate-x-1/2 lg:-top-[244px] lg:min-w-[1440px]">
          {/* Only the part a phone can show. */}
          <Artwork
            src="/images/about/story-pattern-mobile"
            widths={[1536, 2304]}
            width={768}
            height={822}
            className="ml-[142.5px] w-[768px] max-w-none md:hidden"
          />
          <Artwork
            src="/images/about/story-pattern"
            widths={[1440, 2160, 2880, 4320]}
            width={1440}
            height={1028}
            sizes="(min-width: 1440px) 100vw, (min-width: 1024px) 1440px, 1152px"
            className="w-full max-md:hidden"
          />
          <Image
            src="/images/about/story-fringe.webp"
            alt=""
            width={4320}
            height={152}
            sizes="(min-width: 1440px) 100vw, (min-width: 1024px) 1440px, 1px"
            className="absolute -top-[38px] w-full max-lg:hidden"
          />
        </div>

        <Container className={containerClassName}>
          <div
            className={`relative overflow-clip bg-paper-card text-chip-inverse ${styles.card}`}
          >
            {/* Not resized or compressed, which would blur the dots. */}
            <Image
              src="/images/about/founder.webp"
              alt="Jacob Larsen, founder of Cypen"
              width={2434}
              height={1464}
              unoptimized
              className={`absolute left-0 h-[732px] w-full object-cover object-[60.5%_0] max-lg:hidden ${styles.portrait}`}
            />
            {/* `lighten` leaves the paper alone, so only he lights up. */}
            <canvas
              ref={glowRef}
              aria-hidden="true"
              className={`pointer-events-none absolute left-0 h-[732px] w-full text-lilac mix-blend-lighten max-lg:hidden ${styles.portrait}`}
            />

            <Eyebrow
              tone="light"
              className="absolute! top-[25.3px] left-6 max-lg:w-[163px] max-lg:[--brace-end:3.1px] lg:top-[33px] lg:left-8 max-lg:[&_svg:first-child]:-top-px"
            >
              Founder’s story
            </Eyebrow>
            <div ref={windowRef} className={styles.window}>
              <div
                ref={storyRef}
                className="relative isolate px-6 pt-[97px] pb-4 lg:w-[508px] lg:px-8 lg:pt-[45px] lg:pb-0"
              >
                <FounderStory />
              </div>
            </div>
            <div aria-hidden="true" className={styles.blur}>
              <span />
              <span />
              <span />
            </div>

            <p
              className={`relative text-[49.5px] leading-[64px] tracking-[-0.04em] max-lg:hidden ${styles.name}`}
            >
              Jacob Larsen
            </p>
            {/* One dot is one pixel of the screen, so it is cut, not scaled. */}
            <picture className="flex justify-end lg:hidden">
              <source
                srcSet="/images/about/founder-mobile-2x.webp 2x, /images/about/founder-mobile-3x.webp 3x"
                width={345}
                height={320}
              />
              <Image
                src="/images/about/founder-mobile-2x.webp"
                alt="Jacob Larsen, founder of Cypen"
                width={345}
                height={320}
                unoptimized
                className="min-[345px]:max-w-none"
              />
            </picture>
          </div>
        </Container>
      </div>
    </div>
  );
}
