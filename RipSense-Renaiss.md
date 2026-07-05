# RipSense — Project Brief & Build Context

> **Mục đích của file này:** Đây là file ngữ cảnh (context) để import lại vào Claude sau này.
> Khi anh đưa file này vào, Claude cần hiểu đầy đủ: (1) bối cảnh cuộc thi, (2) hệ sinh thái Renaiss,
> (3) ý tưởng RipSense, (4) kiến trúc & scope build, để bắt tay vào code/hỗ trợ nộp bài ngay.
>
> **Người dùng (anh):** biết "vibe coding" nhưng không phải dev chuyên. Sẽ build cùng Claude + Antigravity.
> **Hạng mục dự thi:** AI (Category A).
> **Trạng thái:** Đã chốt ý tưởng = RipSense. Đã có idea summary 99 từ. Tiếp theo cần: scope build + code.

---

## PHẦN 1 — BỐI CẢNH CUỘC THI

### Renaiss Tech Hackathon Season 1 — AI, Game & Tool Sprint
- **Triết lý:** "Build tools, not decks." Không phải thi nội dung / pitch deck. Cần demo chạy được, prototype dùng được.
- **Nguồn:** Bài Medium chính thức của Renaiss Protocol (đăng 25/06/2026).

### Giải thưởng — Tổng $4,000 USDT
- Champion: **$2,000 USDT**
- Excellence Award: **$1,000 USDT** (có 2 giải Excellence)
- Thưởng thêm cho winners: Community Dev SBT, Tool Directory Listing, Limited Merch cho Top 3.
- Dự án thắng có thể được feature trên kênh Renaiss Lab / Renaiss Protocol / community.

### 3 hạng mục
1. **AI** — công cụ AI giúp collector/trader/operator hiểu & tương tác với thị trường collectible. (RipSense thuộc nhóm này — price analysis / collector assistant.)
2. **Tool** — dashboard, bot, CLI, data tools, market tracking, SBT/community ops helper.
3. **Game** — prototype card/board game, mini game, interactive showcase, mở rộng Vinci World.

### Timeline (giờ UTC+8)
| Mốc | Thời gian |
|---|---|
| Registration | 25–27 Jun, 11:59 PM |
| Kick-off (công bố participant + coaching booking) | 28 Jun |
| Coaching 1-1 với CTO Benjamin Tong (~30 phút, optional) | 2–3 Jul |
| Build Period | 4–11 Jul |
| Final Submission Deadline | 11 Jul |
| Judging | 12–14 Jul |
| Winner Announcement | 15 Jul |

### Đăng ký & kênh chính thức
- Form đăng ký: https://forms.gle/db9SMNGKMMbTDBLXA  (⚠️ đóng 27/6)
- X / Twitter: **Renaiss Lab @tastedotmd** (theo dõi để nhận update)
- Discord chính thức Renaiss (announcement)
- Website: https://www.renaiss.xyz/

### Tiêu chí chấm điểm (rất quan trọng — thiết kế sản phẩm bám sát 5 tiêu chí này)
1. **Usability** — Người ta dùng / test / chơi được thật không?
2. **Innovation** — Có cách tiếp cận mới cho AI/tool/game/collector experience không?
3. **Ecosystem relevance** — Có gắn tự nhiên với Renaiss / real-world collectibles / collector / community / data / market workflow không?
4. **Clarity** — Dễ hiểu, dễ giải thích không?
5. **Safety** — Nguồn data, output AI, ranh giới kỹ thuật có xử lý có trách nhiệm không?

### Builder notes / ranh giới (BẮT BUỘC tuân thủ)
- KHÔNG nộp ý tưởng PR thuần, campaign, content-only.
- KHÔNG dùng private user data, internal dashboard, secrets, tokens, luồng auth không an toàn.
- Public data & mock data ĐƯỢC phép — **nhưng phải gắn nhãn rõ ràng**.
- Output AI phải kèm **nguồn / giả định / caveat**.
- Tool để lộ private data hoặc trình bày output AI như "sự thật đã xác minh" mà không có ngữ cảnh → có thể bị loại.
- Thắng giải KHÔNG đồng nghĩa dự án thành sản phẩm chính thức của Renaiss.

---

## PHẦN 2 — HỆ SINH THÁI RENAISS (hiểu để build đúng)

