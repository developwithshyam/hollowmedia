import { getImageProps } from "next/image";

const ALT =
  "Abstract chrome and glass sculpture of intertwined organic tubes floating in a dark violet void";
const SIZES = "100vw";

/**
 * Art-directed hero artwork: a 16:9 render on desktop and a 9:16 render on
 * mobile, with explicit preload hints per media query. Rendered on the server
 * with next/image so the optimiser serves AVIF/WebP.
 */
export default function HeroArt() {
  const common = { alt: ALT, sizes: SIZES, quality: 85 };

  const {
    props: { srcSet: desktopSrcSet },
  } = getImageProps({
    ...common,
    src: "/assets/hero-master-object.webp",
    width: 2560,
    height: 1440,
  });

  const {
    props: { srcSet: mobileSrcSet, src: mobileSrc, ...mobileRest },
  } = getImageProps({
    ...common,
    src: "/assets/hero-master-object-mobile.webp",
    width: 1080,
    height: 1920,
  });

  return (
    <>
      <link
        rel="preload"
        as="image"
        media="(min-width: 768px)"
        imageSrcSet={desktopSrcSet}
        imageSizes={SIZES}
        fetchPriority="high"
      />
      <link
        rel="preload"
        as="image"
        media="(max-width: 767px)"
        imageSrcSet={mobileSrcSet}
        imageSizes={SIZES}
        fetchPriority="high"
      />
      <div className="hero-float absolute inset-0">
        <picture>
          <source media="(min-width: 768px)" srcSet={desktopSrcSet} sizes={SIZES} />
          <img
            {...mobileRest}
            src={mobileSrc}
            srcSet={mobileSrcSet}
            sizes={SIZES}
            alt={ALT}
            fetchPriority="high"
            loading="eager"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover object-[50%_22%] md:object-[38%_50%]"
          />
        </picture>
      </div>
    </>
  );
}
