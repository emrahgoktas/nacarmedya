"use client";

import { FormEvent, useState } from "react";

type AnalysisResponse = {
  domain: string;
  analyzedAt: string;
  scores: {
    landingPageScore: number | null;
    seoScore: number | null;
  };
  domainAge: {
    createdAt: string | null;
    ageYears: number | null;
  };
  backlinks: {
    totalBacklinks: number | null;
    referringDomains: number | null;
    referringMainDomains: number | null;
    authorityRank: number | null;
    spamScore: number | null;
  } | null;
  warnings: string[];
};

function scoreLabel(value: number | null) {
  if (value === null) return "N/A";
  if (value >= 90) return `${value} (Mükemmel)`;
  if (value >= 70) return `${value} (İyi)`;
  if (value >= 50) return `${value} (Geliştirilebilir)`;
  return `${value} (Zayıf)`;
}

function formatNumber(value: number | null) {
  if (value === null) return "N/A";
  return new Intl.NumberFormat("tr-TR").format(value);
}

export function SiteAnalyzer() {
  const [domain, setDomain] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AnalysisResponse | null>(null);

  const analyzedDate = result?.analyzedAt ? new Date(result.analyzedAt).toLocaleString("tr-TR") : null;

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!domain.trim()) return;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch("/api/site-analysis", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ domain }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data?.error || "Analiz sırasında hata oluştu.");
      }

      setResult(data as AnalysisResponse);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Analiz sırasında beklenmedik hata oluştu.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="aura-section aura-tools-page">
      <div className="aura-section-head aura-center-text">
        <span className="aura-eyebrow aura-center">Araç</span>
        <h1>Web Site Analiz Aracı</h1>
        <p>Domain yaşı, landing page puanı, SEO puanı ve backlink metriklerini tek ekranda görün.</p>
      </div>

      <form className="aura-audit-form" onSubmit={onSubmit}>
        <input
          type="text"
          value={domain}
          onChange={(event) => setDomain(event.target.value)}
          placeholder="ornek.com veya https://ornek.com"
          required
        />
        <button className="aura-btn-primary" type="submit" disabled={loading}>
          {loading ? "Analiz ediliyor..." : "Analiz Et"}
        </button>
      </form>

      {error ? <p className="aura-audit-error">{error}</p> : null}

      {result ? (
        <div className="aura-audit-results">
          <div className="aura-audit-result-head">
            <h2>{result.domain}</h2>
            <p>{analyzedDate ? `Analiz tarihi: ${analyzedDate}` : null}</p>
          </div>

          <div className="aura-audit-grid">
            <article className="aura-audit-card">
              <h3>Domain Yaşı</h3>
              <b>{result.domainAge.ageYears !== null ? `${result.domainAge.ageYears} yıl` : "N/A"}</b>
              <p>
                İlk kayıt:{" "}
                {result.domainAge.createdAt
                  ? new Date(result.domainAge.createdAt).toLocaleDateString("tr-TR")
                  : "N/A"}
              </p>
            </article>

            <article className="aura-audit-card">
              <h3>Landing Page Puanı</h3>
              <b>{scoreLabel(result.scores.landingPageScore)}</b>
              <p>Google PageSpeed performans skorundan hesaplanır.</p>
            </article>

            <article className="aura-audit-card">
              <h3>SEO Puanı</h3>
              <b>{scoreLabel(result.scores.seoScore)}</b>
              <p>Google Lighthouse SEO kategorisinden alınır.</p>
            </article>

            <article className="aura-audit-card">
              <h3>Backlinkler</h3>
              <b>{formatNumber(result.backlinks?.totalBacklinks ?? null)}</b>
              <p>
                Ref. domain: {formatNumber(result.backlinks?.referringDomains ?? null)} | Ana
                domain: {formatNumber(result.backlinks?.referringMainDomains ?? null)}
              </p>
              <p>
                Otorite rank: {formatNumber(result.backlinks?.authorityRank ?? null)} | Spam skor:{" "}
                {formatNumber(result.backlinks?.spamScore ?? null)}
              </p>
            </article>
          </div>

          {result.warnings.length ? (
            <div className="aura-audit-warnings">
              {result.warnings.map((warning) => (
                <p key={warning}>{warning}</p>
              ))}
            </div>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}

