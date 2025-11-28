import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const { email, password } = await request.json();

  // 本当はここで認証するけど、課題用なので何でもOKにする
  if (!email || !password) {
    return NextResponse.json(
      { error: "Missing email or password" },
      { status: 400 }
    );
  }

  const res = NextResponse.json({ success: true });

  // シンプルな認証用 Cookie をセット（24時間有効）
  res.cookies.set("auth", "true", {
    httpOnly: true,
    path: "/",
    maxAge: 60 * 60 * 24,
  });

  return res;
}
