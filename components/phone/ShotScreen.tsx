import Image from "next/image";

/**
 * A real device screenshot rendered inside PhoneFrame's 300×650 screen area.
 *
 * The captures are 1080×2340 / 1206×2622, both ≈0.4615 aspect — identical to the
 * frame's screen — so `object-cover` fits them with no visible cropping.
 */
export function ShotScreen({
  src,
  alt,
  priority = false,
  eager = false,
}: {
  src: string;
  alt: string;
  priority?: boolean;
  /**
   * Load immediately without a preload hint. Used by the auto-scrolling reel:
   * lazy images there pop in as blank frames while the marquee is moving.
   */
  eager?: boolean;
}) {
  return (
    <div className="absolute inset-0">
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        loading={eager && !priority ? "eager" : undefined}
        sizes="(max-width: 768px) 60vw, 300px"
        className="object-cover"
      />
    </div>
  );
}
