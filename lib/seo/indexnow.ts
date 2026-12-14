import { SITE_URL } from "@/lib/seo/brand";

const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";

export function getIndexNowKey(): string {
  return process.env.INDEXNOW_KEY?.trim() || "mandiripribumi-indexnow-key";
}

export function normalizeCanonicalUrls(pathsOrUrls: string[]): string[] {
  const origin = new URL(SITE_URL).origin;
  const normalized = new Set<string>();

  for (const entry of pathsOrUrls) {
    const trimmed = entry.trim();
    if (!trimmed) continue;

    if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
      try {
        const parsed = new URL(trimmed);
        normalized.add(`${origin}${parsed.pathname}${parsed.search}`);
      } catch {
        continue;
      }
    } else {
      const path = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
      normalized.add(`${origin}${path === "/" ? "" : path}`);
    }
  }

  return Array.from(normalized);
}

export interface IndexNowResult {
  ok: boolean;
  status: number;
  submittedUrls: string[];
  message: string;
}

export async function submitToIndexNow(
  pathsOrUrls: string[]
): Promise<IndexNowResult> {
  const urlList = normalizeCanonicalUrls(pathsOrUrls);
  if (urlList.length === 0) {
    return {
      ok: false,
      status: 400,
      submittedUrls: [],
      message: "No valid URLs provided for IndexNow submission.",
    };
  }

  const key = getIndexNowKey();
  const host = new URL(SITE_URL).host;

  const response = await fetch(INDEXNOW_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host,
      key,
      keyLocation: `${SITE_URL}/${key}.txt`,
      urlList,
    }),
  });

  return {
    ok: response.ok,
    status: response.status,
    submittedUrls: urlList,
    message: response.ok
      ? `Submitted ${urlList.length} URL(s) to IndexNow.`
      : `IndexNow responded with status ${response.status}.`,
  };
}
