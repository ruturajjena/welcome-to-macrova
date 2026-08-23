import Image from "next/image";
import theme from "@/config/theme";

/**
 * The Macrova lockup — the real app icon plus the "macro·va" wordmark.
 *
 * Uses /assets/logo-mark.png: the shipped icon cropped out of its 1024px
 * canvas with the baked-in black padding replaced by a transparent rounded
 * mask, so it sits cleanly on both light and dark backgrounds.
 */
export function Logo({
  className = "",
  size = 36,
  wordmark = true,
}: {
  className?: string;
  size?: number;
  wordmark?: boolean;
}) {
  const { lead, tail } = theme.brand.logo;

  return (
    <a
      href="#top"
      aria-label={`${theme.brand.name} home`}
      className={`inline-flex items-center gap-2.5 ${className}`}
    >
      <Image
        src="/assets/logo-mark.png"
        alt=""
        width={size}
        height={size}
        priority
        sizes={`${size}px`}
        className="shrink-0 rounded-[24%]"
        style={{ width: size, height: size }}
      />
      {wordmark ? (
        <span className="text-lg font-extrabold tracking-tight text-ink">
          {lead}
          <span className="text-gradient">{tail}</span>
        </span>
      ) : null}
    </a>
  );
}
