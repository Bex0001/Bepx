import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
export function middleware(req: NextRequest) {
  const protectedPaths = ["/dashboard","/deal/new","/messages","/verify"];
  const isProtected = protectedPaths.some((p)=> req.nextUrl.pathname.startsWith(p));
  const token = req.cookies.get("access_token")?.value; // optional: SSR cookie check if set
  if (isProtected && !token) {
    const loginUrl = new URL("/auth/login", req.url);
    loginUrl.searchParams.set("next", req.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }
  return NextResponse.next();
}
export const config = { matcher: ["/dashboard/:path*","/deal/new","/messages/:path*","/verify/:path*"] };
