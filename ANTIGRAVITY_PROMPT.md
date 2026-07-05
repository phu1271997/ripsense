# Antigravity build brief — RipSense (Pack Compare)

Bạn (Antigravity) sẽ tiếp quản một dự án hackathon đã có sẵn scaffold và data schema. Nhiệm vụ của bạn: **biến file artifact React hiện có thành một web app deploy được, nạp DATA THẬT từ Renaiss CLI, giữ nguyên toàn bộ ràng buộc an toàn, rồi trả về cho người dùng đầy đủ gói thông tin để nộp bài.** Làm hết mọi việc kỹ thuật; chỉ dừng lại hỏi người dùng khi cần họ chạy một lệnh trên máy họ (vì API Renaiss bị chặn ngoài môi trường của họ).

---

## 0. Bối cảnh cuộc thi (để bạn build đúng hướng)

- **Cuộc thi:** Renaiss Tech Hackathon Season 1 — AI, Game & Tool Sprint. Triết lý: "Build tools, not decks." Chỉ chấm demo/prototype chạy được.
- **Hạng mục dự thi:** **AI** (Category A) — công cụ AI giúp collector hiểu & tương tác với thị trường collectible.
- **Deadline nộp bài:** 11 Jul 2026 (giờ UTC+8). Judging 12–16 Jul. Winner công bố ~15–17 Jul (mốc bị dời tuỳ nguồn — người dùng nên xác nhận trong Discord).
- **Giải thưởng:** tổng $4,000 USDT (Champion $2,000 + 2× Excellence $1,000), kèm Community Dev SBT, Tool Directory Listing, merch top 3.
- **5 tiêu chí chấm (thiết kế bám sát):** Usability, Innovation, Ecosystem relevance, Clarity, Safety.
- **Ranh giới BẮT BUỘC:** không dùng private data / secrets / private key / luồng auth không an toàn. Public + mock data được phép nhưng **phải gắn nhãn rõ**. Mọi output AI phải kèm **nguồn + giả định + caveat**. Không trình bày output AI như "sự thật đã xác minh".

---

## 1. Dự án là gì — RipSense (Pack Compare)

**Tagline:** *"Before you rip, know your odds."*

Một công cụ AI so sánh **mọi gacha pack đang active của Renaiss cạnh nhau**: giá pack, expected value (EV), house edge (phần trăm tiền pack giữ lại trung bình), và tín hiệu variance — rồi Claude viết một verdict trung thực "pack nào đáng rip, cho kiểu người chơi nào". Mục tiêu: giúp collector khỏi mở pack theo cảm xúc và đốt tiền.

Đây **KHÔNG** phải lời khuyên đầu tư. Đó là công cụ giáo dục / hỗ trợ quyết định. Ràng buộc này phải hiện diện xuyên suốt UI.

---

## 2. Data thật — hai nguồn (đã research kỹ, chính xác 100%)

### 2a. Renaiss CLI (nguồn chính cho RipSense)
- Package npm: `renaiss` (author: Renaiss Protocol). Cần **Node.js ≥ 22**. Repo: `github.com/Renaiss-Protocol/renaiss-cli`.
- Gọi backend `https://api.renaiss.xyz`. Các lệnh:
  - `npx renaiss gacha list --json` → danh sách pack.
  - `npx renaiss gacha list <slug> --json` → chi tiết 1 pack (perpetual pack kèm `recentOpenedPacks`).
  - `npx renaiss marketplace --search "<q>" --json`, `npx renaiss card <tokenId> --json`.
  - ⚠️ **TUYỆT ĐỐI KHÔNG** dùng `renaiss gacha pull` / `buyback` — chúng ký giao dịch on-chain bằng private key. Ngoài scope và vi phạm ranh giới an toàn.

**Schema THẬT của pack (endpoint `/v0/packs` và `/v0/packs/{slug}`)** — parser trong app đã target đúng cái này:
```
cardPacks[]: {
  slug: string
  name: string
  packType: "limited" | "perpetual"
  stage: "countdown" | "active" | "soldout-or-restocking" | "archived"
  description: string | null
  author: string
  priceInUsdt: string            // wei-style; chia 1e18 ra USDT
  expectedValueInUsd: string|null // USD *cents*; chia 100 ra USD
  featuredCardFmvInUsd: string|null // USD cents
  recentOpenedPacks: [           // chỉ perpetual pack mới có; có thể null
    { collectibleTokenId: string, tier: string, fmv: string /*cents*/, pulledAtTimestamp: number }
  ] | null
}
```
Tier trong hệ thống: `TOP / S / A / B / C / D` (thang phụ: legendary/epic/rare/uncommon/common).

**QUAN TRỌNG:** CLI **KHÔNG trả bảng tier-odds công bố**. RipSense vì thế dùng `expectedValueInUsd` có sẵn (không tự bịa EV), và suy ra **tần suất tier thực nghiệm + variance từ `recentOpenedPacks` thật**. Đừng bịa xác suất tier.

