import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import {
  AUTH_PATHS,
  isEmailVerified,
  isProtectedPath,
} from "@/features/auth/lib/auth-utils";

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request });

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    return supabaseResponse;
  }

  const supabase = createServerClient(url, anonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => {
          request.cookies.set(name, value);
        });
        supabaseResponse = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => {
          supabaseResponse.cookies.set(name, value, options);
        });
      },
    },
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { pathname } = request.nextUrl;
  const verified = isEmailVerified(user);

  if (user && verified && AUTH_PATHS.has(pathname)) {
    const target = request.nextUrl.searchParams.get("redirect") ?? "/";
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = target.startsWith("/") ? target : "/";
    redirectUrl.search = "";
    return NextResponse.redirect(redirectUrl);
  }

  if (!user && isProtectedPath(pathname)) {
    const redirectTarget = `${pathname}${request.nextUrl.search}`;
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = "/login";
    redirectUrl.search = "";
    redirectUrl.searchParams.set("redirect", redirectTarget);
    return NextResponse.redirect(redirectUrl);
  }

  if (user && !verified && isProtectedPath(pathname)) {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = "/verify-email";
    redirectUrl.search = "";
    if (user.email) {
      redirectUrl.searchParams.set("email", user.email);
    }
    return NextResponse.redirect(redirectUrl);
  }

  if (user && !verified && pathname === "/") {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = "/verify-email";
    redirectUrl.search = "";
    if (user.email) {
      redirectUrl.searchParams.set("email", user.email);
    }
    return NextResponse.redirect(redirectUrl);
  }

  return supabaseResponse;
}
