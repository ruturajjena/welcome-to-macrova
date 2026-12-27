import type { Metadata } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import theme from "@/config/theme";
import { Stores } from "@/components/Stores";
import { IpadRedirect } from "./IpadRedirect";

/**
 * /downloads — sends visitors straight to the right store.
 *
 * The detection runs on the SERVER from the User-Agent header, so mobile users
 * are redirected before any HTML is parsed and it still works with JavaScript
 * disabled (the previous version was client-side only).
 *
 * Desktop and unknown clients get a chooser instead of a guess.
 */
export const metadata: Metadata = {
  title: "Download Macrova",
  description: "Get Macrova, the AI calorie and macro tracker, on the App Store or Google Play.",
  alternates: { canonical: "/downloads/" },
};

// UA sniffing must run per-request.
export const dynamic = "force-dynamic";

type Platform = "ios" | "android" | "other";

function detectPlatform(ua: string): Platform {
  // Windows Phone's UA also contains "Android", so rule it out first.
  if (/windows phone/i.test(ua)) return "other";
  if (/android/i.test(ua)) return "android";
  if (/iPad|iPhone|iPod/i.test(ua)) return "ios";
  return "other";
}

export default function DownloadsPage() {
  const ua = headers().get("user-agent") ?? "";
  const platform = detectPlatform(ua);

  if (platform === "ios") redirect(theme.brand.stores.apple);
  if (platform === "android") redirect(theme.brand.stores.google);

  return (
    <main className="grid min-h-dvh place-items-center px-6 py-16">
      {/* iPadOS 13+ reports a desktop Safari UA, so it can only be told apart
          on the client via touch points. */}
      <IpadRedirect iosUrl={theme.brand.stores.apple} />

      <div className="w-full max-w-xl text-center">
        <Image src="/assets/v3/logo.png" alt="" width={72} height={72} priority className="mx-auto rounded-full" />

        <h1 className="title mt-7">Download Macrova</h1>
        <p className="mt-4 text-[color:var(--muted)]">{theme.brand.tagline}. Choose your phone.</p>

        <div className="mt-8 flex justify-center">
          <Stores className="justify-center" />
        </div>

        <p className="mt-10 text-[13px]">
          <Link href="/" className="font-semibold underline underline-offset-4">
            Back to macrova.in
          </Link>
        </p>
      </div>
    </main>
  );
}
