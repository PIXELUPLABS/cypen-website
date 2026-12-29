import { getImageProps } from "next/image";

type ArtFile = {
  /** Pixels of the file, not of the page. */
  width: number;
  height: number;
};

type ArtProps = {
  /** The file in `public/images/platform`. The phone one ends in "-mobile". */
  name: string;
  alt: string;
  desktop: ArtFile & { sizes: string };
  mobile: ArtFile;
  className?: string;
  /** For the main image of the page, which should load first. */
  isUrgent?: boolean;
  /** Sends the file as it is, so flat colours match the card behind them. */
  isLossless?: boolean;
};

/**
 * An illustration drawn separately for phones and for wider screens. The
 * browser downloads only the one it shows.
 */
export function Art({
  name,
  alt,
  desktop,
  mobile,
  className = "",
  isUrgent = false,
  isLossless = false,
}: ArtProps) {
  const shared = { alt, unoptimized: isLossless };
  const { props: wide } = getImageProps({
    ...shared,
    ...desktop,
    src: `/images/platform/${name}.webp`,
  });
  const { props: phone } = getImageProps({
    ...shared,
    ...mobile,
    src: `/images/platform/${name}-mobile.webp`,
    sizes: "100vw",
    loading: isUrgent ? "eager" : "lazy",
    fetchPriority: isUrgent ? "high" : undefined,
  });

  return (
    <picture className="block w-full">
      <source
        media="(min-width: 768px)"
        srcSet={wide.srcSet ?? wide.src}
        sizes={wide.srcSet ? wide.sizes : undefined}
        width={desktop.width}
        height={desktop.height}
      />
      {/* eslint-disable-next-line jsx-a11y/alt-text -- `alt` is in the props */}
      <img {...phone} className={`h-auto w-full ${className}`} />
    </picture>
  );
}
