# RipSense — Project Context & Source Code

This document provides the complete context and exact source code of the **RipSense** web application for evaluation, review, and deployment.

---

## 📂 Project Structure

```text
/
├── package.json
├── vite.config.js
├── index.html
├── README.md
├── api/
│   └── verdict.js (Serverless API Proxy)
└── src/
    ├── main.jsx
    ├── index.css
    ├── App.jsx (Tab Router Shell)
    └── components/
        ├── RipSense.jsx (Pack Compare Main Dashboard)
        └── CardLookup.jsx (Fair Market Value Lookup Tab)
```

---

## 📦 Dependencies (`package.json`)

```json
{
  "name": "ripsense",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "lint": "oxlint",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^19.2.7",
    "react-dom": "^19.2.7",
    "react-is": "^19.0.0",
    "recharts": "^2.15.0"
  },
  "devDependencies": {
    "@types/react": "^19.2.17",
    "@types/react-dom": "^19.2.3",
    "@vitejs/plugin-react": "^6.0.3",
    "oxlint": "^1.71.0",
    "vite": "^8.1.1"
  }
}
```

---

## 💻 Source Code

### 1. App Router (`src/App.jsx`)
```javascript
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
```

---

### 2. Pack Compare (`src/components/RipSense.jsx`)
```javascript
import React, { useState, useMemo } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  Cell, ReferenceLine,
} from "recharts";

/**
 * RipSense — Pack Compare
 * AI Pack EV Advisor for Renaiss collectors.
 */

const SNAPSHOT = {
  capturedAt: "2026-07-05 21:55 (UTC+8)",
  isMock: false,
  cardPacks: [
    {
      slug: "eden-pack",
      name: "Eden Pack",
      packType: "perpetual",
      stage: "active",
      description: "Collectors, enter Eden.\n\nIntroducing the Eden Pack – a new Infinite Gacha release inspired by rare treasures, legendary pulls, and the thrill of finding paradise at sea.\n\nEach draw is sealed with blockchain-level fairness.\nEvery card inside is encrypted, its authenticity anchored by Merkle proofs and zero-knowledge validation – ensuring that what you draw is truly random, transparent, and verifiable on-chain.\n\nAn Infinite Gacha release.\nWith BGS Black Label 10 cards entering the pool.\nVault-secured custody.\nLive, verifiable, on-chain.\n\nEnter Eden.\nReveal the treasure.",
      author: "Renaiss x Logoman",
      priceInUsdt: "150000000000000000000",
      expectedValueInUsd: "15500",
      featuredCardFmvInUsd: "443400",
      recentOpenedPacks: [
        { collectibleTokenId: "18434868823121178900203769724658958939887417162605526632194207838153800529326", tier: "bloom", fmv: "26600", pulledAtTimestamp: 1783256007 },
        { collectibleTokenId: "66997704734195066693973256377743687363135302486744751336526003468150784789256", tier: "thorn", fmv: "4600", pulledAtTimestamp: 1783251684 },
        { collectibleTokenId: "6507462005022223006412565357585307504326595762244956991428173779780224396682", tier: "thorn", fmv: "5200", pulledAtTimestamp: 1783248563 },
        { collectibleTokenId: "82941434026401614044277622737854567467098252465234496432736054500645047661340", tier: "thorn", fmv: "4100", pulledAtTimestamp: 1783248336 },
        { collectibleTokenId: "14270184115091190916681630690830115495457978482040318454121125327246641451851", tier: "bloom", fmv: "21200", pulledAtTimestamp: 1783248186 },
        { collectibleTokenId: "9802909969898024897881335672550101722005033705117566954843504207183985762295", tier: "bloom", fmv: "26600", pulledAtTimestamp: 1783207665 },
        { collectibleTokenId: "60715734665063237910152786066441744098790196547810133463034765139819906991745", tier: "bloom", fmv: "148500", pulledAtTimestamp: 1783197120 },
        { collectibleTokenId: "91064929629482950795204351932645861795380132838743718249948687755139740773928", tier: "thorn", fmv: "4400", pulledAtTimestamp: 1783197085 },
        { collectibleTokenId: "50188759459175966285356579890210928253963340718354653557334190383652801938907", tier: "thorn", fmv: "4000", pulledAtTimestamp: 1783197046 },
        { collectibleTokenId: "2846926059050046999185012616634303763185203200380628677579472627048297246897", tier: "thorn", fmv: "4000", pulledAtTimestamp: 1783196979 },
        { collectibleTokenId: "106955834093893840559714988082743413723974284497918128172090228652728176443901", tier: "thorn", fmv: "7300", pulledAtTimestamp: 1783174677 },
        { collectibleTokenId: "44516527610979857696191066359291625237243176061005276064403850717144138753882", tier: "thorn", fmv: "6100", pulledAtTimestamp: 1783161080 },
        { collectibleTokenId: "102114966185441001663519162187976093311886801942532438568137509054772143214433", tier: "bloom", fmv: "28300", pulledAtTimestamp: 1783160360 },
        { collectibleTokenId: "113933655146147378535375657786381275997128385164251208636662428292941957412160", tier: "thorn", fmv: "4000", pulledAtTimestamp: 1783147327 },
        { collectibleTokenId: "5649865307380757458418272009103693398356437894381346767245605834521844379006", tier: "bloom", fmv: "25400", pulledAtTimestamp: 1783134929 },
        { collectibleTokenId: "13300926318433118803548323126994811799445949202027797240795189289746116438022", tier: "thorn", fmv: "4000", pulledAtTimestamp: 1783134757 },
        { collectibleTokenId: "87617082942488489533979421656614432181368124988040562185236607149182871632935", tier: "thorn", fmv: "5700", pulledAtTimestamp: 1783134708 },
        { collectibleTokenId: "77288115759903206009082494378197989744939943436524868167409222227752014917976", tier: "thorn", fmv: "6000", pulledAtTimestamp: 1783134670 },
        { collectibleTokenId: "99864801764188054544770474115993297062508196447050751104901300665231075986689", tier: "thorn", fmv: "7100", pulledAtTimestamp: 1783131955 },
        { collectibleTokenId: "78154715996968101371865736525933583281054807955651571201666368433906426045903", tier: "bloom", fmv: "21200", pulledAtTimestamp: 1783131899 },
        { collectibleTokenId: "96969605211272538950644186735043806365046564606040420876180866880997034717858", tier: "thorn", fmv: "5600", pulledAtTimestamp: 1783110044 },
        { collectibleTokenId: "111653709265762149292156434838571844449342164787746300494819452308192832754977", tier: "bloom", fmv: "148500", pulledAtTimestamp: 1783086930 },
        { collectibleTokenId: "17914759642387875959160389800753684377247889708716322329717841154029812751133", tier: "thorn", fmv: "5000", pulledAtTimestamp: 1783086870 },
        { collectibleTokenId: "56070626722044313924196408699316504808625099381013116508575895165449036614785", tier: "bloom", fmv: "26600", pulledAtTimestamp: 1783086828 },
        { collectibleTokenId: "93713586194946202889974866841762134844968343323247302636940177694386423950309", tier: "thorn", fmv: "4400", pulledAtTimestamp: 1783086724 },
        { collectibleTokenId: "13649680934355810944063290522097959672242033119187314111705367015716397392953", tier: "thorn", fmv: "7900", pulledAtTimestamp: 1783084066 },
        { collectibleTokenId: "77921217608867290011207587018302614574855246083554861976511365317354621257857", tier: "bloom", fmv: "25400", pulledAtTimestamp: 1783083077 },
        { collectibleTokenId: "74210824482775983257335358739863987229249117471248885901327191253729897886591", tier: "thorn", fmv: "7200", pulledAtTimestamp: 1783073536 },
        { collectibleTokenId: "107148422648364558861604946513768317350883788142294773300210147359146086338351", tier: "bloom", fmv: "26600", pulledAtTimestamp: 1783072486 },
        { collectibleTokenId: "23038325773913049463834483259847026550320558789179947482097715775953246356401", tier: "thorn", fmv: "5100", pulledAtTimestamp: 1783070600 }
      ]
    },
    {
      slug: "omega",
      name: "OMEGA",
      packType: "perpetual",
      stage: "active",
      description: "Pokémon Trainers, welcome to the infinite era.\nThis is Renaiss’ perpetual gacha - an always-on card machine with a continuously refreshed pool.\nEach pack is sealed with blockchain-level fairness.\nEvery card inside is encrypted, its authenticity anchored by Merkle proofs and zero-knowledge validation - ensuring that what you draw is truly random, transparent, and verifiable on-chain.\nCards flow in and out dynamically under an infinite supply model, with pricing and expected value aligned to real market conditions.\nReal graded cards.\nLive, verifiable, on-chain.",
      author: "Renaiss",
      priceInUsdt: "48000000000000000000",
      expectedValueInUsd: "5184",
      featuredCardFmvInUsd: "153200",
      recentOpenedPacks: [
        { collectibleTokenId: "29992656070067281402751664454747472070093193857011220444813363733828410427667", tier: "S", fmv: "92000", pulledAtTimestamp: 1783259271 },
        { collectibleTokenId: "63877728802592956597960294028443435141172019722248484783711532016908304801055", tier: "B", fmv: "6400", pulledAtTimestamp: 1783259244 },
        { collectibleTokenId: "71225434113926343138439251977697698433566519379050696343582870523984756684841", tier: "C", fmv: "2700", pulledAtTimestamp: 1783259210 },
        { collectibleTokenId: "95900175700565438203681838968333126409536444209969603754049557752182403826862", tier: "C", fmv: "4400", pulledAtTimestamp: 1783258935 },
        { collectibleTokenId: "65374099056214727754681618578723485411755636345164509493538608295078162600308", tier: "C", fmv: "4800", pulledAtTimestamp: 1783258914 },
        { collectibleTokenId: "59161358205486819241455581840796061676925897140633858596070607743919125527300", tier: "C", fmv: "4400", pulledAtTimestamp: 1783258891 },
        { collectibleTokenId: "56332589247836986520342086380522584880513837555731132177792665756464092689689", tier: "B", fmv: "6400", pulledAtTimestamp: 1783257790 },
        { collectibleTokenId: "110968794209051204853576217603080971224559040102737148317671468392367986742419", tier: "A", fmv: "11000", pulledAtTimestamp: 1783256826 },
        { collectibleTokenId: "8934072884535203196178065494588051913008981896340757812951759897637172772292", tier: "C", fmv: "5100", pulledAtTimestamp: 1783256826 },
        { collectibleTokenId: "94374886267694726993141080203347397688666451534586709323352190102929558810664", tier: "A", fmv: "10200", pulledAtTimestamp: 1783256826 },
        { collectibleTokenId: "87684825583989391410616990167485663444600918858392763013780212318911278677365", tier: "C", fmv: "4300", pulledAtTimestamp: 1783256826 },
        { collectibleTokenId: "102585623768553750709792852999359982344383970117986316201489911909146292682543", tier: "C", fmv: "4600", pulledAtTimestamp: 1783256826 },
        { collectibleTokenId: "40035065665278621646694032828830103301398511753132209885281652438374582251868", tier: "C", fmv: "2700", pulledAtTimestamp: 1783256220 },
        { collectibleTokenId: "219942032939320521303904784306224829556957449431744301110908546268412855698", tier: "C", fmv: "2700", pulledAtTimestamp: 1783255939 },
        { collectibleTokenId: "72358107900421610020972764671911088375149617589491071415734201824874566276852", tier: "B", fmv: "6100", pulledAtTimestamp: 1783255900 },
        { collectibleTokenId: "21644140348335016767712578140491708042711842738089798937780109275415460140836", tier: "C", fmv: "4900", pulledAtTimestamp: 1783255866 },
        { collectibleTokenId: "5432159956947471796277486275228571844757303696951491266758560084493732310459", tier: "C", fmv: "4100", pulledAtTimestamp: 1783255836 },
        { collectibleTokenId: "54329346985924276537535955204739791117292384973970765778027580294513654458251", tier: "C", fmv: "4900", pulledAtTimestamp: 1783255799 },
        { collectibleTokenId: "35949879951464070591466902326389463665240656710251999640025836269111183552025", tier: "C", fmv: "3800", pulledAtTimestamp: 1783255761 },
        { collectibleTokenId: "71590246175684874357791962210192405715659913307494808498012689512902908614417", tier: "C", fmv: "3000", pulledAtTimestamp: 1783254854 },
        { collectibleTokenId: "53117992691555649088905721800335627949153334813080543399939417866796704098536", tier: "C", fmv: "2700", pulledAtTimestamp: 1783253932 },
        { collectibleTokenId: "65504875902131479030447831062541390783817081000468672844577568315555114735155", tier: "C", fmv: "2700", pulledAtTimestamp: 1783253546 },
        { collectibleTokenId: "74626183111321935662553835398258192624974321436642883496916122678227666484251", tier: "C", fmv: "2700", pulledAtTimestamp: 1783251733 },
        { collectibleTokenId: "80535123234790977823279278602012275615749396577020418021368815694183907824135", tier: "C", fmv: "4900", pulledAtTimestamp: 1783251733 },
        { collectibleTokenId: "8574254615453606047400997369973168635013337649513692009977314208151440886700", tier: "C", fmv: "4400", pulledAtTimestamp: 1783251733 },
        { collectibleTokenId: "20893978680837772841083783241063837607309058093782992501748456914460908753479", tier: "B", fmv: "6300", pulledAtTimestamp: 1783251733 },
        { collectibleTokenId: "27615441359239899550112563830194187937119003033467216010203134410835901917853", tier: "C", fmv: "4400", pulledAtTimestamp: 1783251733 },
        { collectibleTokenId: "62456556101178578984910160098109657133524061604328622477611130050844498919236", tier: "C", fmv: "2700", pulledAtTimestamp: 1783251733 },
        { collectibleTokenId: "12148563179434803731601335902865501755070148820984462230013410142447214699041", tier: "S", fmv: "60200", pulledAtTimestamp: 1783251733 },
        { collectibleTokenId: "5737399215876906998608314166685429655939400899443822166785083842698365265012", tier: "C", fmv: "3600", pulledAtTimestamp: 1783251733 }
      ]
    },
    {
      slug: "renacrypt-pack",
      name: "RenaCrypt Pack",
      packType: "perpetual",
      stage: "active",
      description: "Collectors, welcome to Renacrypt.\n\nIntroducing the Renacrypt Pack — an always-on collaborative card engine by Renaiss × Collector Crypt.\n\nThis is not a limited drop.\nThis is a perpetual system.\n\nAn infinite card machine powered by a continuously refreshed vault-backed pool — where real graded collectibles circulate dynamically in and out under live market alignment.\nEach pack is sealed with blockchain-level fairness.\n\nEvery card is encrypted, with its provenance anchored by Merkle proofs and zero-knowledge validation — ensuring that every pull is provably random, fully transparent, and verifiable on-chain.\n\nNo artificial scarcity.\nNo hidden mechanics.\n\nSupply flows.\nMarket aligns.\nFairness remains absolute.\n\nReal graded cards.\nVault-secured custody.\nLive, verifiable, on-chain.\n\nRenacrypt is where the machine never sleeps.\n\nPull anytime.",
      author: "Renaiss x CC",
      priceInUsdt: "88000000000000000000",
      expectedValueInUsd: "9500",
      featuredCardFmvInUsd: "241500",
      recentOpenedPacks: [
        { collectibleTokenId: "15112094058594607158279436262063190010375850078215279162072371114271229520458", tier: "uncommon", fmv: "10350", pulledAtTimestamp: 1783261008 },
        { collectibleTokenId: "37814435308804899039611865419260944859099342703388444320710530288304573912288", tier: "common", fmv: "7350", pulledAtTimestamp: 1783259761 },
        { collectibleTokenId: "4043040492681356462658169002476189803361967862344862910021852378420425156233", tier: "common", fmv: "5750", pulledAtTimestamp: 1783259761 },
        { collectibleTokenId: "47083131658103682046118454890208305042733091636028868801845376593824239212039", tier: "common", fmv: "5635", pulledAtTimestamp: 1783259761 },
        { collectibleTokenId: "26657043311553583694893698009517337214663101914791726352104203977327276310024", tier: "common", fmv: "6930", pulledAtTimestamp: 1783259761 },
        { collectibleTokenId: "74958149879611548374228123629906660459453039366101782515046077986866474914324", tier: "common", fmv: "7245", pulledAtTimestamp: 1783259761 },
        { collectibleTokenId: "29673164470337114072063140943038072022645865885371695202349573236880091695326", tier: "common", fmv: "6825", pulledAtTimestamp: 1783259727 },
        { collectibleTokenId: "103588956498723034165328932720310797334233003352795093865431855333523900984765", tier: "common", fmv: "5460", pulledAtTimestamp: 1783259658 },
        { collectibleTokenId: "104583547472806544368765219346086730866943884081633537363019348162022378315455", tier: "rare", fmv: "19950", pulledAtTimestamp: 1783259658 },
        { collectibleTokenId: "22337744043840479479005365559612435846469325790717486549320143610655908600758", tier: "common", fmv: "5290", pulledAtTimestamp: 1783259658 },
        { collectibleTokenId: "102257937331049052669910633215207003619032853161104261938216051039022767881700", tier: "uncommon", fmv: "9315", pulledAtTimestamp: 1783259658 },
        { collectibleTokenId: "22238280728968898058611030099886822316730395157817474962945201572362051788337", tier: "uncommon", fmv: "10120", pulledAtTimestamp: 1783259658 },
        { collectibleTokenId: "56783905366141064451177622205023235968080787777861646347186824971972248554965", tier: "common", fmv: "5250", pulledAtTimestamp: 1783259644 },
        { collectibleTokenId: "68247776927111624259713698445375610228888411477559269359266445696432944747012", tier: "common", fmv: "5880", pulledAtTimestamp: 1783259566 },
        { collectibleTokenId: "71689623703373297396633990349586731772437734801337712239671912315594489346115", tier: "common", fmv: "5750", pulledAtTimestamp: 1783259546 },
        { collectibleTokenId: "2736288987033349498878933548780160487814984054566690265468625019911190270122", tier: "common", fmv: "5832", pulledAtTimestamp: 1783259515 },
        { collectibleTokenId: "56267504800792228445315407120883564034507250132971321831533984622906147493195", tier: "common", fmv: "7475", pulledAtTimestamp: 1783259477 },
        { collectibleTokenId: "42506822893289143578891990627808936684584382970670402480671158017106400801239", tier: "common", fmv: "7020", pulledAtTimestamp: 1783259446 },
        { collectibleTokenId: "37472066403887304626970622014821651786582569579419011152720296712084096833727", tier: "common", fmv: "5750", pulledAtTimestamp: 1783259411 },
        { collectibleTokenId: "45916823877077571446272961317525013404812779087025288113310738202836414453121", tier: "common", fmv: "6555", pulledAtTimestamp: 1783259378 },
        { collectibleTokenId: "79981110585953123476928477060431023836326188259101454122625671913834613297956", tier: "common", fmv: "8625", pulledAtTimestamp: 1783259348 },
        { collectibleTokenId: "98136800165203710966361668442562253381190896648867574868071678630822413659610", tier: "uncommon", fmv: "9135", pulledAtTimestamp: 1783259161 },
        { collectibleTokenId: "35591839650057729399455337111597978093620850920435205732155564330800782837243", tier: "common", fmv: "7128", pulledAtTimestamp: 1783259087 },
        { collectibleTokenId: "41519752558188433530812513884402614924451596772491810967348223850432340918587", tier: "common", fmv: "6090", pulledAtTimestamp: 1783259026 },
        { collectibleTokenId: "106874025606038455164648995049773891112637158182253093195080948753362062306712", tier: "uncommon", fmv: "10100", pulledAtTimestamp: 1783247841 },
        { collectibleTokenId: "71566256879935193024829601691634440043980129179924184888566098301652592073146", tier: "uncommon", fmv: "10710", pulledAtTimestamp: 1783247328 },
        { collectibleTokenId: "62095671781775756428470622522970260688725282012404393271438045364213420908090", tier: "common", fmv: "5750", pulledAtTimestamp: 1783246846 },
        { collectibleTokenId: "5934224951973359496388565345741603726492656841613733921350701345519492670628", tier: "uncommon", fmv: "10395", pulledAtTimestamp: 1783241356 },
        { collectibleTokenId: "20420342691546762682520612429284448280261270718243848672099878077544531331876", tier: "uncommon", fmv: "10350", pulledAtTimestamp: 1783230019 },
        { collectibleTokenId: "103679155990597334472810644645008775815503434307488083904556575199282009173282", tier: "rare", fmv: "19700", pulledAtTimestamp: 1783230019 }
      ]
    }
  ]
};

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

function analysePack(pack) {
  const price = usdtToNumber(pack.priceInUsdt);
  const ev = centsToNumber(pack.expectedValueInUsd);
  const featured = centsToNumber(pack.featuredCardFmvInUsd);

  const edgePct = price != null && ev != null ? ((price - ev) / price) * 100 : null;
  const evRatio = price != null && ev != null && price > 0 ? ev / price : null;

  const pulls = (pack.recentOpenedPacks || [])
    .map((p) => centsToNumber(p.fmv))
    .filter((v) => v != null);
  let cov = null, spread = null, sampleN = pulls.length, meanPull = null;
  if (pulls.length >= 2) {
    const mean = pulls.reduce((a, b) => a + b, 0) / pulls.length;
    meanPull = mean;
    const variance = pulls.reduce((a, b) => a + (b - mean) ** 2, 0) / pulls.length;
    const sd = Math.sqrt(variance);
    cov = mean > 0 ? sd / mean : null;
    spread = { min: Math.min(...pulls), max: Math.max(...pulls) };
  }

  const tierCounts = {};
  (pack.recentOpenedPacks || []).forEach((p) => {
    const t = (p.tier || "?").toUpperCase();
    tierCounts[t] = (tierCounts[t] || 0) + 1;
  });

  return { price, ev, featured, edgePct, evRatio, cov, spread, sampleN, meanPull, tierCounts };
}

function varianceBand(cov) {
  if (cov == null) return { label: "Unknown", level: 0 };
  if (cov < 0.6) return { label: "Low", level: 1 };
  if (cov < 1.5) return { label: "Medium", level: 2 };
  if (cov < 3) return { label: "High", level: 3 };
  return { label: "Extreme", level: 4 };
}

function localVerdict(a) {
  if (a.edgePct == null) {
    return { call: "No data", tone: "muted",
      line: "This pack is missing price or expected-value data, so its economics can't be judged yet." };
  }
  const band = varianceBand(a.cov);
  const edge = a.edgePct;

  let call, tone, why;
  if (edge <= 0) {
    call = "EV above price"; tone = "neutral";
    why = "the pack's expected value is currently higher than its price on paper — but that value is unrealised FMV, not cash, and only shows up if you resell (minus fees, spread and time)";
  } else if (edge <= 10) {
    call = "Slim house edge"; tone = "warn";
    why = "the pack keeps only a small slice of your stake on average";
  } else if (edge <= 20) {
    call = "Rip for fun only"; tone = "warn";
    why = "you lose a moderate slice on average";
  } else {
    call = "Steep house edge"; tone = "bad";
    why = "the pack keeps a large slice of your stake on average";
  }

  const varSentence =
    band.level >= 3
      ? ` Recent pulls swing wildly (${band.label.toLowerCase()} variance) — most rips land well below the average while a few rare pulls carry it, so a typical rip still loses.`
      : band.level === 2
      ? ` Recent pulls show medium variance — outcomes cluster but occasional big pulls skew the average upward.`
      : band.level === 1
      ? ` Recent pulls are relatively tight (low variance), so results stay close to the average.`
      : "";

  const line =
    `At ${fmtUsd2(a.price)} the estimated EV is ${fmtUsd2(a.ev)} (${fmtPct(-edge)} vs price).` +
    ` ${why.charAt(0).toUpperCase() + why.slice(1)}.` +
    varSentence +
    ` A positive EV is not a reason to rip: treat any pull as paying to play, not an investment.`;
  return { call, tone, line };
}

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
    "You are NOT a financial or investment advisor and must NEVER frame a rip as an investment, a profit opportunity, or a 'buy'. " +
    "You are given real (beta) pack economics. Some packs may currently show a negative house edge (expected value above price). " +
    "If so, you MUST explain clearly why this is NOT a reason to rip: (1) the EV is unrealised fair-market value, not cash, and realising it requires reselling minus fees, spread and time; " +
    "(2) it is inflated by rare high-value pulls, so the typical rip still loses; (3) the data is beta and may be stale. " +
    "Compare the packs descriptively (which has the highest EV-to-price ratio, which has the highest variance), " +
    "then give honest guidance for a fun-ripper vs a specific-card chaser, always emphasising that most rips lose. " +
    "Keep it under 140 words. End with one short caveat line: educational only, not financial advice.";

  const res = await fetch("/api/verdict", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ system, table }),
  });

  if (!res.ok) {
    throw new Error("Proxy error call failed");
  }
  const data = await res.json();
  const text = (data.content || []).filter((b) => b.type === "text").map((b) => b.text).join("\n").trim();
  if (!text) throw new Error("empty response");
  return text;
}

const toneColor = {
  good: "#3ddc97", warn: "#f5b544", bad: "#ff6b6b", muted: "#8a93a6",
  neutral: "#7aa2ff", // blue = descriptive, NOT a safety-green "go" signal
};

function EdgeBar({ edgePct }) {
  if (edgePct == null) return <div style={{ height: 8 }} />;
  const clamped = Math.max(-30, Math.min(60, edgePct));
  const pctWidth = ((clamped + 30) / 90) * 100;
  const color = edgePct <= 0 ? toneColor.neutral : edgePct <= 15 ? toneColor.warn : toneColor.bad;
  return (
    <div style={{ position: "relative", height: 10, borderRadius: 6, background: "#1b2130", overflow: "hidden" }}>
      <div style={{ position: "absolute", left: `${(30 / 90) * 100}%`, top: 0, bottom: 0, width: 1, background: "#3a4456" }} />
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

export default function RipSense() {
  const [sortKey, setSortKey] = useState("edge");
  const [selected, setSelected] = useState(null);
  const [aiText, setAiText] = useState(null);
  const [aiState, setAiState] = useState("idle");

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
      : r.a.edgePct <= 0 ? toneColor.neutral
      : r.a.edgePct <= 15 ? toneColor.warn : toneColor.bad,
  }));

  async function runAi() {
    setAiState("loading"); setAiText(null);
    try {
      const text = await claudeVerdict(rows, SNAPSHOT.isMock);
      setAiText(text); setAiState("done");
    } catch (err) {
      console.warn("Anthropic API proxy call failed, using deterministic local verdict engine instead.", err);
      const ranked = [...rows].filter((r) => r.a.edgePct != null).sort((x, y) => x.a.edgePct - y.a.edgePct);
      const topRatio = ranked[0];
      const spiciest = [...rows].sort((x, y) => varianceBand(y.a.cov).level - varianceBand(x.a.cov).level)[0];
      const txt =
        `Local deterministic read (Claude API not reachable): ` +
        `${topRatio?.pack.name} has the highest expected-value-to-price ratio right now (${fmtPct(-topRatio.a.edgePct)} vs price). ` +
        `That EV is unrealised FMV, not cash — realising it means reselling, minus fees and time — and it is dragged upward by rare high-value pulls. ` +
        `${spiciest?.pack.name} swings the hardest (${varianceBand(spiciest?.a.cov).label.toLowerCase()} variance): most individual pulls land well below average. ` +
        `Whatever you pick, treat gacha as entertainment you pay for, never as an investment or a way to profit.`;
      setAiText(txt); setAiState("error");
    }
  }

  const selRow = selected ? rows.find((r) => r.pack.slug === selected) : null;

  return (
    <div style={S.container}>
      <header style={S.header}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 14, flexWrap: "wrap" }}>
          <span style={S.wordmark}>RipSense</span>
          <span style={S.tagline}>Before you rip, know your odds.</span>
        </div>
        <div style={S.sub}>
          Pack Compare — expected value, house edge, and variance for every active Renaiss gacha pack, side by side.
        </div>
      </header>

      <div style={S.riskBanner}>
        A positive EV means the pool's fair-market value is above the pack price on paper — it is not a profit forecast.
        Realising that value means reselling (minus fees and time), and rare pulls inflate the average, so most individual rips lose.
        RipSense is educational and not financial advice.
      </div>

      {best && (
        <section style={S.verdictStrip}>
          <div style={{ fontSize: 13, color: "#9aa4b8", letterSpacing: ".08em", textTransform: "uppercase" }}>
            Highest EV-to-price ratio
          </div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 12, flexWrap: "wrap" }}>
            <span style={{ fontSize: 30, fontWeight: 800, color: "#f2f5fb" }}>{best.pack.name}</span>
            <span style={{ fontSize: 16, color: toneColor.neutral, fontWeight: 700 }}>
              EV {fmtPct(best.a.edgePct)} vs price
            </span>
            <span style={{ fontSize: 14, color: "#9aa4b8" }}>
              — on paper only. Unrealised FMV, high variance, most rips still lose. Not investment advice.
            </span>
          </div>
        </section>
      )}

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

      {aiText && (
        <section style={S.aiCard}>
          <div style={S.aiHead}>
            <span style={{ fontWeight: 700, color: "#f2f5fb" }}>RipSense verdict</span>
            <span style={{
              fontSize: 11, padding: "2px 8px", borderRadius: 20,
              background: aiState === "done" ? "rgba(61,220,151,.14)" : "rgba(245,181,68,.14)",
              color: aiState === "done" ? toneColor.good : toneColor.warn,
            }}>
              {aiState === "done" ? "Claude 3.5 Sonnet" : "local read"}
            </span>
          </div>
          <p style={S.aiBody}>{aiText}</p>
          <p style={S.aiFoot}>Educational decision support — not investment advice. Numbers derive from the sources labelled below.</p>
        </section>
      )}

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
          const isBest = best && r.pack.slug === best.pack.slug;
          return (
            <div key={r.pack.slug} style={{ ...S.tRow, ...(isBest ? S.tRowBest : {}) }}>
              <div style={{ ...S.tCell, flex: "2 1 180px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontWeight: 700, color: "#f2f5fb", fontSize: 16 }}>{r.pack.name}</span>
                  {isBest && <span style={S.bestTag}>top EV ratio</span>}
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
                      : r.a.edgePct <= 0 ? toneColor.neutral
                      : r.a.edgePct <= 15 ? toneColor.warn : toneColor.bad,
                  }}>{fmtPct(r.a.edgePct)}</span>
                  <span style={{ fontSize: 11, color: "#6f7890" }}>
                    {r.a.edgePct != null && r.a.edgePct <= 0 ? "EV above price" : "keeps of stake"}
                  </span>
                </div>
                <EdgeBar edgePct={r.a.edgePct} />
              </div>

              <div style={{ ...S.tCell, flex: "1.4 1 130px" }}>
                <VarianceDots cov={r.a.cov} />
                <div style={{ fontSize: 11, color: "#6f7890", marginTop: 3 }}>
                  {r.a.sampleN} recent pulls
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
              color={selRow.a.edgePct == null ? undefined : selRow.a.edgePct <= 0 ? toneColor.neutral : selRow.a.edgePct <= 15 ? toneColor.warn : toneColor.bad} />
            <Stat label="Featured card FMV" value={fmtUsd(selRow.a.featured)} />
            <Stat label="Avg recent pull" value={fmtUsd(selRow.a.meanPull)} />
            <Stat label="Pull range" value={selRow.a.spread ? `${fmtUsd(selRow.a.spread.min)} – ${fmtUsd(selRow.a.spread.max)}` : "—"} />
          </div>

          <div style={{ marginTop: 4 }}>
            <div style={S.drawerLabel}>Observed tier frequency — recent pulls (empirical, not published odds)</div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 8 }}>
              {Object.entries(selRow.a.tierCounts).sort().map(([tier, n]) => (
                <span key={tier} style={S.tierPill}>
                  <b style={{ color: "#f2f5fb" }}>{tier}</b>
                  <span style={{ color: "#9aa4b8", marginLeft: 6 }}>
                    {n} pulls · {((n / selRow.a.sampleN) * 100).toFixed(0)}%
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

      <section style={S.chartWrap}>
        <div style={S.drawerLabel}>House edge by pack — lower/negative is friendlier to you</div>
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
          Bars below the green dashed line indicate negative house edge (the pack has positive expected value for the collector).
        </p>
      </section>

      <section style={S.methodWrap}>
        <div style={S.drawerLabel}>How the numbers are built</div>
        <div style={S.methodGrid}>
          <Method n="Price" body="pack.priceInUsdt, decoded from 1e18 wei to USDT." />
          <Method n="Expected value" body="pack.expectedValueInUsd, the platform's own EV in USD cents." />
          <Method n="House edge" body="(price − EV) ÷ price. The average share of your stake the pack keeps. Negative means players have the advantage on average." />
          <Method n="Variance" body="Coefficient of variation of recent pull FMVs — how wildly outcomes swing." />
        </div>
      </section>

      <footer style={S.footer}>
        <div style={S.safetyRow}>
          <span style={S.safetyDot}>Educational only</span>
          <span style={S.safetyDot}>Not investment advice</span>
          <span style={S.safetyDot}>No wallet · no login · no private keys</span>
          <span style={S.safetyDot}>Sources labelled</span>
        </div>
        <p style={S.footNote}>
          Data source: Renaiss CLI (<code>api.renaiss.xyz</code> /v0/packs) — live snapshot captured at{" "}
          <b style={{ color: toneColor.good }}>{SNAPSHOT.capturedAt}</b>. Renaiss CLI and Index API are in beta;
          outputs may be incomplete or delayed and should be treated as experimental references, not verified market facts.
          RipSense turns published pack economics into a clearer decision — it does not predict pulls or guarantee value.
        </p>
      </footer>
    </div>
  );
}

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

const S = {
  container: {
    padding: "16px 0",
  },
  header: { marginBottom: 24 },
  riskBanner: {
    background: "rgba(122,162,255,.06)", border: "1px solid rgba(122,162,255,.22)",
    color: "#aeb9d4", padding: "12px 16px", borderRadius: 12, fontSize: 12.5,
    lineHeight: 1.55, marginBottom: 20,
  },
  wordmark: { fontSize: 34, fontWeight: 900, letterSpacing: "-.02em", color: "#f2f5fb", fontFamily: "'Space Grotesk', 'Inter', sans-serif" },
  tagline: { fontSize: 15, color: "#7aa2ff", fontStyle: "italic" },
  sub: { marginTop: 10, fontSize: 15, color: "#9aa4b8", maxWidth: 620, lineHeight: 1.55 },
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
  bestTag: { fontSize: 10, textTransform: "uppercase", letterSpacing: ".05em", color: "#0b0f18", background: toneColor.neutral, padding: "2px 7px", borderRadius: 20, fontWeight: 800 },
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
  safetyDot: { fontSize: 12, color: "#8ff0c4", background: "rgba(61,220,151,.07)", border: "1px solid rgba(61,220,151,.2)", padding: "4px 10px", borderRadius: 20 },
  safetyRow: { display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 12 },
  footNote: { fontSize: 12.5, color: "#6f7890", lineHeight: 1.6, marginTop: 0, marginBottom: 10 },
};
```

