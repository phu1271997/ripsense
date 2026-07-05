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
    background: "#060913",
    color: "#c6cdda",
    fontFamily: "'Plus Jakarta Sans', 'Inter', ui-sans-serif, system-ui, sans-serif",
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
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@700;900&display=swap');
  
  * { 
    box-sizing: border-box; 
    transition: all 0.22s cubic-bezier(0.4, 0, 0.2, 1);
  }
  
  body { 
    margin: 0; 
    background: #060913; 
    background-image: 
      radial-gradient(at 0% 0%, rgba(122, 162, 255, 0.08) 0px, transparent 50%),
      radial-gradient(at 100% 0%, rgba(199, 155, 255, 0.06) 0px, transparent 50%),
      radial-gradient(at 50% 100%, rgba(61, 220, 151, 0.03) 0px, transparent 50%);
    background-attachment: fixed;
  }
  
  /* UI/UX Micro-animations & Interactive Styles */
  .t-row-hover {
    cursor: pointer;
  }
  .t-row-hover:hover {
    background: rgba(122, 162, 255, 0.04) !important;
    border-color: rgba(122, 162, 255, 0.2) !important;
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
  }
  
  .btn-hover {
    will-change: transform, box-shadow;
  }
  .btn-hover:hover:not(:disabled) {
    transform: translateY(-2px);
    filter: brightness(1.15);
    box-shadow: 0 8px 24px rgba(122, 162, 255, 0.35) !important;
  }
  .btn-hover:active:not(:disabled) {
    transform: translateY(0px);
  }
  
  .chip-hover:hover {
    border-color: rgba(122, 162, 255, 0.4) !important;
    background: rgba(122, 162, 255, 0.06) !important;
    color: #f2f5fb !important;
  }
  
  .card-hover {
    will-change: transform, box-shadow;
  }
  .card-hover:hover {
    transform: translateY(-6px);
    border-color: rgba(122, 162, 255, 0.25) !important;
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4), 0 0 25px rgba(122, 162, 255, 0.08) !important;
  }
  
  .input-glow:focus {
    border-color: #7aa2ff !important;
    box-shadow: 0 0 0 4px rgba(122, 162, 255, 0.15) !important;
    background: #111a2e !important;
  }
  
  button:focus-visible { outline: 2px solid #7aa2ff; outline-offset: 2px; }
  code { background:#111826; border:1px solid #222c3f; border-radius:5px; padding:1px 5px; font-size:.88em; color:#b9c4da; }
  
  @keyframes spin {
    to { transform: rotate(360deg); }
  }

  @media (prefers-reduced-motion: reduce){ 
    * { transition: none !important; animation: none !important; } 
  }
`;
