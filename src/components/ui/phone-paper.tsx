import Image from "next/image";

/**
 * The paper texture on the first card of a page, on phones. The white behind
 * it is part of the blend. The card has to be `relative isolate`.
 */
export function PhonePaper() {
  return (
    <div className="absolute top-0 left-0 -z-10 w-[768px] bg-white mix-blend-color-burn md:hidden">
      <Image
        src="/images/home/paper-texture-mobile.webp"
        alt=""
        width={1920}
        height={1158}
        sizes="(min-width: 768px) 1px, 768px"
        loading="eager"
        className="w-full opacity-10"
      />
    </div>
  );
}
