# OCR-Gemini-Hermes-Generate (.coding-space) — Requirements Matrix (RRI Report)

> Vibecode Kit v5.0 — BƯỚC 2 (RRI)
> Coding workspace: `/mnt/d/scripts/ocr_gemini_hermes_generate/OCR-Gemini-Hermes-Generate/.coding-space`
> Updated: `2026-05-05T10:16:32+07:00`

---

## 1. RRI INPUT SUMMARY

User mô tả:

> Tôi đang muốn tạo một project POC web trên điện thoại dùng để chụp, quét OCR hóa đơn dán trên thùng hàng như trong ảnh cung cấp ở folder bằng model Gemini 2.5 Flash Lite.

Scan context:

- [SoT: Scan] Workspace là greenfield/empty: chưa có framework, routes, DB, auth, tests.
- [SoT: Scan] Parent README chỉ có title `OCR-Gemini-Hermes-Generate`.
- [SoT: Code] Không tìm thấy file ảnh mẫu trong repository hiện tại bằng glob `*.jpg, *.jpeg, *.png, *.webp, *.heic, *.heif, *.pdf`.

---

## 2. PRODUCT UNDERSTANDING

POC cần là một web app chạy tốt trên điện thoại. Người dùng mở web bằng mobile browser, dùng camera điện thoại để chụp hóa đơn/label đang dán trên thùng hàng, gửi ảnh đó lên Gemini 2.5 Flash Lite để OCR và trích xuất thông tin. Kết quả hiển thị lại ngay trên điện thoại để người dùng kiểm tra/copy/export.

Primary workflow:

1. User mở web app trên điện thoại.
2. User bấm nút chụp ảnh hoặc upload ảnh hóa đơn/label.
3. App preview ảnh trước khi gửi.
4. User bấm Scan/OCR.
5. Backend gọi Gemini 2.5 Flash Lite với ảnh + prompt OCR.
6. App hiển thị text OCR và dữ liệu structured extraction.
7. User có thể copy/download kết quả.

---

## 3. DECISIONS LOG

| ID | Decision | Rationale | Status | Source |
|---|---|---|---|---|
| DEC-001 | Product form là mobile-first web POC | User nói rõ “project POC web trên điện thoại” | Accepted | User |
| DEC-002 | Input chính là ảnh chụp bằng camera điện thoại | User nói “dùng để chụp” | Accepted | User |
| DEC-003 | Domain document là hóa đơn/label dán trên thùng hàng | User mô tả nghiệp vụ trực tiếp | Accepted | User |
| DEC-004 | OCR model là Gemini 2.5 Flash Lite | User chỉ định model | Accepted | User |
| DEC-005 | Workspace là greenfield | Scan cho thấy `.coding-space` trống | Accepted | Scan |
| DEC-006 | Chưa dùng database cho POC trừ khi user yêu cầu | POC OCR có thể stateless để nhanh và ít rủi ro | Proposed | Derived |
| DEC-007 | API key Gemini phải nằm server-side, không expose trong client | Security baseline cho web app | Proposed | Derived |
| DEC-008 | Stack POC dùng Next.js + TypeScript + Tailwind CSS + Gemini API server route | User chọn option 1 theo đề xuất | Accepted | User |
| DEC-009 | Deployment target là internet deployment, ưu tiên Vercel | User chọn option 3 | Accepted | User |

---

## 4. REQUIREMENTS MATRIX