---

### 3. Card Oracle Lookup (`src/components/CardLookup.jsx`)
```javascript
import React, { useState, useRef } from "react";

const formatDate = (isoString) => {
  if (!isoString) return "—";
  try {
    const d = new Date(isoString);
    return d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
  } catch {
    return isoString;
  }
};

const fmtUsd = (cents) => {
  if (cents == null) return "—";
  return (cents / 100).toLocaleString("en-US", { style: "currency", currency: "USD" });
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
          disabled={loading}
        />
        <button type="submit" style={S.searchBtn} disabled={loading || !query.trim()}>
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
            <div key={card.href || idx} style={S.card}>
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
  container: { padding: "16px 0" },
  header: { marginBottom: 20 },
  title: { fontSize: 24, fontWeight: 800, color: "#f2f5fb", margin: 0 },
  subtitle: { fontSize: 14, color: "#9aa4b8", marginTop: 6, lineHeight: 1.5 },
  banner: {
    background: "rgba(245,181,68,.08)", border: "1px solid rgba(245,181,68,.2)",
    padding: "12px 16px", borderRadius: 12, fontSize: 12.5, color: "#e6c280", marginBottom: 20,
    display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8,
  },
  warningIcon: { fontSize: 16 },
  requestCount: { background: "#1e293b", padding: "2px 8px", borderRadius: 20, fontSize: 11, color: "#cbd5e1" },
  searchForm: { display: "flex", gap: 10, marginBottom: 20 },
  searchInput: {
    flex: 1, background: "#0f1626", border: "1px solid #223054", borderRadius: 12,
    padding: "12px 16px", color: "#f2f5fb", fontSize: 14.5, outline: "none",
  },
  searchBtn: {
    background: "linear-gradient(180deg,#7aa2ff,#5b83f0)", color: "#0b0f18", border: "none",
    padding: "0 24px", borderRadius: 12, fontSize: 14, fontWeight: 800, cursor: "pointer",
  },
  errorCard: {
    background: "rgba(255,107,107,.1)", border: "1px solid rgba(255,107,107,.25)",
    color: "#ff6b6b", padding: "14px 16px", borderRadius: 12, fontSize: 14, marginBottom: 20,
  },
  loadingContainer: { display: "flex", flexDirection: "column", alignItems: "center", gap: 12, padding: "40px 0" },
  spinner: {
    width: 28, height: 28, border: "3px solid #2a3145", borderTopColor: "#7aa2ff",
    borderRadius: "50%", animation: "spin 1s linear infinite",
  },
  resultsGrid: {
    display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(310px, 1fr))",
    gap: 16, marginBottom: 20,
  },
  card: {
    background: "#0f1521", border: "1px solid #1c2434", borderRadius: 16,
    overflow: "hidden", display: "flex", flexDirection: "column",
    transition: "transform .2s ease, border-color .2s ease",
  },
  cardImgContainer: {
    height: 180, background: "#0b0f18", position: "relative", display: "flex",
    alignItems: "center", justifyContent: "center", borderBottom: "1px solid #1c2434",
    overflow: "hidden",
  },
  cardImg: { maxHeight: "90%", maxWidth: "90%", objectFit: "contain", borderRadius: 8 },
  cardImgPlaceholder: { color: "#6f7890", fontSize: 13 },
  gradeLabel: {
    position: "absolute", bottom: 8, right: 8, background: "#1b2942",
    border: "1px solid #3a5a80", color: "#7aa2ff", fontSize: 11.5,
    fontWeight: 700, padding: "2px 8px", borderRadius: 20,
  },
  cardContent: { padding: 16, display: "flex", flexDirection: "column", flex: 1 },
  cardHeader: { display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 8 },
  cardName: { fontSize: 16, fontWeight: 700, color: "#f2f5fb", margin: 0 },
  gameTag: { fontSize: 10, textTransform: "uppercase", letterSpacing: ".06em", color: "#c79bff" },
  cardSub: { fontSize: 12, color: "#6f7890", marginTop: 4 },
  pricingRow: {
    display: "flex", justifyContent: "space-between", alignItems: "center",
    background: "#0b111c", borderRadius: 12, padding: "10px 12px", margin: "14px 0",
  },
  statLabel: { fontSize: 11, color: "#6f7890", textTransform: "uppercase", letterSpacing: ".05em" },
  fmvVal: { fontSize: 18, fontWeight: 800, color: "#3ddc97", marginTop: 2 },
  metaGrid: { display: "flex", justifyContent: "space-between", fontSize: 12, borderTop: "1px solid #1c2434", paddingTop: 10 },
  emptyState: { textAlign: "center", padding: "40px 0", color: "#9aa4b8", fontSize: 14.5 },
  lookupFooter: { fontSize: 11.5, color: "#6f7890", marginTop: 12, borderTop: "1px solid #1c2434", paddingTop: 12 },
};
```

---

### 4. Vercel Serverless Function Proxy (`api/verdict.js`)
```javascript
export default async function handler(req, res) {
  if (req.method === "OPTIONS") {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
    return res.status(200).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { system, table } = req.body || {};
  if (!table) {
    return res.status(400).json({ error: "Missing gacha pack table data" });
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return res.status(500).json({
      error: "Anthropic API Key is not set on the server. Please configure ANTHROPIC_API_KEY in your hosting dashboard."
    });
  }

  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01"
      },
      body: JSON.stringify({
        model: "claude-3-5-sonnet-20241022",
        max_tokens: 1000,
        system,
        messages: [
          {
            role: "user",
            content: "Here are the packs as JSON. Give the comparison verdict.\n\n" + JSON.stringify(table, null, 2)
          }
        ]
      })
    });

    if (!response.ok) {
      const errText = await response.text();
      return res.status(response.status).json({ error: `Anthropic API error: ${errText}` });
    }

    const data = await response.json();
    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({ error: error.message || "Failed to contact Claude API" });
  }
}
```
