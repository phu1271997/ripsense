import React, { useState, useMemo, useEffect } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  Cell, ReferenceLine,
} from "recharts";

/**
 * RipSense — Pack Compare
 * AI Pack EV Advisor for Renaiss collectors.
 *
 * "Before you rip, know your odds."
 *
 * This single-file React artifact compares every active Renaiss gacha pack side by side:
 *   pack price vs. expected value (EV)  ->  house edge  ->  variance signal  ->  AI verdict.
 *
 * DATA SOURCES (all real Renaiss beta tooling):
 *   - Renaiss CLI  (npx renaiss gacha list --json)  -> api.renaiss.xyz /v0/packs, /v0/packs/{slug}
 *   - Renaiss Index API (index.renaissos.com)        -> card valuation (optional, for future tabs)
 *
 * The pack objects below match the REAL API schema exactly:
 *   { slug, name, packType, stage, description, author,
 *     priceInUsdt (1e18 wei string), expectedValueInUsd (cents string|null),
 *     featuredCardFmvInUsd (cents string|null),
 *     recentOpenedPacks: [{ collectibleTokenId, tier, fmv (cents string), pulledAtTimestamp }] | null }
 *
 * The values shipped in SNAPSHOT below are clearly-labelled placeholder data so the app runs
 * standalone. Replace SNAPSHOT with real CLI output (see the "How to load real data" note in the
 * footer, and the companion antigravity prompt) — the parsing + math already targets the real schema.
 */

