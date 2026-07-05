# RipSense — AI Pack EV Advisor for Collectors

> **Tagline:** *"Before you rip, know your odds."*

RipSense is an educational decision-support tool designed for collectors navigating the **Renaiss Protocol** gacha card ecosystem. By fetching real gacha pack data and recent open-history statistics from the **Renaiss CLI** and the **Renaiss Index API**, RipSense helps users compare expected returns and variance side-by-side to avoid impulse spending.

---

## 🚀 Key Features

1. **Ecosystem Pack Comparison:** Matches gacha packs (e.g. OMEGA, Eden Pack, RenaCrypt) by price, expected value, house edge, and variance.
2. **Empirical Variance Tracking:** Analyzes real history pulls to calculate the *coefficient of variation* (standard deviation divided by mean) to establish a variance risk indicator (Low, Medium, High, Extreme).
3. **Card Lookup & Oracle Search:** Directly queries the Renaiss Index API for real-time Fair Market Value (FMV), confidence tiers, and last sale history.
4. **Secure AI Verdicts:** Utilizes Claude 3.5 Sonnet via a secure Serverless API proxy to write honest, clear verdicts detailing which packs suit different collector goals.
5. **Robust Safety & Disclaimer First:** Educational only, completely non-custodial, no private keys or logins required. Explicitly warns users that past returns do not guarantee future pulls.

---

## 🛠️ Mathematical Framework

RipSense runs transparent, client-side deterministic calculations:

### 1. expected Value (EV)
$$\text{Expected Value (EV)} = \frac{\text{expectedValueInUsd (from API in cents)}}{100}$$

### 2. House Edge
$$\text{House Edge (\%)} = \frac{\text{Price} - \text{EV}}{\text{Price}} \times 100$$
*A negative house edge means the average expected card value is higher than the pack price (favorable gacha pool).*

### 3. Empirical Coefficient of Variation (Variance Signal)
$$\text{Mean} (\mu) = \frac{\sum \text{FMV}_i}{N}$$
$$\text{Variance} (\sigma^2) = \frac{\sum (\text{FMV}_i - \mu)^2}{N}$$
$$\text{CV} = \frac{\sqrt{\sigma^2}}{\mu}$$
- $\text{CV} < 0.6$: **Low Variance**
- $0.6 \le \text{CV} < 1.5$: **Medium Variance**
- $1.5 \le \text{CV} < 3.0$: **High Variance** (exotic hits carry the average)
- $\text{CV} \ge 3.0$: **Extreme Variance**

---

## 💻 Tech Stack

- **Frontend:** React, Recharts (Vite scaffolding)
- **Backend Proxy:** Vercel/Netlify Serverless functions (Node.js)
- **API integrations:**
  - **Renaiss CLI API** (`https://api.renaiss.xyz`)
  - **Renaiss Index API** (`https://api.renaissos.com`)

---

## 📦 How to Run Locally

### 1. Install Dependencies
```bash
npm install
```

### 2. Run in Development Mode
To run just the frontend with offline fallbacks:
```bash
npm run dev
```

To run both frontend and Serverless Functions locally (requires Vercel CLI):
```bash
# Set your local env
export ANTHROPIC_API_KEY="your-api-key"

# Run dev server
vercel dev
```

### 3. Build for Production
```bash
npm run build
```

---

## 🌐 How to Deploy

1. Import this repository into Vercel or Netlify.
2. In your hosting environment settings, add the environment variable:
   - Name: `ANTHROPIC_API_KEY`
   - Value: `your_claude_api_key_here` (obtained from console.anthropic.com)
3. Deploy the application! The serverless function under `/api/verdict` is automatically detected and configured.

---

## ⚖️ Safety & Data Disclaimers

- **Educational Purposes Only:** RipSense is not a financial or investment advisor.
- **Experimental & Beta Data:** All pricing data is obtained from experimental beta APIs of the Renaiss CLI and Index API. Results should be treated as estimations, not verified market facts.
- **Variance Warning:** Gacha draws are inherently random; EV is an mathematical average, and most individual pulls yield values below the average cost.
- **Zero-Wallet Integration:** This application does not connect to any cryptocurrency wallet, sign transactions, or require private keys.