| REQ-ID | Description | Priority | Source | Status |
|---|---|---:|---|---|
| REQ-001 | App phải là web app mobile-first, dùng tốt trên điện thoại. | P0 | User | Accepted |
| REQ-002 | App phải hỗ trợ chụp ảnh trực tiếp từ camera điện thoại. | P0 | User | Accepted |
| REQ-003 | App phải hỗ trợ upload ảnh từ thư viện để test lại ảnh mẫu. | P0 | Derived từ POC/testing | Proposed |
| REQ-004 | App phải preview ảnh trước khi gửi OCR. | P0 | Derived UX | Proposed |
| REQ-005 | App phải gọi Gemini 2.5 Flash Lite để OCR ảnh hóa đơn/label. | P0 | User | Accepted |
| REQ-006 | Gemini prompt phải yêu cầu OCR chính xác nội dung trên hóa đơn/label dán thùng hàng. | P0 | User + domain | Accepted |
| REQ-007 | App phải hiển thị raw OCR text sau khi xử lý. | P0 | Derived POC output | Proposed |
| REQ-008 | App phải trích xuất dữ liệu có cấu trúc theo best-effort: field nào nhìn thấy/đọc được thì fill, field không có hoặc không chắc thì để `null`; không giả định cố định một dạng label. | P0 | User | Accepted |
| REQ-009 | App phải hiển thị trạng thái loading/error rõ ràng khi đang gọi Gemini hoặc khi lỗi. | P0 | UX baseline | Proposed |
| REQ-010 | API key Gemini không được nằm trong client bundle; phải dùng env server-side. | P0 | Security baseline | Proposed |
| REQ-011 | App phải có `.env.example` mô tả biến `GEMINI_API_KEY` và model name. | P0 | Build readiness | Proposed |
| REQ-012 | App phải có prompt/schema cố định để Gemini trả JSON hợp lệ hoặc fallback raw text khi parse lỗi. | P0 | Reliability | Proposed |
| REQ-013 | App phải có nút copy kết quả OCR/JSON. | P1 | User | Accepted |
| REQ-014 | App phải hỗ trợ export kết quả dạng JSON + TXT + CSV. | P1 | User | Accepted |
| REQ-015 | App nên resize/compress ảnh trước khi upload để giảm latency/cost. | P1 | Performance/cost | Proposed |
| REQ-016 | App nên giữ lịch sử scan trong browser local storage cho POC. | P2 | Convenience | Optional |
| REQ-017 | App không cần auth/login trong POC đầu tiên. | P2 | Simplicity | Proposed |
| REQ-018 | App không cần database trong POC đầu tiên. | P2 | Simplicity | Proposed |
| REQ-019 | App phải có hướng dẫn chụp ảnh rõ nét: đủ sáng, không nghiêng quá, thấy toàn bộ hóa đơn/label. | P1 | OCR quality | Proposed |
| REQ-020 | App phải có test/smoke test tối thiểu cho API handler/prompt formatting hoặc parsing helper. | P1 | Quality gate | Proposed |
| REQ-021 | OCR/prompt phải hỗ trợ label/hóa đơn tiếng Nhật + tiếng Anh; giữ nguyên text gốc và extract field best-effort. | P0 | User | Accepted |

---

## 5. AUTO-ANSWERED ITEMS FROM SCAN

| Topic | Answer | Impact |
|---|---|---|
| Existing framework | None | VISION có thể đề xuất stack mới |
| Existing routes/pages | None | Không có constraint route cũ |
| Existing database/auth/state | None | POC có thể stateless |
| Existing tests | None | Blueprint/TIP cần tạo quality baseline |
| Existing sample images | Found 1 sample image at `/mnt/d/scripts/ocr_gemini_hermes_generate/OCR-Gemini-Hermes-Generate/images/1102905524673534797.jpg` | Use for validation in VISION/BLUEPRINT |

---

## 6. DATA MODEL / OUTPUT CONTRACT — DRAFT

Proposed OCR response shape:

```json
{
  "raw_text": "string",
  "document_type": "shipping_label | invoice | unknown",
  "confidence": "high | medium | low",
  "fields": {
    "tracking_code": "string | null",
    "order_code": "string | null",
    "recipient_name": "string | null",
    "recipient_phone": "string | null",
    "recipient_address": "string | null",
    "sender_name": "string | null",
    "sender_phone": "string | null",
    "sender_address": "string | null",
    "carrier": "string | null",
    "cod_amount": "string | null",
    "total_amount": "string | null",
    "date": "string | null",
    "notes": "string | null"
  },
  "warnings": ["string"]
}
```

Needs confirmation:
- Hóa đơn/label chủ yếu thuộc nguồn nào nếu biết sau này: Shopee/GHTK/GHN/Viettel Post/J&T/Lazada/TikTok Shop/hóa đơn nội bộ.
- Field extraction policy đã chốt: best-effort; field nào có thì fill, không có/không chắc thì `null`, không hallucinate.