**Renaiss là gì:** Hạ tầng thanh khoản RWA (Real-World Asset) cho **collectible vật lý thật**, chủ yếu **thẻ Pokémon graded PSA** (mở rộng One Piece, sports cards, TCG khác), xây trên **BNB Chain**.

**Số liệu nền (bối cảnh):**
- Gọi vốn seed $1.5M, dẫn dắt bởi YZi Labs (quỹ của Yi He – đồng sáng lập Binance); có Gate Ventures, Hash Global...
- Beta từ tháng 11/2025; ~$20M+ revenue trong ~6 tháng; 260,000+ users; mạnh ở Hàn Quốc, Đài Loan, Nhật, SEA.
- Chưa có token chính thức; có hệ thống Points + SBT.

**Cơ chế cốt lõi (RipSense xoay quanh phần Gacha + Valuation):**
- **Digital twin NFT:** mỗi thẻ vật lý graded → 1 NFT **ERC-721**; thẻ thật giữ trong vault custody; NFT giao dịch tự do on-chain.
- **RenaissOS:** biến vault & card shop độc lập thành node xác thực on-chain (multi-sig).
- **Gacha "Rip a Pack":** mở pack giá ~$48–$88. Công bằng nhờ **Merkle proofs + zero-knowledge validation** (provably fair). Mô hình "infinite gacha" — pool thẻ refresh liên tục, pricing/EV gắn với thị trường thật.
  - Ví dụ pack thật: **Omega** (rip $48), **Renacrypt** (rip $88, hợp tác Collector Crypt), **Eden**, **Bowtie** (limited).
  - Ví dụ tier (từ trang Omega): "tier C $20–$60, 83.20% chance" — pricing data lấy từ **ALT, eBay** và các nền tảng khác.
- **RWE Oracle:** tổng hợp dữ liệu giá từ thị trường global + custodian + sentiment → ra **FMV (Fair Market Value)** và **CMV (Current Market Value)**, chống thao túng.
- **Marketplace:** mua/bán/make offer thẻ NFT; mỗi thẻ có FMV, last sell, top offer, lịch sử transaction on-chain.
- **Sắp ra (Coming soon):** Lending, Borrowing, Auction, Leaderboard, Tokenize & redeem card (dùng thẻ làm collateral).

**Đối thủ tham chiếu:** Collector Crypt (CARDS, trên Solana) — cùng mô hình tokenize thẻ Pokémon + gacha + buyback. Renaiss là bản BNB Chain + custody network.

**Insight cho RipSense:** Gacha về bản chất là trò chơi xác suất có "house edge". Người chơi thiếu công cụ hiểu **EV, xác suất, variance, và định giá** → dễ mở pack theo cảm xúc và đốt tiền. Đây là khoảng trống mà AI lấp được — và lấp theo hướng **bảo vệ** người chơi (ăn điểm Safety mạnh).

---

## PHẦN 3 — Ý TƯỞNG: RipSense

### Tên & Tagline
- **Tên:** RipSense — AI Pack EV Advisor for Collectors
- **Tagline:** *"Before you rip, know your odds."*

### Idea Summary (bản 99 từ đã dùng để đăng ký — giữ nguyên)
> I want to build RipSense, an AI tool for Renaiss collectors deciding whether to rip a gacha pack. For any pack, it reads the published tier odds and card values, calculates expected value versus pack price, and runs a quick simulation showing the real spread of outcomes. Claude then gives a plain-language "rip or skip" verdict with honest risk framing. It solves a core problem in the collector economy: people open packs on impulse without understanding the math. RipSense makes pack economics transparent — an educational, decision-support tool, not investment advice — helping collectors spend informed and trust the ecosystem more.

### Vấn đề giải quyết
Người chơi mở gacha pack ($48–$88) theo cảm xúc, không hiểu phần toán đằng sau. Mỗi pack có tier odds + card values công khai, nhưng không có công cụ nào trả lời câu hỏi đơn giản: **"Pack này có đáng rip không?"** → collector hay overspend khi săn thẻ hiếm.

