import { preload as preloadImage } from "react-dom";

/** An empty picture, for the screens a preloaded image is hidden on. */
const EMPTY =
  "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";

type ArtworkProps = {
  /** Path in `public`, without the width and extension: "/images/home/hero-pattern". */
  src: string;
  /** The widths it was exported in, smallest first. `[1440, 2880]` are "-1440.webp" and "-2880.webp". */
  widths: readonly number[];
  /** Its size in the design, in pixels. Not needed when it fills its parent. */
  width?: number;
  height?: number;
  /** How wide it is on screen. Leave out when that is always `width`. */
  sizes?: string;
  alt?: string;
  /** The screens it is the first thing to see on, as a media query. */
  preload?: string;
  /** For one that is clipped until a hover, as a lazy one would come too late. */
  eager?: boolean;
  className?: string;
};

/**
 * An image exported from Figma at 3x, served as it is. `next/image` would
 * compress it a second time, which blurs the dithered artwork and wipes out the
 * grain of the paper. Hidden ones are never downloaded, unless they are `eager`.
 */
export function Artwork({
  src,
  widths,
  width,
  height,
  sizes = `${width}px`,
  alt = "",
  preload,
  eager = false,
  className = "",
}: ArtworkProps) {
  const files = widths.map((size) => `${src}-${size}.webp`);
  const fallback = files[files.length - 1];
  const srcSet =
    files.length > 1
      ? files.map((file, index) => `${file} ${widths[index]}w`).join(", ")
      : undefined;

  if (preload) {
    preloadImage(fallback, {
      as: "image",
      imageSrcSet: srcSet,
      imageSizes: srcSet && sizes,
      media: preload,
      fetchPriority: "high",
    });
  }

  const image = (
    // eslint-disable-next-line @next/next/no-img-element -- see above
    <img
      alt={alt}
      width={width}
      height={height}
      loading={eager || preload ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={preload ? "high" : eager ? "low" : undefined}
      sizes={preload ? undefined : srcSet && sizes}
      srcSet={preload ? undefined : srcSet}
      src={preload ? EMPTY : fallback}
      className={className}
    />
  );

  if (!preload) return image;

  // Safari downloads a preloaded image again when it is lazy, so this one is
  // not. The `media` keeps it from loading on the screens it is hidden on.
  return (
    <picture className="contents">
      <source
        media={preload}
        srcSet={srcSet ?? fallback}
        sizes={srcSet && sizes}
      />
      {image}
    </picture>
  );
}
