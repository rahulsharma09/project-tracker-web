// middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const token = req.cookies.get("access_token")?.value;
  const { pathname } = req.nextUrl;

  console.log("token - ", token);
  const loginUrl = new URL("/login", req.url);

  // If no token and trying to access a protected page → redirect to login
  if (!token && !pathname.includes("/login")) {
    return NextResponse.redirect(loginUrl);
  }

  // If token exists and user tries to visit login → redirect to dashboard
  if (token && req.nextUrl.pathname.startsWith("/login")) {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  return NextResponse.next();
}

// Apply middleware only to these routes
export const config = {
  matcher: ["/((?!_next|api|static|favicon.ico|robots.txt).*)"],
}
