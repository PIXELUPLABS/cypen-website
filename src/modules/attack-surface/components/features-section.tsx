import { featuresContent } from "../attack-surface.content";
import { AssetProfile } from "./asset-profile";
import { FeatureCard } from "./feature-card";

type IllustrationProps = {
  /** File name in `public/images/attack-surface`, without "-mobile". */
  name: string;
  alt: string;
  size: { width: number; height: number };
  mobileSize: { width: number; height: number };
  /** For the drawing that is on screen when the page opens. */
  priority?: boolean;
  className: string;
};

/** The phone design has its own drawing, with larger labels. */
function Illustration({
  name,
  alt,
  size,
  mobileSize,
  priority = false,
  className,
}: IllustrationProps) {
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
        className={`h-auto w-[calc(100%+1px)] max-w-none md:absolute md:-bottom-px md:-left-px ${className}`}
      />
    </picture>
  );
}

export function FeaturesSection() {
  const { find, view, profile } = featuresContent;

  return (
    <section
      aria-label="What it does"
      className="mx-auto w-full max-w-[1440px] px-6 pb-16 md:px-[29px] lg:pb-[120px]"
    >
      <ul className="grid gap-4 lg:grid-cols-[minmax(0,804fr)_minmax(0,562fr)]">
        <FeatureCard
          icon="icon-find"
          paper={{
            name: "grain-find",
            sizes: "(min-width: 1440px) 804px, (min-width: 1024px) 56vw",
          }}
          title={find.title}
          text={find.text}
          textClassName="md:max-w-[454px]"
          className="md:h-[600px] xl:h-[680px]"
        >
          <Illustration
            name="find-map"
            alt={find.imageAlt}
            size={{ width: 796, height: 594 }}
            mobileSize={{ width: 344, height: 290 }}
            priority
            className="md:w-[99.25%]"
          />
        </FeatureCard>
        <FeatureCard
          icon="icon-view"
          paper={{
            name: "grain-edge",
            sizes: "(min-width: 1440px) 562px, (min-width: 1024px) 39vw",
          }}
          title={
            <>
              {view.title[0]} <br className="md:hidden" />
              {view.title[1]}
            </>
          }
          text={view.text}
          textClassName="md:max-w-[479px]"
          className="md:h-[770px] lg:h-[600px] xl:h-[680px]"
        >
          <Illustration
            name="edge-map"
            alt={view.imageAlt}
            size={{ width: 562, height: 446 }}
            mobileSize={{ width: 344, height: 286 }}
            className="mt-1 md:mt-0 md:w-[calc(100%+2px)]"
          />
        </FeatureCard>
        <FeatureCard
          icon="icon-know"
          paper={{ name: "grain-profile", sizes: "(min-width: 1440px) 1382px" }}
          title={
            <span className="max-md:tracking-[-0.011em]">{profile.title}</span>
          }
          text={profile.text}
          textClassName="md:max-w-[485px] xl:absolute xl:top-[289.35px] xl:left-[0.5px] xl:pt-0"
          className="lg:col-span-2 xl:h-[480px]"
        >
          <AssetProfile className="mt-2 ml-6 md:mt-4 md:ml-[39px] xl:absolute xl:top-[60px] xl:right-[-27.4px] xl:left-[525px] xl:m-0 xl:h-[455px]" />
        </FeatureCard>
      </ul>
    </section>
  );
}
