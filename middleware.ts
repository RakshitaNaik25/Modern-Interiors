import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const path = req.nextUrl.pathname;

  // ── Admin route protection ──────────────────────────────────
  const adminSession = req.cookies.get("admin_session");

  if (path.startsWith("/admin")) {
    // If logged in and trying to access login page, go to dashboard
    if (path === "/admin/login" && adminSession?.value === "true") {
      return NextResponse.redirect(new URL("/admin", req.url));
    }

    // If NOT logged in and trying to access protected admin routes, go to login
    if (!path.startsWith("/admin/login") && (!adminSession || adminSession.value !== "true")) {
      return NextResponse.redirect(new URL("/admin/login", req.url));
    }
  }

  // ── Account route protection (customer) ─────────────────────
  if (path.startsWith("/account")) {
    const adminSession = req.cookies.get("admin_session");
    // Allow if admin or has a user session cookie
    if (!adminSession) {
      return NextResponse.redirect(new URL("/login", req.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/account/:path*"],
};
