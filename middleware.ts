import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isProtected = pathname.startsWith("/dashboard");
  const isLogin = pathname.startsWith("/login");
  const isAuthed = request.cookies.get("auth")?.value === "true";

  // ログインしていないのに /dashboard に来たら /login へ
  if (isProtected && !isAuthed) {
    const loginUrl = new URL("/login", request.url);
    return NextResponse.redirect(loginUrl);
  }

  // すでにログイン済みで /login に来たら /dashboard へ
  if (isLogin && isAuthed) {
    const dashboardUrl = new URL("/dashboard", request.url);
    return NextResponse.redirect(dashboardUrl);
  }

  // それ以外は普通に通す
  return NextResponse.next();
}

// どのパスでミドルウェアを有効にするか
export const config = {
  matcher: ["/dashboard/:path*", "/login"],
};