### 2b. Renaiss Index API (tuỳ chọn — cho tab mở rộng)
- Docs: `https://index.renaissos.com/api-docs`. Public, **không cần key** (10 req/ngày/IP; key partner → 10k/ngày). CORS mở → gọi thẳng từ browser được.
- Hữu ích: `GET /v1/search?q=`, `GET /v1/cards/{game}/{set}/{card}` (FMV + confidence + sourceCount), `GET /v1/cards/.../trades`, `GET /v1/graded/{cert}`, `POST /v1/graded/by-image` (định giá thẻ từ ảnh).
- Mỗi giá kèm `confidence` + `freshness_days` + breakdown nguồn → dùng để gắn nhãn nguồn + caveat.

---

## 3. Trạng thái hiện tại — cái bạn nhận được

File **`RipSense.jsx`** — một React component single-file, chạy được ngay, đã hoàn chỉnh phần:
- Decode đúng đơn vị (`priceInUsdt` 1e18, `expectedValueInUsd` cents).
- Tính EV vs price → house edge; coefficient of variation từ pull thật → variance band.
- Bảng so sánh pack + sort (house edge / EV / price / variance), highlight "best math".
- Detail drawer: stats, empirical tier frequency, pull range.
- Biểu đồ house-edge (recharts).
- Nút **AI verdict** gọi Claude (`api.anthropic.com/v1/messages`, model `claude-sonnet-4-6`, max_tokens 1000) với fallback offline trung thực nếu API lỗi.
- Footer safety đầy đủ: educational only, not investment advice, no wallet/login/keys, sources labelled.

⚠️ Data hiện tại là **`SNAPSHOT` placeholder** (đúng schema, gắn cờ `isMock: true`, `capturedAt: "PLACEHOLDER"`). 4 pack mẫu: Omega, Renacrypt, Eden, Bowtie.

---

## 4. NHIỆM VỤ CỦA BẠN (làm hết, theo thứ tự)

### Bước 1 — Lấy data thật (cần người dùng chạy lệnh)
API Renaiss bị chặn ngoài môi trường người dùng, nên **bạn hãy yêu cầu người dùng chạy các lệnh sau trên máy họ** rồi dán JSON về:
```
npx renaiss gacha list --json
# rồi với MỖI slug xuất hiện ở trên:
npx renaiss gacha list <slug> --json
```
Nếu người dùng gặp lỗi Node < 22, hướng dẫn họ cài Node 22 (nvm: `nvm install 22 && nvm use 22`).

### Bước 2 — Nạp data thật vào app
- Thay toàn bộ mảng `SNAPSHOT.cardPacks` bằng data thật người dùng dán về (giữ đúng shape schema ở mục 2a — parser đã khớp sẵn).
- Đặt `SNAPSHOT.isMock = false` và `SNAPSHOT.capturedAt = "<ISO timestamp thật, giờ UTC+8>"`.
- Nếu một pack thật thiếu `recentOpenedPacks` (limited/countdown), app phải xử lý gọn: ẩn phần variance, ghi "no recent pulls" — code đã phòng thủ nhưng hãy kiểm tra lại với data thật.
- Chỉ hiển thị pack `stage: "active"` ở bảng chính (thêm toggle "show inactive" nếu muốn, map từ `includeInactive`).

### Bước 3 — Chuyển thành web app deploy được
- Scaffold Vite + React: `npm create vite@latest ripsense -- --template react`.
- Cài `recharts`. Đưa `RipSense.jsx` thành component chính, render trong `App.jsx`.
- **Xử lý Anthropic API cho bản web thật:** trong Claude artifact, endpoint được môi trường tự xử lý (không cần key). Ngoài artifact thì KHÔNG có sẵn. Hai lựa chọn — chọn (a) trừ khi người dùng muốn khác:
  - **(a) Khuyến nghị:** thêm một serverless proxy nhỏ (Vercel Edge Function / Netlify Function) giữ `ANTHROPIC_API_KEY` ở env server; frontend gọi `/api/verdict`, proxy gọi Anthropic. **Không bao giờ để key ở client.** Người dùng tự tạo key tại console.anthropic.com và tự đặt vào biến môi trường của Vercel/Netlify — bạn KHÔNG nhập key hộ, chỉ hướng dẫn.
  - **(b) No-key demo:** giữ verdict offline deterministic (đã có sẵn trong code làm fallback) và ghi rõ trên UI rằng phần "Claude verdict" cần cấu hình key. Vẫn ăn được điểm vì logic minh bạch.
- Deploy static lên **Vercel** hoặc **Netlify**. Trả người dùng URL live để judge test.