/* ------------------------------------------------------------------ */
/*  SNAPSHOT — placeholder data, real schema. Flagged as unofficial.   */
/*  Replace with: npx renaiss gacha list --json  +  per-slug details.  */
/* ------------------------------------------------------------------ */
const SNAPSHOT = {
  capturedAt: "PLACEHOLDER — not live data",
  isMock: true,
  cardPacks: [
    {
      slug: "omega-pack",
      name: "Omega",
      packType: "perpetual",
      stage: "active",
      description: "Flagship perpetual pack. Broad pool, steady odds.",
      author: "Renaiss",
      priceInUsdt: "48000000000000000000", // 48 USDT
      expectedValueInUsd: "4120",           // $41.20
      featuredCardFmvInUsd: "300000",       // $3,000
      recentOpenedPacks: [
        { collectibleTokenId: "0xA1", tier: "C", fmv: "3400", pulledAtTimestamp: 1751600000 },
        { collectibleTokenId: "0xA2", tier: "C", fmv: "2900", pulledAtTimestamp: 1751601200 },
        { collectibleTokenId: "0xA3", tier: "C", fmv: "5100", pulledAtTimestamp: 1751602400 },
        { collectibleTokenId: "0xA4", tier: "B", fmv: "9800", pulledAtTimestamp: 1751603600 },
        { collectibleTokenId: "0xA5", tier: "C", fmv: "2600", pulledAtTimestamp: 1751604800 },
        { collectibleTokenId: "0xA6", tier: "C", fmv: "4400", pulledAtTimestamp: 1751606000 },
        { collectibleTokenId: "0xA7", tier: "A", fmv: "22000", pulledAtTimestamp: 1751607200 },
        { collectibleTokenId: "0xA8", tier: "C", fmv: "3100", pulledAtTimestamp: 1751608400 },
        { collectibleTokenId: "0xA9", tier: "C", fmv: "3800", pulledAtTimestamp: 1751609600 },
        { collectibleTokenId: "0xAA", tier: "B", fmv: "7200", pulledAtTimestamp: 1751610800 },
        { collectibleTokenId: "0xAB", tier: "C", fmv: "2800", pulledAtTimestamp: 1751612000 },
        { collectibleTokenId: "0xAC", tier: "C", fmv: "3300", pulledAtTimestamp: 1751613200 },
      ],
    },
    {
      slug: "renacrypt-pack",
      name: "Renacrypt",
      packType: "perpetual",
      stage: "active",
      description: "Collector Crypt collab. High ceiling, high variance.",
      author: "Renaiss × Collector Crypt",
      priceInUsdt: "88000000000000000000", // 88 USDT
      expectedValueInUsd: "7050",           // $70.50
      featuredCardFmvInUsd: "500000",       // $5,000
      recentOpenedPacks: [
        { collectibleTokenId: "0xB1", tier: "C", fmv: "4200", pulledAtTimestamp: 1751600000 },
        { collectibleTokenId: "0xB2", tier: "C", fmv: "3800", pulledAtTimestamp: 1751601500 },
        { collectibleTokenId: "0xB3", tier: "S", fmv: "48000", pulledAtTimestamp: 1751603000 },
        { collectibleTokenId: "0xB4", tier: "C", fmv: "5100", pulledAtTimestamp: 1751604500 },
        { collectibleTokenId: "0xB5", tier: "B", fmv: "14000", pulledAtTimestamp: 1751606000 },
        { collectibleTokenId: "0xB6", tier: "C", fmv: "3600", pulledAtTimestamp: 1751607500 },
        { collectibleTokenId: "0xB7", tier: "C", fmv: "4700", pulledAtTimestamp: 1751609000 },
        { collectibleTokenId: "0xB8", tier: "A", fmv: "31000", pulledAtTimestamp: 1751610500 },
        { collectibleTokenId: "0xB9", tier: "C", fmv: "3900", pulledAtTimestamp: 1751612000 },
        { collectibleTokenId: "0xBA", tier: "TOP", fmv: "500000", pulledAtTimestamp: 1751613500 },
      ],
    },
    {
      slug: "eden-pack",
      name: "Eden",
      packType: "perpetual",
      stage: "active",
      description: "Mid-tier pool. Lower ceiling, tighter spread.",
      author: "Renaiss",
      priceInUsdt: "60000000000000000000", // 60 USDT
      expectedValueInUsd: "5580",           // $55.80
      featuredCardFmvInUsd: "120000",       // $1,200
      recentOpenedPacks: [
        { collectibleTokenId: "0xC1", tier: "C", fmv: "4800", pulledAtTimestamp: 1751600000 },
        { collectibleTokenId: "0xC2", tier: "C", fmv: "5200", pulledAtTimestamp: 1751601800 },
        { collectibleTokenId: "0xC3", tier: "B", fmv: "8900", pulledAtTimestamp: 1751603600 },
        { collectibleTokenId: "0xC4", tier: "C", fmv: "4600", pulledAtTimestamp: 1751605400 },
        { collectibleTokenId: "0xC5", tier: "C", fmv: "5000", pulledAtTimestamp: 1751607200 },
        { collectibleTokenId: "0xC6", tier: "B", fmv: "9400", pulledAtTimestamp: 1751609000 },
        { collectibleTokenId: "0xC7", tier: "C", fmv: "4900", pulledAtTimestamp: 1751610800 },
        { collectibleTokenId: "0xC8", tier: "A", fmv: "12000", pulledAtTimestamp: 1751612600 },
      ],
    },
    {
      slug: "bowtie-pack",
      name: "Bowtie",
      packType: "limited",
      stage: "active",
      description: "Limited drop. 1,000-pack pool, top pull up to $3,000.",
      author: "Renaiss",
      priceInUsdt: "100000000000000000000", // 100 USDT
      expectedValueInUsd: "6300",            // $63.00
      featuredCardFmvInUsd: "300000",        // $3,000
      recentOpenedPacks: [
        { collectibleTokenId: "0xD1", tier: "C", fmv: "5000", pulledAtTimestamp: 1751600000 },
        { collectibleTokenId: "0xD2", tier: "C", fmv: "4400", pulledAtTimestamp: 1751602000 },
        { collectibleTokenId: "0xD3", tier: "C", fmv: "5600", pulledAtTimestamp: 1751604000 },
        { collectibleTokenId: "0xD4", tier: "S", fmv: "30000", pulledAtTimestamp: 1751606000 },
        { collectibleTokenId: "0xD5", tier: "C", fmv: "4800", pulledAtTimestamp: 1751608000 },
        { collectibleTokenId: "0xD6", tier: "B", fmv: "8100", pulledAtTimestamp: 1751610000 },
      ],
    },
  ],
};

/* ------------------------------------------------------------------ */
/*  Unit helpers — decode the exact on-wire formats from the API.      */
/* ------------------------------------------------------------------ */
const usdtToNumber = (wei) => {
  if (wei == null || wei === "") return null;
  try { return Number(BigInt(wei)) / 1e18; } catch { return null; }
};
const centsToNumber = (cents) => {
  if (cents == null || cents === "") return null;
  const n = Number(cents);
  return Number.isNaN(n) ? null : n / 100;
};
const fmtUsd = (n) =>
  n == null ? "—" : n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const fmtUsd2 = (n) =>
  n == null ? "—" : n.toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2, maximumFractionDigits: 2 });
const fmtPct = (n) => (n == null ? "—" : `${n >= 0 ? "+" : ""}${n.toFixed(1)}%`);

