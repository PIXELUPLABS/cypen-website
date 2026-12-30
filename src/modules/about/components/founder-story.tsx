import type { ReactNode } from "react";
import styles from "./founder-story.module.css";

const tones = {
  lilac: "[--mark:var(--color-mark-lilac)]",
  orange: "[--mark:var(--color-mark-orange)]",
  green: "[--mark:var(--color-mark-green)]",
} as const;

type MarkProps = {
  tone: keyof typeof tones;
  className?: string;
  children: ReactNode;
};

/** Highlighted words. The colour fills in once `data-lit` is set. */
function Mark({ tone, className = "", children }: MarkProps) {
  return (
    <span data-mark className={`${styles.mark} ${tones[tone]} ${className}`}>
      {children}
    </span>
  );
}

const stats = [
  { value: "8 years", label: "In cyber security", className: "w-[113px]" },
  {
    value: "185+",
    label: "Penetration testers overseen",
    className: "w-[164px]",
  },
];

/** The last line is left out on desktop, where the card shows his name. */
export function FounderStory() {
  return (
    <>
      <h2 className="text-xl leading-8">
        Why I started{" "}
        <Mark
          tone="lilac"
          className="text-violet [--mark-bottom:3px] [--mark-top:5.6px] max-lg:[--mark-bottom:2.7px] max-lg:[--mark-top:6px]"
        >
          Cypen
        </Mark>
      </h2>
      <div className="mt-6 flex flex-col gap-5 text-sm leading-5 text-chip-inverse/72 lg:mt-[19px] lg:gap-6 lg:text-base lg:leading-[21px]">
        <p className="text-chip-inverse lg:max-w-[360px]">
          After 8 years working in cyber security, I kept seeing the same
          problem.
        </p>
        <p>
          Organisations had vulnerability scanners, regular penetration tests
          and dedicated security teams, yet still lacked a clear picture of
          where they were exposed.
        </p>
        <p>
          Entire systems went{" "}
          <Mark
            tone="orange"
            className="text-rust max-lg:[--mark-left:-1px] max-lg:[--mark-right:-6px]"
          >
            undiscovered.
          </Mark>{" "}
          Vulnerabilities went unverified. Security teams were overwhelmed by
          findings, with little clarity on what actually needed fixing.
        </p>
        <p>I saw firsthand what those gaps could mean.</p>
        <p className="border-l-4 border-orange-muted pl-3 leading-[18px] text-chip-inverse/70 lg:leading-[21px]">
          During ransomware incidents I supported, I saw organisations breached
          through websites they didn’t even know existed.
        </p>
        <p>
          And when a{" "}
          <Mark
            tone="green"
            className="max-lg:[--mark-bottom:1px] max-lg:[--mark-right:-1.2px] max-lg:[--mark-top:3px]"
          >
            critical vulnerability
          </Mark>{" "}
          made headlines, even well-resourced security teams struggled to answer
          their board’s most immediate question.
        </p>
        <p className="text-lilac">“Are we exposed?”</p>
        <dl className="flex gap-5">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className={`flex flex-col-reverse justify-end gap-1.5 ${stat.className}`}
            >
              <dt className="font-paper text-[10px] leading-3 tracking-[0.06em] text-chip-inverse/50 uppercase">
                {stat.label}
              </dt>
              <dd className="text-xl leading-[26px] tracking-[-0.02em] text-chip-inverse">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
        <p>
          Having overseen security{" "}
          <Mark
            tone="lilac"
            className="max-lg:[--mark-bottom:1px] max-lg:[--mark-left:-2px] max-lg:[--mark-top:3px]"
          >
            testing capabilities
          </Mark>{" "}
          across a team of more than 185 penetration testers, I understood the
          limitations of the tools and services our industry relied on.
        </p>
        <p>
          I believe the responsibility of a security product shouldn’t end when
          it finds a vulnerability.
        </p>
        <p className="text-chip-inverse">That’s why I started Cypen.</p>
        <p>
          To take the burden off security teams by{" "}
          <Mark
            tone="orange"
            className="max-lg:[--mark-left:0px] max-lg:[--mark-right:-2px]"
          >
            continuously discovering
          </Mark>{" "}
          what’s exposed, proving what’s vulnerable and helping them fix it
          through the tools and workflows they already use.
        </p>
        <p className="lg:hidden">Jacob Larsen — Founder &amp; CEO</p>
      </div>
    </>
  );
}
