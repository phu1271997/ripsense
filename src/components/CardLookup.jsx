import React, { useState, useRef } from "react";

/**
 * CardLookup — Renaiss Index API integration
 * Allows collectors to quickly look up card FMVs and market indexes.
 *
 * Base API: api.renaissos.com
 */



const fmtUsd = (cents) => {
  if (cents == null) return "—";
  return (cents / 100).toLocaleString("en-US", { style: "currency", currency: "USD" });
};

const formatDate = (isoString) => {
  if (!isoString) return "—";
  try {
    const d = new Date(isoString);
    return d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
  } catch {
    return isoString;
  }
};

export default function CardLookup() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState([]);
  const [error, setError] = useState(null);
  const cacheRef = useRef({});
  const [lookupsThisSession, setLookupsThisSession] = useState(0);

  async function handleSearch(e) {
    if (e) e.preventDefault();
    const cleanQuery = query.trim().toLowerCase();
    if (!cleanQuery) return;

    if (cacheRef.current[cleanQuery]) {
      setResults(cacheRef.current[cleanQuery]);
      setError(null);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch(`https://api.renaissos.com/v1/search?q=${encodeURIComponent(cleanQuery)}`);
      if (!res.ok) {
        if (res.status === 429) {
          throw new Error("Rate limit exceeded (10 reqs/day for public IP). Try again later.");
        }
        throw new Error(`API error: ${res.status} ${res.statusText}`);
      }
      const data = await res.json();
      const list = Array.isArray(data) ? data : (data.results || data.cards || data.data || []);
      cacheRef.current[cleanQuery] = list;
      setResults(list);
      setLookupsThisSession((n) => n + 1);
    } catch (err) {
      setError(err.message || "Failed to fetch card details. Make sure your internet is working.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={S.container}>
      <header style={S.header}>
        <h2 style={S.title}>Card Fair Market Value (FMV) Search</h2>
        <p style={S.subtitle}>
          Query the Renaiss Index Oracle for real-time reference prices, grades, and sales history.
        </p>
      </header>

      {/* Warning/Limit Banner */}
      <div style={S.banner}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={S.warningIcon}>⚠️</span>
          <span>
            <b>Rate Limiting Notice:</b> Public access to the Renaiss Index API is capped at <b>10 requests per day</b> per IP. Local queries are cached to preserve limit.
          </span>
        </div>
        <span style={S.requestCount}>{lookupsThisSession} lookup{lookupsThisSession === 1 ? "" : "s"} this session · limit 10/day per IP</span>
      </div>

      {/* Search Input */}
      <form onSubmit={handleSearch} style={S.searchForm}>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search pokemon or one-piece cards (e.g. Charizard, Luffy, Pikachu)..."
          style={S.searchInput}
          className="input-glow"
          disabled={loading}
        />
        <button type="submit" style={S.searchBtn} className="btn-hover" disabled={loading || !query.trim()}>
          {loading ? "Searching..." : "Search"}
        </button>
      </form>

      {error && (
        <div style={S.errorCard}>
          <b>Search failed:</b> {error}
        </div>
      )}

      {loading && (
        <div style={S.loadingContainer}>
          <div style={S.spinner} />
          <span style={{ color: "#9aa4b8", fontSize: 14 }}>Connecting to Renaiss RWE Oracle...</span>
        </div>
      )}

      {!loading && !error && results.length > 0 && (
        <div style={S.resultsGrid}>
          {results.map((card, idx) => (
            <div key={card.href || idx} style={S.card} className="card-hover">
              <div style={S.cardImgContainer}>
                {card.imageUrl || card.imageUrlThumb ? (
                  <img
                    src={card.imageUrlThumb || card.imageUrl}
                    alt={card.name}
                    style={S.cardImg}
                    loading="lazy"
                  />
                ) : (
                  <div style={S.cardImgPlaceholder}>No image</div>
                )}
                {card.gradeLabel && <span style={S.gradeLabel}>{card.gradeLabel}</span>}
              </div>

              <div style={S.cardContent}>
                <div style={S.cardHeader}>
                  <h3 style={S.cardName}>{card.name}</h3>
                  <span style={S.gameTag}>{card.game}</span>
                </div>

                <div style={S.cardSub}>
                  {card.setName} {card.cardNumber ? `#${card.cardNumber}` : ""}
                </div>

                <div style={S.pricingRow}>
                  <div>
                    <div style={S.statLabel}>FMV (Fair Market Value)</div>
                    <div style={S.fmvVal}>{fmtUsd(card.priceUsdCents)}</div>
                  </div>

                  {card.deltaPct != null && (
                    <div style={{ textAlign: "right" }}>
                      <div style={S.statLabel}>Delta</div>
                      <div
                        style={{
                          fontSize: 16,
                          fontWeight: 700,
                          color: card.deltaPct >= 0 ? "#3ddc97" : "#ff6b6b",
                        }}
                      >
                        {card.deltaPct >= 0 ? "+" : ""}
                        {card.deltaPct.toFixed(1)}%
                      </div>
                    </div>
                  )}
                </div>

                <div style={S.metaGrid}>
                  <div>
                    <span style={S.statLabel}>Confidence: </span>
                    <span
                      style={{
                        fontWeight: 700,
                        textTransform: "uppercase",
                        fontSize: 11,
                        color:
                          card.confidence === "high"
                            ? "#3ddc97"
                            : card.confidence === "medium"
                            ? "#f5b544"
                            : "#ff6b6b",
                      }}
                    >
                      {card.confidence || "Unknown"}
                    </span>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <span style={S.statLabel}>Last Sale: </span>
                    <span style={{ fontSize: 11, color: "#dbe1ee" }}>
                      {formatDate(card.lastSaleAt)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && !error && results.length === 0 && query && (
        <div style={S.emptyState}>No cards found matching "{query}". Try a different name.</div>
      )}

      {/* Attribution footer for Index API */}
      <footer style={S.lookupFooter}>
        Reference prices from the Renaiss OS Index (beta) — experimental, may be delayed or incomplete,
        not verified market facts and not financial advice. Attribution requested by the ecosystem protocol terms.
      </footer>
    </div>
  );
}

const S = {
  container: {
    padding: "16px 0",
  },
  header: { marginBottom: 20 },
  title: { 
    fontSize: 26, 
    fontWeight: 800, 
    background: "linear-gradient(135deg, #f2f5fb 30%, #7aa2ff 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    fontFamily: "'Space Grotesk', 'Inter', sans-serif" 
  },
  subtitle: { fontSize: 14, color: "#9aa4b8", marginTop: 6, lineHeight: 1.5 },
  banner: {
    background: "rgba(245,181,68,.05)",
    border: "1px solid rgba(245,181,68,.18)",
    padding: "12px 16px",
    borderRadius: 14,
    fontSize: 12.5,
    color: "#e6c280",
    marginBottom: 22,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 8,
    backdropFilter: "blur(8px)",
    boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
  },
  warningIcon: { fontSize: 16 },
  requestCount: { background: "rgba(30, 41, 59, 0.6)", padding: "4px 10px", borderRadius: 20, fontSize: 11, color: "#cbd5e1", fontWeight: 600 },
  searchForm: { display: "flex", gap: 10, marginBottom: 20 },
  searchInput: {
    flex: 1,
    background: "rgba(15, 22, 38, 0.6)",
    border: "1px solid rgba(122, 162, 255, 0.15)",
    borderRadius: 14,
    padding: "12px 18px",
    color: "#f2f5fb",
    fontSize: 15,
    outline: "none",
  },
  searchBtn: {
    background: "linear-gradient(180deg,#7aa2ff,#5b83f0)",
    color: "#0b0f18",
    border: "none",
    padding: "0 28px",
    borderRadius: 14,
    fontSize: 15,
    fontWeight: 800,
    cursor: "pointer",
    boxShadow: "0 4px 14px rgba(122,162,255,.2)",
  },
  errorCard: {
    background: "rgba(255,107,107,.08)",
    border: "1px solid rgba(255,107,107,.2)",
    color: "#ff6b6b",
    padding: "14px 18px",
    borderRadius: 14,
    fontSize: 14,
    marginBottom: 20,
    boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
  },
  loadingContainer: { display: "flex", flexDirection: "column", alignItems: "center", gap: 12, padding: "40px 0" },
  spinner: {
    width: 28,
    height: 28,
    border: "3px solid rgba(122, 162, 255, 0.1)",
    borderTopColor: "#7aa2ff",
    borderRadius: "50%",
    animation: "spin 1s linear infinite",
  },
  resultsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(310px, 1fr))",
    gap: 18,
    marginBottom: 25,
  },
  card: {
    background: "linear-gradient(135deg, rgba(15, 21, 33, 0.6) 0%, rgba(10, 14, 24, 0.8) 100%)",
    border: "1px solid rgba(255, 255, 255, 0.05)",
    borderRadius: 20,
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
    boxShadow: "0 10px 30px rgba(0, 0, 0, 0.2)",
  },
  cardImgContainer: {
    height: 200,
    background: "#080b12",
    position: "relative",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderBottom: "1px solid rgba(255, 255, 255, 0.04)",
    overflow: "hidden",
  },
  cardImg: {
    maxHeight: "90%",
    maxWidth: "90%",
    objectFit: "contain",
    borderRadius: 8,
    filter: "drop-shadow(0 4px 12px rgba(0, 0, 0, 0.4))",
  },
  cardImgPlaceholder: {
    color: "#6f7890",
    fontSize: 13,
  },
  gradeLabel: {
    position: "absolute",
    bottom: 8,
    right: 8,
    background: "rgba(27, 41, 66, 0.85)",
    border: "1px solid rgba(122, 162, 255, 0.3)",
    color: "#7aa2ff",
    fontSize: 11.5,
    fontWeight: 700,
    padding: "3px 10px",
    borderRadius: 20,
    backdropFilter: "blur(4px)",
  },
  cardContent: { padding: 18, display: "flex", flexDirection: "column", flex: 1 },
  cardHeader: { display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 8 },
  cardName: { fontSize: 16, fontWeight: 700, color: "#f2f5fb", margin: 0 },
  gameTag: { fontSize: 10, textTransform: "uppercase", letterSpacing: ".06em", color: "#c79bff", fontWeight: 700 },
  cardSub: { fontSize: 12, color: "#6f7890", marginTop: 4 },
  pricingRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "rgba(8, 17, 28, 0.4)",
    border: "1px solid rgba(255, 255, 255, 0.03)",
    borderRadius: 14,
    padding: "10px 14px",
    margin: "14px 0",
  },
  statLabel: { fontSize: 11, color: "#6f7890", textTransform: "uppercase", letterSpacing: ".05em" },
  fmvVal: { fontSize: 20, fontWeight: 800, color: "#3ddc97", marginTop: 2 },
  metaGrid: { display: "flex", justifyContent: "space-between", fontSize: 12, borderTop: "1px solid rgba(255, 255, 255, 0.05)", paddingTop: 10 },
  emptyState: { textAlign: "center", padding: "40px 0", color: "#9aa4b8", fontSize: 14.5 },
  lookupFooter: { fontSize: 11.5, color: "#6f7890", marginTop: 12, borderTop: "1px solid rgba(255, 255, 255, 0.05)", paddingTop: 12 },
};
