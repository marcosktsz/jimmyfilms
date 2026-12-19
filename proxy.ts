import { NextRequest, NextResponse } from "next/server";

export function proxy(request: NextRequest) {
  const langs = (request.headers.get("accept-language") ?? "")
    .split(",")
    .map((l) => l.trim().slice(0, 2).toLowerCase());
  const lang = langs.find((l) => l === "it" || l === "en") ?? "en";
  return NextResponse.rewrite(new URL(`/${lang}${request.nextUrl.pathname === "/" ? "" : request.nextUrl.pathname}`, request.url));
}

export const config = { matcher: ["/", "/films/:slug"] };