### Sản phẩm làm gì (4 bước core)
1. **Đọc tier structure** của 1 pack — xác suất và khoảng giá trị mỗi tier (vd Omega Tier C: $20–$60, 83.2%).
2. **Tính Expected Value (EV):** `EV = Σ (xác suất tier × giá trị giữa của tier)`; so sánh với giá pack → hiển thị **house edge** (chênh lệch %).
3. **Monte Carlo rip simulation:** mô phỏng 100–1,000 lần rip → biểu đồ phân phối kết quả thật (đa số lỗ nhẹ, hiếm trúng to) → dạy người chơi về **variance**.
4. **AI verdict (Claude):** đọc các con số → viết khuyến nghị bằng ngôn ngữ tự nhiên, trung thực: *"Pack $48, EV ước tính ~$41 (−15%). Chỉ nên rip nếu bạn săn 1 thẻ cụ thể để vui, đừng coi là đầu tư."*

### Vì sao gắn với Renaiss ecosystem
Làm collector economy minh bạch & lành mạnh hơn. Collector hiểu rõ → tin nền tảng hơn, churn ít hơn, chi tiêu bền vững. Biến data sẵn có của Renaiss thành công cụ hỗ trợ quyết định — đúng loại AI tool collector-facing mà hackathon cần.

### Responsible AI & Safety (điểm nhấn để ăn điểm Safety)
- Là công cụ **giáo dục & phân tích, KHÔNG phải lời khuyên đầu tư/tài chính**. Mọi output ghi rõ điều này.
- Mọi output **gắn nhãn nguồn data + timestamp**. Data mock/ước tính được **flag rõ ràng là mock**.
- AI được prompt để **nêu rõ rủi ro & variance một cách trung thực**, không khuyến khích chi tiêu.
- KHÔNG đụng tới private key, private data, hay luồng auth nào.

---

## PHẦN 4 — KIẾN TRÚC & SCOPE BUILD

### Tech stack đề xuất (tối ưu cho vibe coding)
- **Frontend:** React single-page app (1 file artifact để demo nhanh), Tailwind (chỉ core utility classes).
- **Charts:** Recharts (biểu đồ phân phối Monte Carlo + bar house-edge).
- **AI layer:** Anthropic Claude API (Sonnet) để sinh verdict + giải thích rủi ro bằng ngôn ngữ tự nhiên.
  - Lưu ý: trong artifact gọi API qua `https://api.anthropic.com/v1/messages`, KHÔNG truyền API key (môi trường tự xử lý), model `claude-sonnet-4-6`, max_tokens 1000.
- **Data layer:** JSON cấu trúc cho từng pack (tier, prob, value range). Public data từ trang gacha Renaiss + **mock data gắn nhãn rõ** cho demo.
- **Logic:** EV + Monte Carlo viết bằng JavaScript thuần (deterministic, dễ kiểm chứng).
- **Deploy (bản web thật):** Vercel / Netlify (static).
- **Không dùng** localStorage/sessionStorage trong artifact (không support) — giữ state bằng React useState.

### Cấu trúc data 1 pack (mẫu schema)
```json
{
  "packName": "Omega",
  "packPrice": 48,
  "currency": "USD",
  "source": "public: renaiss.xyz/gacha/omega",
  "isMock": false,
  "lastUpdated": "2026-06-26",
  "tiers": [
    { "name": "Tier C", "probability": 0.832, "valueMin": 20, "valueMax": 60 },
    { "name": "Tier B", "probability": 0.13,  "valueMin": 60, "valueMax": 150 },
    { "name": "Tier A", "probability": 0.03,  "valueMin": 150, "valueMax": 500 },
    { "name": "Tier S", "probability": 0.008, "valueMin": 500, "valueMax": 3000 }
  ]
}
```
> ⚠️ Các con số tier B/A/S ở trên là **mock minh hoạ** — khi build thật phải lấy từ trang pack công khai và **gắn nhãn isMock đúng**. Chỉ Tier C của Omega là số public đã thấy (83.2%, $20–$60).

### Công thức & logic
- **EV mỗi tier** = probability × (valueMin + valueMax) / 2
- **EV pack** = Σ EV mỗi tier
- **House edge %** = (packPrice − EV) / packPrice × 100
- **Monte Carlo:** với mỗi rip, random theo phân phối xác suất tier → random giá trị uniform trong [valueMin, valueMax] của tier trúng → lặp N lần → vẽ histogram + thống kê (median, % số lần lời, % lỗ, p10/p90).