---

## 7. NON-FUNCTIONAL REQUIREMENTS

| NFR-ID | Requirement | Priority | Status |
|---|---|---:|---|
| NFR-001 | Mobile-first UI, thao tác được bằng một tay. | P0 | Proposed |
| NFR-002 | Camera capture phải dùng HTTPS/local dev compatible browser APIs. | P0 | Proposed |
| NFR-003 | Gemini API key không expose ra browser. | P0 | Proposed |
| NFR-004 | Response lỗi phải dễ hiểu: thiếu API key, ảnh quá lớn, Gemini lỗi, parse JSON lỗi. | P0 | Proposed |
| NFR-005 | POC nên trả kết quả trong thời gian chấp nhận được cho 1 ảnh mobile, mục tiêu < 10s nếu network ổn. | P1 | Proposed |
| NFR-006 | Không lưu ảnh lên server lâu dài trong POC, xử lý request rồi bỏ. | P1 | Proposed |
| NFR-007 | POC cần deploy lên internet, ưu tiên Vercel, để test bằng điện thoại thật ở bất kỳ đâu. | P0 | Accepted |

---

## 8. REQUIREMENT INTERVIEW STATUS

Các điểm chính đã chốt:

1. Ảnh mẫu: `/mnt/d/scripts/ocr_gemini_hermes_generate/OCR-Gemini-Hermes-Generate/images/1102905524673534797.jpg`.
2. Stack: Next.js + TypeScript + Tailwind CSS + Gemini API server route.
3. Field extraction: best-effort; có gì fill đó, không có/không chắc thì `null`, không hallucinate.
4. Ngôn ngữ label/hóa đơn: tiếng Nhật + tiếng Anh.
5. Output: hiển thị + copy + export JSON/TXT/CSV.
6. Deploy target: internet deployment, ưu tiên Vercel, để test bằng điện thoại thật ở bất kỳ đâu.

Open question còn lại trước Blueprint: cần xem/đánh giá ảnh mẫu để tinh chỉnh prompt/schema nếu user muốn độ chính xác cao hơn.

---

## 9. ACCEPTANCE CRITERIA — PHASE 1 DRAFT

### AC-001: Mobile capture
Given user mở app trên điện thoại
When user bấm chọn/chụp ảnh
Then app cho phép chụp/upload ảnh và hiển thị preview.

### AC-002: Gemini OCR
Given user đã chọn ảnh hợp lệ
When user bấm Scan/OCR
Then app gửi ảnh đến backend và backend gọi Gemini 2.5 Flash Lite.

### AC-003: Result display
Given Gemini trả kết quả OCR
When xử lý thành công
Then app hiển thị raw text và structured fields trên mobile UI.

### AC-004: Error handling
Given thiếu API key hoặc Gemini trả lỗi
When user scan ảnh
Then app hiển thị lỗi rõ ràng và không crash.

### AC-005: Security
Given app được build
When kiểm tra client bundle/source
Then không có Gemini API key hardcoded/exposed client-side.

---

## 10. APPLICABLE STANDARDS

None yet. `coding-packs/standards/README.md` chưa tồn tại và standards subflow chưa được chạy.

---

## 11. QUALITY GATE: SELF-REVIEW

- Completeness: 6/6 RRI checklist items passed
  - P0 requirements identified with REQ-IDs: yes
  - Auto-answered items marked from scan report: yes
  - Decisions log with rationale: yes
  - Open questions listed: yes
  - Requirements matrix table complete: yes
  - Applicable Standards section populated or marked none: marked none
- Cross-reference: Consistent with `00-PROJECT-CONTEXT.md` scan; no existing code constraints contradicted.
- Gaps: Không còn gap RRI blocking; ảnh mẫu đã tìm thấy. Có thể phân tích ảnh mẫu ở bước VISION/BLUEPRINT để tinh chỉnh prompt/schema.
- Action needed: Proceed to `/vibecode:vision` để đề xuất kiến trúc/scope trước khi tạo Blueprint/TIPs.
