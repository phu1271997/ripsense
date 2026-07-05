import React, { useState } from "react";
import RipSense from "./components/RipSense";
import CardLookup from "./components/CardLookup";

export default function App() {
  const [activeTab, setActiveTab] = useState("compare"); // "compare" | "lookup"

  return (
    <div style={S.page}>
      <style>{globalCss}</style>

      {/* Main Tab Navigation */}
      <nav style={S.nav}>
        <button
          onClick={() => setActiveTab("compare")}
          style={{ ...S.tabBtn, ...(activeTab === "compare" ? S.tabBtnActive : {}) }}
        >
          Pack Comparison EV
        </button>
        <button
          onClick={() => setActiveTab("lookup")}
          style={{ ...S.tabBtn, ...(activeTab === "lookup" ? S.tabBtnActive : {}) }}
        >
          Index Card Lookup
        </button>
      </nav>

      {/* Content Rendering */}
      <main>
        {activeTab === "compare" ? <RipSense /> : <CardLookup />}
      </main>
    </div>
  );
}

const S = {
  page: {
    minHeight: "100vh",
    background: "#0b0f18",
    color: "#c6cdda",
    fontFamily: "'Inter', ui-sans-serif, system-ui, sans-serif",
    padding: "clamp(16px, 4vw, 40px)",
    maxWidth: 1080,
    margin: "0 auto",
  },
  nav: {
    display: "flex",
    gap: 8,
    borderBottom: "1px solid #1c2434",
    paddingBottom: 16,
    marginBottom: 24,
  },
  tabBtn: {
    background: "transparent",
    border: "none",
    color: "#6f7890",
    fontSize: 15,
    fontWeight: 600,
    padding: "8px 16px",
    cursor: "pointer",
    borderRadius: 8,
    transition: "color .2s ease, background-color .2s ease",
    outline: "none",
  },
  tabBtnActive: {
    color: "#7aa2ff",
    background: "rgba(122,162,255,.07)",
  },
};

const globalCss = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&family=Space+Grotesk:wght@700;900&display=swap');
  * { box-sizing: border-box; }
  body { margin: 0; background: #0b0f18; }
  button:focus-visible { outline: 2px solid #7aa2ff; outline-offset: 2px; }
  code { background:#111826; border:1px solid #222c3f; border-radius:5px; padding:1px 5px; font-size:.88em; color:#b9c4da; }
  
  @keyframes spin {
    to { transform: rotate(360deg); }
  }

  @media (prefers-reduced-motion: reduce){ *{transition:none!important; animation:none!important;} }
`;
