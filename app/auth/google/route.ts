import { NextResponse, type NextRequest } from "next/server";

/**
 * Where the apps start Google sign-in. iOS shows the address an app opens
 * ("Macrova" Wants to Use "macrova.in" to Sign In), so this forwards to
 * Supabase instead of the app opening Supabase's own address.
 *
 * Everything is fixed except the PKCE challenge, so the link can't be used to
 * send anyone elsewhere. The answer goes straight back to the app.
 */
const SUPABASE = "https://flyfcpboalyijemqsqpy.supabase.co";
const APP_CALLBACK = "macrova://auth-callback";

export const dynamic = "force-dynamic";

export function GET(req: NextRequest) {
  const challenge = req.nextUrl.searchParams.get("code_challenge") ?? "";
  if (!/^[A-Za-z0-9_-]{43,128}$/.test(challenge)) {
    return new NextResponse("Please start sign-in from the Macrova app.", { status: 400 });
  }
  const url = new URL("/auth/v1/authorize", SUPABASE);
  url.search = new URLSearchParams({
    provider: "google",
    redirect_to: APP_CALLBACK,
    code_challenge: challenge,
    code_challenge_method: "s256",
  }).toString();
  return NextResponse.redirect(url, { status: 302, headers: { "Cache-Control": "no-store" } });
}
