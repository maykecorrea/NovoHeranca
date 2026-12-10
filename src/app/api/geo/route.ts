import { NextRequest, NextResponse } from "next/server";
import {
  detectLocaleFromHeaders,
  LOCALE_COOKIE_NAME,
} from "@/lib/i18n/geo-locale";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const ignoreCookie = request.nextUrl.searchParams.get("auto") === "1";
  const queryLang = request.nextUrl.searchParams.get("lang");
  const cookieLang = ignoreCookie
    ? null
    : request.cookies.get(LOCALE_COOKIE_NAME)?.value ?? null;

  const detected = await detectLocaleFromHeaders(request.headers, {
    queryLang,
    cookieLang,
  });

  return NextResponse.json(detected, {
    headers: {
      "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
    },
  });
}
