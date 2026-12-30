import { preload as preloadImage } from "react-dom";

type ArtworkProps = {
  /** Path in `public`, without the width and extension: "/images/home/hero-art". */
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
  className?: string;
};

/**
 * An image exported from Figma at 3x, served as it is. `next/image` would
 * compress it a second time, which blurs the dithered artwork and wipes out the
 * grain of the paper. Hidden ones are never downloaded, as all of them are lazy.
 */
export function Artwork({
  src,
  widths,
  width,
  height,
  sizes = `${width}px`,
  alt = "",
  preload,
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

  return (
    // eslint-disable-next-line @next/next/no-img-element -- see above
    <img
      alt={alt}
      width={width}
      height={height}
      loading="lazy"
      decoding="async"
      fetchPriority={preload ? "high" : undefined}
      sizes={srcSet && sizes}
      srcSet={srcSet}
      src={fallback}
      className={className}
    />
  );
}
