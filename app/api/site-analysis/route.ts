import { NextResponse } from "next/server";

type DataForSeoSummaryResult = {
  backlinks?: number;
  referring_domains?: number;
  referring_main_domains?: number;
  rank?: number;
  backlinks_spam_score?: number;
};

const REQUEST_TIMEOUT_MS = 15000;

function normalizeDomain(raw: string) {
  const trimmed = raw.trim();
  if (!trimmed) return null;

  try {
    const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    const url = new URL(withProtocol);
    const host = url.hostname.toLowerCase().replace(/^www\./, "");
    return host || null;
  } catch {
    return null;
  }
}

async function fetchWithTimeout(url: string, init?: RequestInit) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    const response = await fetch(url, {
      ...init,
      signal: controller.signal,
      cache: "no-store",
    });
    return response;
  } finally {
    clearTimeout(timeout);
  }
}

async function getPageSpeedScores(domain: string) {
  const key = process.env.GOOGLE_PAGESPEED_API_KEY;
  const target = encodeURIComponent(`https://${domain}`);
  const baseUrl =
    `https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=${target}` +
    "&strategy=mobile&category=PERFORMANCE&category=SEO";
  const url = key ? `${baseUrl}&key=${key}` : baseUrl;

  const response = await fetchWithTimeout(url);
  if (!response.ok) {
    throw new Error(`PageSpeed error: ${response.status}`);
  }

  const data = await response.json();
  const categories = data?.lighthouseResult?.categories ?? {};
  const performance = categories?.performance?.score;
  const seo = categories?.seo?.score;

  return {
    landingPageScore: typeof performance === "number" ? Math.round(performance * 100) : null,
    seoScore: typeof seo === "number" ? Math.round(seo * 100) : null,
  };
}

async function getDomainAge(domain: string) {
  const response = await fetchWithTimeout(`https://rdap.org/domain/${domain}`);
  if (!response.ok) {
    throw new Error(`RDAP error: ${response.status}`);
  }

  const data = await response.json();
  const events = Array.isArray(data?.events) ? data.events : [];
  const createdEvent = events.find((event: { eventAction?: string; eventDate?: string }) =>
    ["registration", "registered", "created"].includes((event.eventAction || "").toLowerCase()),
  );

  const createdAt = createdEvent?.eventDate ? new Date(createdEvent.eventDate) : null;
  if (!createdAt || Number.isNaN(createdAt.getTime())) {
    return { createdAt: null, ageYears: null };
  }

  const ageMs = Date.now() - createdAt.getTime();
  const ageYears = Number((ageMs / (1000 * 60 * 60 * 24 * 365.25)).toFixed(1));

  return {
    createdAt: createdAt.toISOString(),
    ageYears,
  };
}

async function getBacklinkMetrics(domain: string) {
  const login = process.env.DATAFORSEO_LOGIN;
  const password = process.env.DATAFORSEO_PASSWORD;
  if (!login || !password) {
    throw new Error("DATAFORSEO credentials missing");
  }

  const auth = Buffer.from(`${login}:${password}`).toString("base64");
  const response = await fetchWithTimeout("https://api.dataforseo.com/v3/backlinks/summary/live", {
    method: "POST",
    headers: {
      Authorization: `Basic ${auth}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify([
      {
        target: domain,
        include_subdomains: true,
        backlinks_status_type: "all",
      },
    ]),
  });

  if (!response.ok) {
    throw new Error(`DataForSEO error: ${response.status}`);
  }

  const data = await response.json();
  const result: DataForSeoSummaryResult | undefined = data?.tasks?.[0]?.result?.[0];

  if (!result) {
    return null;
  }

  return {
    totalBacklinks: result.backlinks ?? null,
    referringDomains: result.referring_domains ?? null,
    referringMainDomains: result.referring_main_domains ?? null,
    authorityRank: result.rank ?? null,
    spamScore: result.backlinks_spam_score ?? null,
  };
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const input = typeof body?.domain === "string" ? body.domain : "";
  const domain = normalizeDomain(input);

  if (!domain) {
    return NextResponse.json({ error: "Geçerli bir domain girin." }, { status: 400 });
  }

  const warnings: string[] = [];

  const [scoresRes, ageRes, backlinksRes] = await Promise.allSettled([
    getPageSpeedScores(domain),
    getDomainAge(domain),
    getBacklinkMetrics(domain),
  ]);

  const scores =
    scoresRes.status === "fulfilled"
      ? scoresRes.value
      : (() => {
          warnings.push("Landing page ve SEO skoru alınamadı (PageSpeed API).");
          return { landingPageScore: null, seoScore: null };
        })();

  const domainAge =
    ageRes.status === "fulfilled"
      ? ageRes.value
      : (() => {
          warnings.push("Domain yaşı bilgisi alınamadı (RDAP).");
          return { createdAt: null, ageYears: null };
        })();

  const backlinks =
    backlinksRes.status === "fulfilled"
      ? backlinksRes.value
      : (() => {
          warnings.push(
            "Backlink verisi alınamadı. DATAFORSEO_LOGIN ve DATAFORSEO_PASSWORD değerlerini ekleyin.",
          );
          return null;
        })();

  return NextResponse.json({
    domain,
    analyzedAt: new Date().toISOString(),
    scores,
    domainAge,
    backlinks,
    warnings,
  });
}

