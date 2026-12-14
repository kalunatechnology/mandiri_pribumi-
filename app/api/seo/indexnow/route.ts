import { NextRequest, NextResponse } from "next/server";
import { getIndexNowKey, submitToIndexNow } from "@/lib/seo/indexnow";
import { SITE_URL, SITE_NAVIGATION_ITEMS } from "@/lib/seo";

export async function GET() {
  const key = getIndexNowKey();
  return NextResponse.json({
    service: "IndexNow",
    host: new URL(SITE_URL).host,
    keyLocation: `${SITE_URL}/${key}.txt`,
    defaultUrls: [SITE_URL, ...SITE_NAVIGATION_ITEMS.map((item) => `${SITE_URL}${item.href}`)],
  });
}

export async function POST(request: NextRequest) {
  const configuredSecret = process.env.INDEXNOW_SECRET?.trim();
  if (configuredSecret) {
    const authHeader = request.headers.get("authorization");
    if (authHeader !== `Bearer ${configuredSecret}`) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
  }

  let body: { urls?: unknown } = {};
  try {
    body = await request.json();
  } catch {
    body = {};
  }

  const inputUrls = Array.isArray(body.urls)
    ? body.urls.filter((u): u is string => typeof u === "string")
    : [SITE_URL, ...SITE_NAVIGATION_ITEMS.map((item) => `${SITE_URL}${item.href}`)];

  try {
    const result = await submitToIndexNow(inputUrls);
    return NextResponse.json(result, { status: result.ok ? 200 : 502 });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        message: error instanceof Error ? error.message : "IndexNow submission failed",
      },
      { status: 500 }
    );
  }
}