/* ------------------------------------------------------------------ */
/*  Derive economics for one pack from real fields.                    */
/*  All math is deterministic and inspectable.                         */
/* ------------------------------------------------------------------ */
function analysePack(pack) {
  const price = usdtToNumber(pack.priceInUsdt);
  const ev = centsToNumber(pack.expectedValueInUsd);
  const featured = centsToNumber(pack.featuredCardFmvInUsd);

  // House edge = share of your money the pack keeps, on average.
  // edgePct > 0 means EV is below price (you lose on average).
  const edgePct = price != null && ev != null ? ((price - ev) / price) * 100 : null;
  const evRatio = price != null && ev != null && price > 0 ? ev / price : null; // 1.0 = fair

  // Empirical variance signal, from real recent pulls (fmv in cents).
  const pulls = (pack.recentOpenedPacks || [])
    .map((p) => centsToNumber(p.fmv))
    .filter((v) => v != null);
  let cov = null, spread = null, sampleN = pulls.length, meanPull = null;
  if (pulls.length >= 2) {
    const mean = pulls.reduce((a, b) => a + b, 0) / pulls.length;
    meanPull = mean;
    const variance = pulls.reduce((a, b) => a + (b - mean) ** 2, 0) / pulls.length;
    const sd = Math.sqrt(variance);
    cov = mean > 0 ? sd / mean : null;          // coefficient of variation
    spread = { min: Math.min(...pulls), max: Math.max(...pulls) };
  }

  // Tier frequency observed in recent pulls (empirical, not published odds).
  const tierCounts = {};
  (pack.recentOpenedPacks || []).forEach((p) => {
    const t = (p.tier || "?").toUpperCase();
    tierCounts[t] = (tierCounts[t] || 0) + 1;
  });

  return { price, ev, featured, edgePct, evRatio, cov, spread, sampleN, meanPull, tierCounts };
}

/* Variance band from coefficient of variation. */
function varianceBand(cov) {
  if (cov == null) return { label: "Unknown", level: 0 };
  if (cov < 0.6) return { label: "Low", level: 1 };
  if (cov < 1.5) return { label: "Medium", level: 2 };
  if (cov < 3) return { label: "High", level: 3 };
  return { label: "Extreme", level: 4 };
}

/* Deterministic, offline verdict — used as instant baseline and as the
   fallback whenever the Claude API call is unavailable. Honest by construction. */
function localVerdict(a) {
  if (a.edgePct == null) {
    return { call: "No data", tone: "muted",
      line: "This pack is missing price or expected-value data, so its economics can't be judged yet." };
  }
  const band = varianceBand(a.cov);
  const edge = a.edgePct;
  let call, tone, why;
  if (edge <= 5) { call = "Least-bad rip"; tone = "good"; why = "the house edge here is unusually small"; }
  else if (edge <= 15) { call = "Rip for fun only"; tone = "warn"; why = "you lose a moderate slice on average"; }
  else { call = "Skip on the math"; tone = "bad"; why = "the house edge is steep"; }

  const varSentence =
    band.level >= 3
      ? ` Recent pulls swing wildly (${band.label.toLowerCase()} variance) — most rips land well under the average while a rare pull carries the whole pack.`
      : band.level === 2
      ? ` Recent pulls show medium variance — outcomes cluster but the occasional big pull skews the average.`
      : band.level === 1
      ? ` Recent pulls are relatively tight (low variance), so results stay close to the average.`
      : "";

  const line =
    `At ${fmtUsd2(a.price)} the estimated EV is ${fmtUsd2(a.ev)} (${fmtPct(-edge)} vs price), meaning ${why}.` +
    varSentence +
    ` Treat any rip as paying to play, not as an investment.`;
  return { call, tone, line };
}

/* ------------------------------------------------------------------ */
/*  Claude verdict (optional). Runs client-side against the in-app     */
/*  Anthropic endpoint. Falls back to localVerdict on any error.       */
/* ------------------------------------------------------------------ */
async function claudeVerdict(rows, snapshotIsMock) {
  const table = rows.map((r) => ({
    name: r.pack.name,
    slug: r.pack.slug,
    price_usd: r.a.price,
    expected_value_usd: r.a.ev,
    house_edge_pct: r.a.edgePct == null ? null : Number(r.a.edgePct.toFixed(1)),
    variance_band: varianceBand(r.a.cov).label,
    recent_pull_sample: r.a.sampleN,
  }));

  const system =
    "You are RipSense, an educational decision-support tool for collectors on the Renaiss card platform. " +
    "You are NOT a financial or investment advisor and must never frame a rip as an investment. " +
    "You are given real (or clearly-labelled placeholder) pack economics. " +
    "Compare the packs honestly: identify which has the smallest house edge, which has the highest ceiling/variance, " +
    "and give a short, plain-language recommendation for two reader types — someone ripping for fun and someone chasing a specific big card. " +
    "Always emphasise variance and that most rips lose a little. Keep it under 130 words. " +
    (snapshotIsMock ? "NOTE: the data is placeholder, so caveat that the numbers are illustrative. " : "") +
    "End with one short honest caveat line.";

  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-6",
      max_tokens: 1000,
      system,
      messages: [
        { role: "user", content: "Here are the packs as JSON. Give the comparison verdict.\n\n" + JSON.stringify(table, null, 2) },
      ],
    }),
  });
  const data = await res.json();
  const text = (data.content || []).filter((b) => b.type === "text").map((b) => b.text).join("\n").trim();
  if (!text) throw new Error("empty response");
  return text;
}