### Bước 4 — Đảm bảo chất lượng (đừng bỏ qua)
- Responsive xuống mobile; focus keyboard nhìn thấy; `prefers-reduced-motion` tôn trọng (đã có nền tảng — verify lại).
- Kiểm tra math bằng tay trên ít nhất 1 pack thật: house edge = (price − EV)/price. In ra để đối chiếu.
- Kiểm mọi nhãn nguồn/timestamp hiển thị đúng data thật (không còn chữ "PLACEHOLDER").
- Test khi Anthropic API fail → fallback offline phải hiện, không được crash.
- **Giữ nguyên mọi disclaimer an toàn.** Không gỡ bất kỳ dòng "not investment advice" / "sources labelled" nào.

### Bước 5 — (Tuỳ chọn, nếu còn thời gian) tab mở rộng
- "Card lookup": ô search gọi Index API `/v1/search` → hiển thị FMV + confidence của 1 thẻ, kèm nhãn nguồn. Tăng ecosystem relevance. Nếu làm, cache kết quả để né rate limit 10/ngày.

### Bước 6 — Chuẩn bị gói nộp bài & trả cho người dùng
Xem mục 5 dưới đây. Tạo sẵn các file/nội dung đó và giao lại cho người dùng.

---

## 5. GÓI THÔNG TIN NỘP BÀI (bạn soạn sẵn, đưa người dùng để submit)

Soạn và trao người dùng các mục sau (bằng tiếng Anh vì bài nộp tiếng Anh):

**Project name:** RipSense — AI Pack EV Advisor for Collectors
**Category:** AI (collector assistant / pack economics)
**One-line pitch:** Before you rip, know your odds. RipSense compares every active Renaiss gacha pack — expected value, house edge, and real-pull variance — and gives collectors an honest "which pack, for whom" verdict in plain language.

**Short description (~50 words):**
RipSense is an AI advisor for Renaiss gacha packs. It reads each pack's real price and expected value from the Renaiss CLI, measures house edge and variance from actual recent pulls, and uses Claude to compare every active pack side by side — protecting collectors from emotional, uninformed spending. Educational decision support, not investment advice.

**Mapping to the 5 judging criteria:**
- Usability — one screen, no wallet/login; sort packs and read a verdict in seconds.
- Innovation — first tool to compare Renaiss packs by house edge + empirical variance from real pull history.
- Ecosystem relevance — built directly on Renaiss CLI + Index API, around the core gacha + valuation mechanics.
- Clarity — one question answered: "which pack is friendliest to me, and why?"
- Safety — real sources labelled with timestamps, honest risk framing, no private data, explicitly not investment advice; beta-data caveats surfaced in-app.

**Data sources & limitations (bắt buộc ghi trong bài nộp):**
"Pack data from Renaiss CLI (api.renaiss.xyz /v0/packs), card valuation from Renaiss Index API (index.renaissos.com). Both are beta; outputs may be incomplete or delayed and are treated as experimental references, not verified market facts. House edge = (price − expected value) / price. Variance derived from the coefficient of variation of recent recorded pulls. AI verdict is educational and not financial advice."

**Deliverables cần đính kèm khi nộp:**
1. Live URL (Vercel/Netlify).
2. GitHub repo (public, README có: mô tả, cách chạy, nguồn data, giới hạn, disclaimer).
3. Demo video 2–3 phút: chọn sort → đọc bảng → mở 1 pack detail → bấm AI verdict → chỉ vào footer safety. Screen-record + voiceover use case ("một collector đang phân vân giữa Omega và Renacrypt").
4. 3–5 screenshot.

**Checklist cuối cho người dùng (bạn nhắc lại):**
- [ ] Data trong app là data thật, `isMock: false`, timestamp thật.
- [ ] Live URL mở được, không cần login.
- [ ] Repo public + README đầy đủ nguồn/giới hạn/disclaimer.
- [ ] Video + screenshot xong.
- [ ] Nộp qua kênh chính thức (Renaiss Discord / form hackathon) trước 11 Jul 23:59 UTC+8.
- [ ] (Nếu chưa) đặt lịch coaching CTO để hỏi xin tier-odds chính thức / key Index API.

---

## 6. Quy tắc vàng cho bạn (Antigravity)

1. **Làm hết phần kỹ thuật.** Chỉ dừng hỏi người dùng khi cần họ chạy lệnh CLI (data) hoặc tạo API key (họ tự làm ở console, bạn không nhập hộ).
2. **Không bao giờ** hardcode/nhập private key, Anthropic key, hay secret nào vào client code hoặc repo. Dùng env server-side.
3. **Không đụng** `gacha pull` / `buyback` / bất kỳ luồng ký giao dịch nào.
4. **Giữ mọi nhãn nguồn, timestamp, và disclaimer.** Nếu data là mock ở bất kỳ đâu → phải gắn cờ rõ.
5. Khi xong, trả người dùng: (a) link repo + link deploy, (b) toàn bộ gói mục 5 để họ copy-paste nộp, (c) checklist còn thiếu gì.