### Các màn hình / thành phần UI
1. **Pack selector** — chọn pack (dropdown các pack có sẵn data).
2. **EV panel** — hiển thị: giá pack, EV ước tính, house edge (bar màu: xanh nếu EV ≥ giá, đỏ nếu âm).
3. **Tier table** — bảng tier: tên, xác suất %, khoảng giá, EV đóng góp.
4. **Simulation chart** — nút "Rip 500 packs" → histogram phân phối kết quả + các chỉ số (median, % lời/lỗ).
5. **AI Verdict card** — gọi Claude → hiển thị "rip or skip" + lý do + cảnh báo rủi ro.
6. **Footer** — disclaimer + nguồn data + ngày cập nhật + nhãn mock nếu có.

### Phạm vi MVP (đủ để demo thắng) vs. mở rộng
**MVP (ưu tiên cho hackathon):**
- 2–3 pack có data (vd Omega public + 1–2 pack mock gắn nhãn).
- EV panel + tier table + Monte Carlo chart + AI verdict + disclaimer.
- Chạy được hoàn toàn client-side, không cần login/wallet.

**Mở rộng (nếu còn thời gian — gây ấn tượng thêm):**
- So sánh nhiều pack cạnh nhau ("pack nào EV tốt nhất").
- "Goal mode": người dùng nhập thẻ muốn săn → tính kỳ vọng số pack cần mở + chi phí.
- Đọc data on-chain thật từ BNB Chain (BscScan public) để lấy giá last-sell thực tế của thẻ → tăng "ecosystem relevance".
- Đa ngôn ngữ (EN + KO/JP/ZH) vì user Renaiss mạnh ở châu Á.

### Rủi ro & cách xử lý
- **Thiếu API/SDK chính thức của Renaiss:** chưa thấy public SDK. → Giải pháp: dùng public page data + mock gắn nhãn rõ; nếu coaching với CTO thì hỏi xin nguồn data/endpoint chính thức.
- **Số tier thật khó lấy đủ:** chỉ chắc chắn 1 phần (Tier C Omega). → Flag rõ phần nào là mock, đừng trình bày mock như fact.
- **Output AI bị hiểu nhầm là lời khuyên đầu tư:** → luôn kèm disclaimer + prompt AI nhấn mạnh tính giáo dục, nêu rủi ro.

---

## PHẦN 5 — NỘI DUNG ĐĂNG KÝ / NỘP BÀI (tiếng Anh, để tái dùng)

### Project Name
RipSense — AI Pack EV Advisor for Collectors

### One-line Pitch
Before you rip, know your odds. RipSense is an AI tool that calculates the real expected value of any Renaiss gacha pack and tells collectors — in plain language — whether the rip makes sense.

### Category
AI (Price analysis / Collector assistant workflow)

### Short Description (~50 words)
RipSense is an AI-powered advisor for Renaiss gacha packs. It reads a pack's published tier odds and card values, computes the expected value (EV) versus pack price, simulates hundreds of rips to show real-world variance, and uses an LLM to give collectors a clear, honest "rip or skip" verdict — protecting them from emotional, uninformed spending.

### Mapping to judging criteria
- **Usability:** usable in seconds, no wallet or login needed.
- **Innovation:** first tool to turn Renaiss gacha math into an AI-driven decision with variance simulation.
- **Ecosystem relevance:** built directly around Renaiss's core gacha + valuation mechanics.
- **Clarity:** one screen, one question — "rip or skip?"
- **Safety:** transparent sources, honest risk framing, no private data, explicitly not investment advice.

---

## PHẦN 6 — VIỆC CẦN LÀM TIẾP (checklist)

- [ ] Nộp form đăng ký trước 27/6 23:59 UTC+8.
- [ ] Follow @tastedotmd + join Discord Renaiss để nhận update + coaching booking.
- [ ] (Sau kick-off 28/6) đặt lịch coaching 1-1 với CTO — hỏi xin nguồn data/tier chính thức + có SDK/API không.
- [ ] Build MVP: EV panel + tier table + Monte Carlo + AI verdict + disclaimer.
- [ ] Thu thập data pack public (Omega, Renacrypt...) + chuẩn bị mock gắn nhãn.
- [ ] Deploy bản web (Vercel/Netlify) để judge test được.
- [ ] Chuẩn bị demo ngắn (screen-record + mô tả use case).
- [ ] Nộp bài trước 11/7.

> **Khi import lại file này:** Claude hãy đọc toàn bộ, xác nhận đã nắm bối cảnh, rồi hỏi anh muốn bắt đầu từ đâu (build MVP artifact / chuẩn bị data / viết doc nộp bài) trước khi code.
