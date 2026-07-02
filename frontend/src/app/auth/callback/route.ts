import { NextResponse } from "next/server";
import { createClient } from "@/shared/lib/supabase/server";
import { isEmailVerified } from "@/features/auth/lib/auth-utils";

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const redirectTo = searchParams.get("redirect") ?? "/";

  if (code) {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.exchangeCodeForSession(code);

    if (!error && data.user) {
      if (!isEmailVerified(data.user)) {
        const email = data.user.email ?? "";
        return NextResponse.redirect(
          `${origin}/verify-email?email=${encodeURIComponent(email)}`,
        );
      }

      const safeRedirect = redirectTo.startsWith("/") ? redirectTo : "/";
      return NextResponse.redirect(`${origin}${safeRedirect}`);
    }
  }

  return NextResponse.redirect(`${origin}/login?error=auth_callback_failed`);
}