/* ------------------------------------------------------------------ */
/*  Small UI atoms                                                     */
/* ------------------------------------------------------------------ */
const toneColor = {
  good: "#3ddc97", warn: "#f5b544", bad: "#ff6b6b", muted: "#8a93a6",
};

function EdgeBar({ edgePct }) {
  // Visualise how much of your stake the pack keeps. Clamp to [-20, 60].
  if (edgePct == null) return <div style={{ height: 8 }} />;
  const clamped = Math.max(-20, Math.min(60, edgePct));
  const pctWidth = ((clamped + 20) / 80) * 100;
  const color = edgePct <= 5 ? toneColor.good : edgePct <= 15 ? toneColor.warn : toneColor.bad;
  return (
    <div style={{ position: "relative", height: 10, borderRadius: 6, background: "#1b2130", overflow: "hidden" }}>
      <div style={{ position: "absolute", left: `${(20 / 80) * 100}%`, top: 0, bottom: 0, width: 1, background: "#3a4456" }} />
      <div style={{ height: "100%", width: `${pctWidth}%`, background: color, transition: "width .5s ease" }} />
    </div>
  );
}

function VarianceDots({ cov }) {
  const band = varianceBand(cov);
  return (
    <div style={{ display: "flex", gap: 3, alignItems: "center" }}>
      {[1, 2, 3, 4].map((i) => (
        <span key={i} style={{
          width: 7, height: 7, borderRadius: "50%",
          background: i <= band.level ? "#7aa2ff" : "#2a3145",
        }} />
      ))}
      <span style={{ marginLeft: 6, fontSize: 12, color: "#9aa4b8" }}>{band.label}</span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Main component                                                     */
/* ------------------------------------------------------------------ */
export default function RipSense() {
  const [sortKey, setSortKey] = useState("edge"); // edge | price | ev | variance
  const [selected, setSelected] = useState(null);
  const [aiText, setAiText] = useState(null);
  const [aiState, setAiState] = useState("idle"); // idle | loading | done | error

  const rows = useMemo(() => {
    const base = SNAPSHOT.cardPacks.map((pack) => ({ pack, a: analysePack(pack) }));
    const sorters = {
      edge: (x, y) => (x.a.edgePct ?? 1e9) - (y.a.edgePct ?? 1e9),
      price: (x, y) => (x.a.price ?? 1e9) - (y.a.price ?? 1e9),
      ev: (x, y) => (y.a.ev ?? -1e9) - (x.a.ev ?? -1e9),
      variance: (x, y) => varianceBand(y.a.cov).level - varianceBand(x.a.cov).level,
    };
    return [...base].sort(sorters[sortKey]);
  }, [sortKey]);

  const best = useMemo(() => {
    const withEdge = rows.filter((r) => r.a.edgePct != null);
    if (!withEdge.length) return null;
    return withEdge.reduce((m, r) => (r.a.edgePct < m.a.edgePct ? r : m));
  }, [rows]);

  const chartData = rows.map((r) => ({
    name: r.pack.name,
    edge: r.a.edgePct == null ? 0 : Number(r.a.edgePct.toFixed(1)),
    fill: r.a.edgePct == null ? toneColor.muted
      : r.a.edgePct <= 5 ? toneColor.good
      : r.a.edgePct <= 15 ? toneColor.warn : toneColor.bad,
  }));

  async function runAi() {
    setAiState("loading"); setAiText(null);
    try {
      const text = await claudeVerdict(rows, SNAPSHOT.isMock);
      setAiText(text); setAiState("done");
    } catch {
      // Honest fallback: compose a deterministic comparison so the app never lies about being "AI".
      const ranked = [...rows].filter((r) => r.a.edgePct != null).sort((x, y) => x.a.edgePct - y.a.edgePct);
      const leastBad = ranked[0];
      const spiciest = [...rows].sort((x, y) => varianceBand(y.a.cov).level - varianceBand(x.a.cov).level)[0];
      const txt =
        `Offline read (Claude API not reachable in this preview): ` +
        `On the math, ${leastBad?.pack.name} keeps the least of your money (${fmtPct(-leastBad.a.edgePct)} vs price), ` +
        `so it's the least-bad rip for fun. ${spiciest?.pack.name} has the widest swing — ` +
        `biggest ceiling, but most rips there land well below average. ` +
        `Whatever you pick, treat it as paying to play, not investing.` +
        (SNAPSHOT.isMock ? " These figures are placeholder data, so read them as illustrative only." : "");
      setAiText(txt); setAiState("error");
    }
  }

  const selRow = selected ? rows.find((r) => r.pack.slug === selected) : null;

  return (
    <div style={S.page}>
      <style>{globalCss}</style>

      {/* Header */}
      <header style={S.header}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 14, flexWrap: "wrap" }}>
          <span style={S.wordmark}>RipSense</span>
          <span style={S.tagline}>Before you rip, know your odds.</span>
        </div>
        <div style={S.sub}>
          Pack Compare — expected value, house edge and variance for every active Renaiss gacha pack, side by side.
        </div>
        {SNAPSHOT.isMock && (
          <div style={S.mockBadge}>
            ● Placeholder data — schema-accurate but not live. Load real values with <code>npx renaiss gacha list --json</code>.
          </div>
        )}
      </header>

      {/* Verdict strip */}
      {best && (
        <section style={S.verdictStrip}>
          <div style={{ fontSize: 13, color: "#9aa4b8", letterSpacing: ".08em", textTransform: "uppercase" }}>
            Best pack on the math
          </div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 12, flexWrap: "wrap" }}>
            <span style={{ fontSize: 30, fontWeight: 800, color: "#f2f5fb" }}>{best.pack.name}</span>
            <span style={{ fontSize: 16, color: toneColor.good, fontWeight: 700 }}>
              house edge {fmtPct(best.a.edgePct)}
            </span>
            <span style={{ fontSize: 14, color: "#9aa4b8" }}>
              — smallest average loss per rip. Still a paid game, not an investment.
            </span>
          </div>
        </section>
      )}

      {/* Controls */}
      <div style={S.controls}>
        <span style={{ fontSize: 13, color: "#9aa4b8" }}>Sort by</span>
        {[
          ["edge", "House edge"],
          ["ev", "Expected value"],
          ["price", "Price"],
          ["variance", "Variance"],
        ].map(([k, label]) => (
          <button key={k}
            onClick={() => setSortKey(k)}
            style={{ ...S.chip, ...(sortKey === k ? S.chipOn : {}) }}>
            {label}
          </button>
        ))}
        <div style={{ flex: 1 }} />
        <button onClick={runAi} style={S.aiBtn} disabled={aiState === "loading"}>
          {aiState === "loading" ? "Reading the packs…" : "AI verdict — compare all"}
        </button>
      </div>

      {/* AI verdict card */}
      {aiText && (
        <section style={S.aiCard}>
          <div style={S.aiHead}>
            <span style={{ fontWeight: 700, color: "#f2f5fb" }}>RipSense verdict</span>
            <span style={{
              fontSize: 11, padding: "2px 8px", borderRadius: 20,
              background: aiState === "done" ? "rgba(61,220,151,.14)" : "rgba(245,181,68,.14)",
              color: aiState === "done" ? toneColor.good : toneColor.warn,
            }}>
              {aiState === "done" ? "Claude" : "offline read"}
            </span>
          </div>
          <p style={S.aiBody}>{aiText}</p>
          <p style={S.aiFoot}>Educational decision support — not investment advice. Numbers derive from the source labelled below.</p>
        </section>
      )}

      {/* Comparison table */}
      <section style={S.tableWrap}>
        <div style={S.tHead}>
          <div style={{ ...S.tCell, flex: "2 1 180px" }}>Pack</div>
          <div style={S.tCell}>Price</div>
          <div style={S.tCell}>Est. EV</div>
          <div style={{ ...S.tCell, flex: "2 1 160px" }}>House edge</div>
          <div style={{ ...S.tCell, flex: "1.4 1 130px" }}>Variance</div>
          <div style={{ ...S.tCell, flex: "0 0 90px", textAlign: "right" }} />
        </div>

        {rows.map((r) => {
          const v = localVerdict(r.a);
          const isBest = best && r.pack.slug === best.pack.slug;
          return (
            <div key={r.pack.slug} style={{ ...S.tRow, ...(isBest ? S.tRowBest : {}) }}>
              <div style={{ ...S.tCell, flex: "2 1 180px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontWeight: 700, color: "#f2f5fb", fontSize: 16 }}>{r.pack.name}</span>
                  {isBest && <span style={S.bestTag}>best math</span>}
                  <span style={{
                    fontSize: 10, textTransform: "uppercase", letterSpacing: ".06em",
                    color: r.pack.packType === "limited" ? "#c79bff" : "#7aa2ff",
                  }}>{r.pack.packType}</span>
                </div>
                <div style={{ fontSize: 12, color: "#6f7890", marginTop: 2 }}>{r.pack.author}</div>
              </div>

              <div style={{ ...S.tCell, fontVariantNumeric: "tabular-nums" }}>{fmtUsd2(r.a.price)}</div>
              <div style={{ ...S.tCell, fontVariantNumeric: "tabular-nums" }}>{fmtUsd2(r.a.ev)}</div>

              <div style={{ ...S.tCell, flex: "2 1 160px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                  <span style={{
                    fontSize: 14, fontWeight: 700, fontVariantNumeric: "tabular-nums",
                    color: r.a.edgePct == null ? toneColor.muted
                      : r.a.edgePct <= 5 ? toneColor.good
                      : r.a.edgePct <= 15 ? toneColor.warn : toneColor.bad,
                  }}>{fmtPct(r.a.edgePct)}</span>
                  <span style={{ fontSize: 11, color: "#6f7890" }}>keeps of stake</span>
                </div>
                <EdgeBar edgePct={r.a.edgePct} />
              </div>

              <div style={{ ...S.tCell, flex: "1.4 1 130px" }}>
                <VarianceDots cov={r.a.cov} />
                <div style={{ fontSize: 11, color: "#6f7890", marginTop: 3 }}>
                  {r.a.sampleN} recent pull{r.a.sampleN === 1 ? "" : "s"}
                </div>
              </div>

              <div style={{ ...S.tCell, flex: "0 0 90px", textAlign: "right" }}>
                <button
                  onClick={() => setSelected(selected === r.pack.slug ? null : r.pack.slug)}
                  style={S.detailBtn}>
                  {selected === r.pack.slug ? "Hide" : "Details"}
                </button>
              </div>
            </div>
          );
        })}
      </section>

      {/* Detail drawer */}
      {selRow && (
        <section style={S.drawer}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: 8 }}>
            <div>
              <span style={{ fontSize: 20, fontWeight: 800, color: "#f2f5fb" }}>{selRow.pack.name}</span>
              <span style={{ fontSize: 13, color: "#6f7890", marginLeft: 10 }}>{selRow.pack.slug}</span>
            </div>
            <span style={{ fontSize: 12, color: "#9aa4b8" }}>{selRow.pack.description}</span>
          </div>

          <div style={S.statGrid}>
            <Stat label="Pack price" value={fmtUsd2(selRow.a.price)} />
            <Stat label="Expected value" value={fmtUsd2(selRow.a.ev)} />
            <Stat label="House edge" value={fmtPct(selRow.a.edgePct)}
              color={selRow.a.edgePct == null ? undefined : selRow.a.edgePct <= 5 ? toneColor.good : selRow.a.edgePct <= 15 ? toneColor.warn : toneColor.bad} />
            <Stat label="Featured card FMV" value={fmtUsd(selRow.a.featured)} />
            <Stat label="Avg recent pull" value={fmtUsd(selRow.a.meanPull)} />
            <Stat label="Pull range" value={selRow.a.spread ? `${fmtUsd(selRow.a.spread.min)} – ${fmtUsd(selRow.a.spread.max)}` : "—"} />
          </div>

          {/* Empirical tier frequency */}
          <div style={{ marginTop: 4 }}>
            <div style={S.drawerLabel}>Observed tier frequency — recent pulls (empirical, not published odds)</div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 8 }}>
              {Object.entries(selRow.a.tierCounts).sort().map(([tier, n]) => (
                <span key={tier} style={S.tierPill}>
                  <b style={{ color: "#f2f5fb" }}>{tier}</b>
                  <span style={{ color: "#9aa4b8", marginLeft: 6 }}>
                    {n} · {((n / selRow.a.sampleN) * 100).toFixed(0)}%
                  </span>
                </span>
              ))}
            </div>
            <p style={S.drawerNote}>
              Frequencies come from the pack's most recent recorded pulls, not from advertised odds.
              Small samples are noisy — read them as a signal, not a guarantee.
            </p>
          </div>

          <p style={{ ...S.aiBody, marginTop: 14 }}>{localVerdict(selRow.a).line}</p>
        </section>
      )}

      {/* House-edge chart */}
      <section style={S.chartWrap}>
        <div style={S.drawerLabel}>House edge by pack — lower is friendlier to you</div>
        <div style={{ width: "100%", height: 240, marginTop: 10 }}>
          <ResponsiveContainer>
            <BarChart data={chartData} margin={{ top: 8, right: 16, bottom: 8, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#232a3a" vertical={false} />
              <XAxis dataKey="name" tick={{ fill: "#9aa4b8", fontSize: 12 }} axisLine={{ stroke: "#2a3145" }} tickLine={false} />
              <YAxis tick={{ fill: "#9aa4b8", fontSize: 12 }} axisLine={false} tickLine={false} unit="%" />
              <Tooltip
                cursor={{ fill: "rgba(122,162,255,.06)" }}
                contentStyle={{ background: "#141926", border: "1px solid #2a3145", borderRadius: 10, color: "#f2f5fb" }}
                formatter={(val) => [`${val}%`, "house edge"]} />
              <ReferenceLine y={0} stroke="#3ddc97" strokeDasharray="4 4" />
              <Bar dataKey="edge" radius={[6, 6, 0, 0]}>
                {chartData.map((d, i) => <Cell key={i} fill={d.fill} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <p style={S.drawerNote}>
          A bar above the green line means the pack keeps money on average (you lose). At or below the line would be a fair or player-favourable pack.
        </p>
      </section>

      {/* How math works */}
      <section style={S.methodWrap}>
        <div style={S.drawerLabel}>How the numbers are built</div>
        <div style={S.methodGrid}>
          <Method n="Price" body="pack.priceInUsdt, decoded from 1e18 wei to USDT." />
          <Method n="Expected value" body="pack.expectedValueInUsd, the platform's own EV in USD cents." />
          <Method n="House edge" body="(price − EV) ÷ price. The average share of your stake the pack keeps." />
          <Method n="Variance" body="Coefficient of variation of recent pull FMVs — how wildly outcomes swing." />
        </div>
      </section>

      {/* Footer / safety */}
      <footer style={S.footer}>
        <div style={S.safetyRow}>
          <span style={S.safetyDot}>Educational only</span>
          <span style={S.safetyDot}>Not investment advice</span>
          <span style={S.safetyDot}>No wallet · no login · no private keys</span>
          <span style={S.safetyDot}>Sources labelled</span>
        </div>
        <p style={S.footNote}>
          Data source: Renaiss CLI (<code>api.renaiss.xyz</code> /v0/packs) — currently{" "}
          <b style={{ color: toneColor.warn }}>{SNAPSHOT.capturedAt}</b>. Renaiss CLI and Index API are in beta;
          outputs may be incomplete or delayed and should be treated as experimental references, not verified market facts.
          RipSense turns published pack economics into a clearer decision — it does not predict pulls or guarantee value.
        </p>
        <p style={S.footNote}>
          <b>Load real data:</b> run <code>npx renaiss gacha list --json</code> and{" "}
          <code>npx renaiss gacha list &lt;slug&gt; --json</code> for each pack, then paste the JSON into the SNAPSHOT
          object at the top of this file and set <code>isMock: false</code> with a real <code>capturedAt</code> timestamp.
          The parser and math already match the live API schema.
        </p>
      </footer>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Tiny presentational helpers                                        */
/* ------------------------------------------------------------------ */
function Stat({ label, value, color }) {
  return (
    <div style={S.stat}>
      <div style={{ fontSize: 11, color: "#6f7890", letterSpacing: ".05em", textTransform: "uppercase" }}>{label}</div>
      <div style={{ fontSize: 18, fontWeight: 700, color: color || "#f2f5fb", marginTop: 4, fontVariantNumeric: "tabular-nums" }}>{value}</div>
    </div>
  );
}
function Method({ n, body }) {
  return (
    <div style={S.method}>
      <div style={{ fontWeight: 700, color: "#f2f5fb", fontSize: 14 }}>{n}</div>
      <div style={{ fontSize: 13, color: "#9aa4b8", marginTop: 4, lineHeight: 1.5 }}>{body}</div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Styles                                                             */
/* ------------------------------------------------------------------ */
const S = {
  page: {
    minHeight: "100vh", background: "#0b0f18", color: "#c6cdda",
    fontFamily: "'Inter', ui-sans-serif, system-ui, sans-serif",
    padding: "clamp(16px, 4vw, 40px)", maxWidth: 1080, margin: "0 auto",
  },
  header: { marginBottom: 24 },
  wordmark: { fontSize: 34, fontWeight: 900, letterSpacing: "-.02em", color: "#f2f5fb", fontFamily: "'Space Grotesk', 'Inter', sans-serif" },
  tagline: { fontSize: 15, color: "#7aa2ff", fontStyle: "italic" },
  sub: { marginTop: 10, fontSize: 15, color: "#9aa4b8", maxWidth: 620, lineHeight: 1.55 },
  mockBadge: {
    marginTop: 14, fontSize: 12.5, color: toneColor.warn,
    background: "rgba(245,181,68,.08)", border: "1px solid rgba(245,181,68,.25)",
    padding: "8px 12px", borderRadius: 10, display: "inline-block",
  },
  verdictStrip: {
    background: "linear-gradient(180deg,#111725,#0e1420)", border: "1px solid #1f2738",
    borderRadius: 16, padding: "18px 22px", marginBottom: 20, display: "grid", gap: 8,
  },
  controls: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", marginBottom: 18 },
  chip: {
    background: "#141926", border: "1px solid #232c3f", color: "#9aa4b8",
    padding: "7px 13px", borderRadius: 20, fontSize: 13, cursor: "pointer", fontWeight: 600,
  },
  chipOn: { background: "#1b2942", borderColor: "#3a5a80", color: "#dfe6f3" },
  aiBtn: {
    background: "linear-gradient(180deg,#7aa2ff,#5b83f0)", color: "#0b0f18", border: "none",
    padding: "9px 16px", borderRadius: 22, fontSize: 13.5, fontWeight: 800, cursor: "pointer",
    boxShadow: "0 4px 14px rgba(122,162,255,.25)",
  },
  aiCard: { background: "#0f1626", border: "1px solid #223054", borderRadius: 16, padding: "18px 20px", marginBottom: 20 },
  aiHead: { display: "flex", alignItems: "center", gap: 10, marginBottom: 10 },
  aiBody: { fontSize: 15, lineHeight: 1.62, color: "#dbe1ee", margin: 0, whiteSpace: "pre-wrap" },
  aiFoot: { fontSize: 12, color: "#6f7890", marginTop: 10, marginBottom: 0 },
  tableWrap: { border: "1px solid #1c2434", borderRadius: 16, overflow: "hidden", marginBottom: 20 },
  tHead: { display: "flex", gap: 10, padding: "12px 16px", background: "#0f1521", borderBottom: "1px solid #1c2434", fontSize: 12, color: "#6f7890", textTransform: "uppercase", letterSpacing: ".06em" },
  tRow: { display: "flex", gap: 10, padding: "16px", borderBottom: "1px solid #151b28", alignItems: "center", flexWrap: "wrap" },
  tRowBest: { background: "rgba(61,220,151,.04)" },
  tCell: { flex: "1 1 90px", minWidth: 0 },
  bestTag: { fontSize: 10, textTransform: "uppercase", letterSpacing: ".05em", color: "#0b0f18", background: toneColor.good, padding: "2px 7px", borderRadius: 20, fontWeight: 800 },
  detailBtn: { background: "transparent", border: "1px solid #2a3448", color: "#9aa4b8", padding: "6px 12px", borderRadius: 18, fontSize: 12.5, cursor: "pointer", fontWeight: 600 },
  drawer: { background: "#0f1521", border: "1px solid #1c2434", borderRadius: 16, padding: "20px 22px", marginBottom: 20 },
  drawerLabel: { fontSize: 12, color: "#6f7890", textTransform: "uppercase", letterSpacing: ".07em" },
  drawerNote: { fontSize: 12.5, color: "#6f7890", lineHeight: 1.55, marginTop: 8, marginBottom: 0 },
  statGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(140px,1fr))", gap: 12, margin: "16px 0" },
  stat: { background: "#0b111c", border: "1px solid #1a2231", borderRadius: 12, padding: "12px 14px" },
  tierPill: { background: "#0b111c", border: "1px solid #23304a", borderRadius: 20, padding: "5px 12px", fontSize: 13 },
  chartWrap: { background: "#0f1521", border: "1px solid #1c2434", borderRadius: 16, padding: "18px 20px", marginBottom: 20 },
  methodWrap: { marginBottom: 20 },
  methodGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 12, marginTop: 12 },
  method: { background: "#0f1521", border: "1px solid #1a2231", borderRadius: 12, padding: "14px 16px" },
  footer: { borderTop: "1px solid #1c2434", paddingTop: 20, marginTop: 8 },
  safetyRow: { display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 12 },
  safetyDot: { fontSize: 12, color: "#8ff0c4", background: "rgba(61,220,151,.07)", border: "1px solid rgba(61,220,151,.2)", padding: "4px 10px", borderRadius: 20 },
  footNote: { fontSize: 12.5, color: "#6f7890", lineHeight: 1.6, marginTop: 0, marginBottom: 10 },
};

const globalCss = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&family=Space+Grotesk:wght@700;900&display=swap');
  * { box-sizing: border-box; }
  button:focus-visible { outline: 2px solid #7aa2ff; outline-offset: 2px; }
  code { background:#111826; border:1px solid #222c3f; border-radius:5px; padding:1px 5px; font-size:.88em; color:#b9c4da; }
  @media (prefers-reduced-motion: reduce){ *{transition:none!important;} }
`;
