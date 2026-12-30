import Image from "next/image";
import { type CSSProperties, useRef, useState } from "react";
import type { SolutionIllustrationName } from "../home.types";
import { useInView } from "../hooks/use-in-view";
import { solutionDetails } from "./solution-details";
import { SolutionGrid } from "./solution-grid";
import { textures } from "./solution-illustration.data";
import styles from "./solution-motion.module.css";

type SolutionIllustrationProps = {
  names: readonly SolutionIllustrationName[];
  /** The one in `names` that is shown. */
  active?: number;
  /** Starts the story of the active one from the beginning. */
  isPlaying?: boolean;
  className?: string;
};

/** A soft light around the element that stands out, if there is one. */
const glows: Partial<
  Record<SolutionIllustrationName, { className: string; at: number }>
> = {
  depth: {
    className: "top-[181px] left-[165.75px] size-[69px]",
    at: 1450,
  },
  remediate: {
    className: "top-[58px] left-[174.5px] h-[50px] w-[98px]",
    at: 450,
  },
};

/**
 * The new layer fades in over the old one, which only leaves once it is
 * covered. The cells they share do not flicker that way.
 */
function getLayer(isActive: boolean) {
  return `transition-[opacity,visibility] ease-out ${
    isActive
      ? "z-1 duration-500"
      : "invisible opacity-0 delay-400 duration-200 motion-reduce:delay-0"
  }`;
}

/** The empty browser window. */
function BrowserWindow() {
  return (
    <svg
      viewBox="0 0 252.5 268"
      fill="none"
      className="absolute inset-0 size-full text-line"
    >
      <path d="M0 0h252.5v268H0z" fill="#fff" />
      <path
        d="M0 15.125h252.5v1.074H0z"
        fill="currentColor"
        fillOpacity="0.2"
      />
      <g stroke="currentColor" strokeOpacity="0.2" strokeWidth="1.112">
        <circle cx="9.43" cy="8.313" r="4.366" />
        <path d="M.556.556h251.388v266.888H.556z" />
      </g>
      {[25.168, 40.906].map((cx) => (
        <g key={cx} fill="currentColor" fillOpacity="0.2">
          <circle cx={cx} cy="8.313" r="4.922" />
          <path
            d={`M${cx - 4.922} 8.313a4.922 4.922 0 1 0 9.844 0a4.922 4.922 0 1 0 -9.844 0zM${cx - 3.81} 8.313a3.81 3.81 0 1 0 7.62 0a3.81 3.81 0 1 0 -7.62 0z`}
            fillRule="evenodd"
          />
        </g>
      ))}
    </svg>
  );
}

type SolutionSceneProps = {
  name: SolutionIllustrationName;
  isActive: boolean;
  isInView: boolean;
};

/** What is in the window. It stands still while it is not looked at. */
function SolutionScene({ name, isActive, isInView }: SolutionSceneProps) {
  const [wasActive, setWasActive] = useState(isActive);
  const [plays, setPlays] = useState(0);
  if (wasActive !== isActive) {
    setWasActive(isActive);
    if (isActive) setPlays(plays + 1);
  }
  const Details = solutionDetails[name];
  const glow = glows[name];

  return (
    <div
      // A new element plays from the start.
      key={plays}
      data-playing={(isActive && isInView) || undefined}
      className={`absolute inset-0 ${styles.stage}`}
    >
      <svg
        viewBox="0 0 252.5 268"
        fill="none"
        className="absolute inset-0 size-full overflow-visible"
      >
        <path d="M2 17h248.5v249H2z" fill="#fff" />
        <SolutionGrid name={name} />
        <Details />
      </svg>
      {glow && (
        <div
          style={{ "--at": glow.at } as CSSProperties}
          className={`absolute shadow-[0_0_12.5px_#ed790e3b,inset_0_0_12.5px_#ed790e1c] ${styles.glow} ${glow.className}`}
        />
      )}
    </div>
  );
}

/** A browser window full of assets, over a dithered picture. */
export function SolutionIllustration({
  names,
  active = 0,
  isPlaying = true,
  className = "",
}: SolutionIllustrationProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`relative isolate h-[297.5px] w-[293.2px] ${className}`}
    >
      <div className="absolute top-[43.2px] left-0 h-[254.2px] w-full opacity-90">
        {names.map((name, index) => (
          <Image
            key={name}
            src={textures[name]}
            alt=""
            width={880}
            height={763}
            sizes="293px"
            quality={90}
            className={`absolute inset-0 size-full ${getLayer(index === active)}`}
          />
        ))}
      </div>
      <div className="absolute top-0 left-[20.5px] h-[268px] w-[252.5px]">
        <BrowserWindow />
        {names.map((name, index) => (
          <div
            key={name}
            className={`absolute inset-0 ${getLayer(index === active)}`}
          >
            <SolutionScene
              name={name}
              isActive={index === active && isPlaying}
              isInView={isInView}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
