# DESIGN.md — Thiết kế & đặc tả dự án Tarot "Đêm trăng"

> **Tệp này là nguồn sự thật duy nhất** cho mọi việc viết code của dự án.
> AI viết code (Claude Code, Cursor, Gemini…) phải đọc hết tệp này trước khi sửa bất kỳ thứ gì.
> Khi yêu cầu của người dùng mâu thuẫn với tệp này → **nói ra chỗ mâu thuẫn**, không lặng lẽ làm theo.
>
> **Quy ước:** chỗ nào ghi `CHƯA ĐIỀN` là chủ dự án chưa quyết. Gặp giá trị đó thì **không đoán** —
> đề xuất 1 giá trị kèm lý do, đợi chủ dự án xác nhận.

---

## Mục lục

0. Quy tắc làm việc cho AI
1. Tổng quan sản phẩm
2. Ý tưởng hình ảnh (concept)
3. Design tokens: màu, chữ, khoảng cách, bo góc, chuyển động
4. Sơ đồ trang & đường dẫn
5. Luồng bói chính (máy trạng thái)
6. Khung cảnh 3D — đặc tả kỹ thuật
7. Hiệu ứng từng bước
8. 22 khoảnh khắc lá Ẩn chính
9. Các kiểu trải bài
10. Dữ liệu: lá bài, trải bài, lần bói, thầy bói
11. Lời giải: bản soạn sẵn & bản AI
12. Âm thanh
13. Hiệu năng & mức chất lượng
14. Trợ năng (accessibility)
15. Lưu trữ & quyền riêng tư
16. Chia sẻ ảnh kết quả
17. SEO
18. Tài nguyên & bản quyền
19. Công nghệ & cấu trúc thư mục
20. Lộ trình & tiêu chí hoàn thành
21. Câu chữ mẫu (UI copy)
22. Quyết định còn mở

---

## 0. Quy tắc làm việc cho AI

1. **Lập kế hoạch trước khi sửa.** Nêu sửa tệp nào, sửa gì → đợi đồng ý → mới làm.
2. **Đi từng bước nhỏ** theo lộ trình mục 20. Xong một bước → báo người dùng cần kiểm tra gì trên trình duyệt → đợi.
3. **Không tự cài thư viện** ngoài danh sách đã duyệt ở mục 19. Cần thêm → nêu tên, lý do, dung lượng → đợi duyệt.
4. **Không nhảy giai đoạn.** Giai đoạn hiện tại: `Giai đoạn 1` (xem mục 20). Không làm AI, tài khoản, thanh toán khi chưa tới.
5. **Chỉ dùng token** ở mục 3. Không tự chế mã màu, cỡ chữ, thời lượng chuyển động lẻ.
6. **Mọi chữ hiển thị là tiếng Việt có dấu.**
7. **Không lấy hình, nhạc, chữ từ website khác** (kể cả tarotap, chatarot, bigstep, tarotmienphi). Chỉ dùng nguồn ở mục 18.
8. **Sửa tối thiểu**, giữ nguyên code và comment không liên quan. Component nhỏ, mỗi tệp một việc.
9. Sửa một lỗi quá **3 lần** chưa xong → dừng, báo đang bí ở đâu.
10. Không "sửa" lỗi bằng cách xoá tính năng hoặc `try/catch` rỗng.
11. Trả lời người dùng bằng tiếng Việt, ít thuật ngữ; thuật ngữ bắt buộc thì giải nghĩa ngắn.

---

## 1. Tổng quan sản phẩm

**Tên thương hiệu:** `CHƯA ĐIỀN` (tạm gọi "Đêm trăng Tarot") · **Tên miền:** `CHƯA ĐIỀN`

**Một câu định vị:**
> Trang bói Tarot tiếng Việt đẹp nhất — bước vào một đêm trăng trên mặt hồ, tự tay xáo và rút bài,
> nhận lời giải có thể hỏi tiếp, và ghi nhật ký để tự soi lại mình. Không cần đăng nhập.

**Người dùng chính:** người Việt 18–35 tuổi, phần lớn mở link **trên điện thoại, trong trình duyệt của Zalo / Facebook / TikTok**.
Không rành công nghệ, kiên nhẫn thấp ở 5 giây đầu, thích thứ "đẹp để khoe".

**Ba điểm khác biệt:**
1. **Bản sắc Việt** — không theo tông tím–đen phương Tây như mọi đối thủ.
2. **Nghi thức chạm tay thật** — giữ để xáo, vuốt để cắt, nghiêng máy thấy ánh kim, 22 khoảnh khắc riêng cho lá Ẩn chính.
3. **Bói + học + nhật ký** — có lý do quay lại mỗi ngày.

**Tinh thần nội dung:** Tarot là công cụ **giải trí và tự soi chiếu**, không phải tiên tri.
Không hứa đúng/sai, không phán chắc chắn, không khuyên về y tế, pháp lý, tài chính.

**Ngoài phạm vi (không làm khi chưa được yêu cầu):**
thầy bói người thật, đặt lịch tư vấn, cộng đồng/bình luận, bán hàng vật lý, quảng cáo chen ngang.

---

## 2. Ý tưởng hình ảnh — "Đêm trăng Đông Dương"

**Khung cảnh:** một nhà thuỷ tạ gỗ nhỏ giữa hồ sen, đêm rằm. Trên bàn gỗ trải tấm lụa chàm, có bộ bài.
Đèn lồng giấy treo trên mái, rèm lụa bay nhẹ, đom đóm lơ lửng, khói trầm cuộn, trăng tròn phản chiếu mặt hồ.

**Cảm xúc cần đạt:** tĩnh – ấm – huyền bí nhưng **không đáng sợ**. Như ngồi với một người bà thông thái.

**Ba từ khoá:** *Lụa · Trăng · Ánh kim*.

**Ý mượn thêm:**
- Từ "Đài thiên văn": khi giải bài, các lá **nối nhau bằng đường sáng thành chòm sao** riêng của lần bói.
- Từ "Mặt hồ": chạm mặt nước → gợn sóng; lá ngược phản chiếu dưới nước.

**Cấm:** đầu lâu, máu, hình ma quái kiểu kinh dị; tông tím neon; chữ vàng mảnh trên nền sáng.

**Bộ bài:**
- Bộ chính: **Rider–Waite–Smith bản 1909** (ảnh quét đã hết bản quyền).
- Bộ cao cấp: **Visconti–Sforza** (dát vàng, thế kỷ 15).
- **Khung viền và mặt sau lá bài tự thiết kế**, họa tiết sen + hoa văn trống đồng cách điệu, màu chàm + vàng.
- Xử lý màu thống nhất: tông ấm, giấy cũ (sepia nhẹ), viền vàng ánh kim.

---

## 3. Design tokens

### 3.1 Màu

Nền **tối**. Tỉ lệ tương phản (contrast) đã tính sẵn theo WCAG; chữ thường cần ≥ 4.5:1.

| Token | Mã | Dùng cho | Tương phản trên `ink-950` / `ink-800` |
|---|---|---|---|
| `ink-950` | `#0A0D18` | Nền trang, nền khung cảnh | — |
| `ink-900` | `#111526` | Nền khối lớn | — |
| `ink-800` | `#1A2036` | Thẻ, bảng, hộp thoại | — |
| `ink-700` | `#262E4A` | Viền, đường kẻ, nền ô nhập | — |
| `ivory-50` | `#F4ECDD` | **Chữ chính** | 16.5 / 13.7 ✅ |
| `ivory-300` | `#BFB39F` | **Chữ phụ** | 9.4 / 7.8 ✅ |
| `ivory-500` | `#8C826F` | Chữ gợi ý (placeholder), chú thích nhỏ | 5.1 / **4.2 ⚠️** — chỉ dùng trên `ink-950`/`ink-900` |
| `gold-400` | `#D9AE5B` | Điểm nhấn, tiêu đề, nút chính, viền lá bài | 9.4 / 7.8 ✅ |
| `gold-600` | `#A8822F` | **Chỉ trang trí** (viền, hoa văn, gradient) — không dùng cho chữ | 5.4 / 4.5 |
| `lotus-400` | `#E79AAE` | Chủ đề Tình yêu, điểm nhấn phụ | 8.9 / 7.4 ✅ |
| `jade-400` | `#6CC2AE` | Thành công, chủ đề Sức khỏe, lá xuôi | 9.2 / 7.6 ✅ |
| `lantern-500` | `#E0643F` | Ánh đèn lồng, chủ đề Công việc | 5.6 / 4.7 ✅ (chỉ chữ ≥ 18px) |
| `danger-400` | `#F07A6A` | Lỗi, cảnh báo | 7.1 / 5.9 ✅ |

- Chữ trên nút vàng (`gold-400`): dùng `ink-950` (9.4:1).
- Màu chủ đề: Tổng quát `gold-400` · Tình yêu `lotus-400` · Công việc `lantern-500` · Tài chính `gold-400` · Sức khỏe `jade-400` · Gia đình `ivory-300` · Học tập `jade-400`.
- **Ánh sáng 3D** (không phải chữ, được dùng tự do): trăng `#CFE0FF`, đèn lồng `#FFB067`, đom đóm `#F6E27A`, sương `#2B3557`.

### 3.2 Chữ

| Vai trò | Font | Ghi chú |
|---|---|---|
| Tiêu đề, tên lá bài | **Cormorant Garamond** (500, 600) | Có bộ `vietnamese` trên Google Fonts — đã kiểm tra |
| Nội dung, nút, ô nhập | **Be Vietnam Pro** (400, 500, 600) | Có bộ `vietnamese` — đã kiểm tra |

**Cách kiểm tra font mới có dấu tiếng Việt:** mở `https://fonts.googleapis.com/css2?family=<Tên+Font>` →
trong kết quả phải có dòng `/* vietnamese */`. Không có → không dùng.
Kiểm tra thêm bằng mắt câu: *"Ước nguyện của bạn sẽ thành hiện thực – Ỷ, Ữ, Ặ, ỡ"*.

**Thang chữ** (mobile → desktop, dùng `clamp`):

| Token | Cỡ | Dòng | Font |
|---|---|---|---|
| `display` | 40 → 64px | 1.1 | Cormorant 600 |
| `h1` | 32 → 44px | 1.15 | Cormorant 600 |
| `h2` | 26 → 32px | 1.2 | Cormorant 600 |
| `h3` | 20 → 24px | 1.3 | Cormorant 500 |
| `body-lg` | 18px | 1.7 | Be Vietnam Pro 400 |
| `body` | 16px | 1.65 | Be Vietnam Pro 400 |
| `small` | 14px | 1.5 | Be Vietnam Pro 400 |
| `caption` | 12px | 1.4 | Be Vietnam Pro 500, chữ in hoa, giãn chữ 0.08em |

- Chữ nội dung **không nhỏ hơn 16px** trên điện thoại (tránh iPhone tự phóng to ô nhập).
- Lời giải bài dùng `body-lg`, độ rộng dòng tối đa 65 ký tự.

### 3.3 Khoảng cách, bo góc, bóng

- **Khoảng cách** (bội số 4px): `1=4` `2=8` `3=12` `4=16` `6=24` `8=32` `12=48` `16=64` `24=96`. Dùng thang Tailwind mặc định, không dùng giá trị lẻ.
- **Bo góc:** `sm=6px` (ô nhập), `md=12px` (thẻ), `lg=20px` (hộp thoại), `full` (nút tròn). Lá bài 2D: `8px`.
- **Phát sáng (glow):** `glow-gold: 0 0 24px rgba(217,174,91,.35)` · `glow-moon: 0 0 40px rgba(207,224,255,.25)`.
- **Kính mờ** (cho bảng nổi trên khung 3D): nền `ink-900` đục 70% + `backdrop-blur 12px` + viền `ink-700`.
- **Vùng chạm** tối thiểu 44×44px.
- **Điểm ngắt màn hình:** `sm 640` · `md 768` · `lg 1024` · `xl 1280`. Thiết kế **mobile trước**, chiều dọc.

### 3.4 Chuyển động

| Token | Thời lượng | Dùng cho |
|---|---|---|
| `instant` | 120ms | Đổi trạng thái nút, hover |
| `fast` | 200ms | Hiện/ẩn chú thích |
| `base` | 320ms | Chuyển bảng, hộp thoại |
| `slow` | 600ms | Lá bài bay, chuyển bước |
| `ritual` | 1200ms | Lật bài, chuyển cảnh camera |
| `epic` | 2400ms | Khoảnh khắc lá Ẩn chính, cảnh mở đầu |

| Easing | Giá trị |
|---|---|
| `ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` — mặc định cho thứ xuất hiện |
| `ease-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` — camera, lật bài |
| `ease-in` | `cubic-bezier(0.7, 0, 0.84, 0)` — thứ biến mất |
| Lò xo (lá bài nhô lên) | độ cứng 260, giảm chấn 22 |

Khi người dùng bật "giảm chuyển động" (`prefers-reduced-motion`) hoặc tắt hiệu ứng trong Cài đặt → mọi thời lượng ≤ `fast`, không camera bay, không rung.

---

## 4. Sơ đồ trang & đường dẫn

| Đường dẫn | Trang | Giai đoạn |
|---|---|---|
| `/` | Trang chủ: khung cảnh 3D + ô hỏi + lối tắt | 1 |
| `/boi` | Luồng bói chính (mục 5). Tham số: `?trai=<slug>&chu-de=<slug>` | 1 |
| `/la-bai-hom-nay` | Lá bài hôm nay | 2 |
| `/co-hay-khong` | Bói Có / Không | 1 |
| `/rut-bai-tu-do` | Rút 1–10 lá, không câu hỏi, không lời giải | 2 |
| `/la-bai` | Thư viện 78 lá (lọc theo nhóm, tìm kiếm) | 2 |
| `/la-bai/[slug]` | Trang 1 lá: ảnh, nghĩa xuôi/ngược, theo chủ đề | 2 |
| `/trai-bai` · `/trai-bai/[slug]` | Danh sách & giải thích kiểu trải | 2 |
| `/nhat-ky` · `/nhat-ky/[id]` | Lịch sử bói + ghi chú | 2 |
| `/hoc-tarot` | Bài học, thẻ ôn tập, câu đố | 4 |
| `/bang-gia` | Gói & điểm | 4 |
| `/gioi-thieu` · `/mien-tru-trach-nhiem` · `/chinh-sach-rieng-tu` | Trang thông tin | 1 |

**Thanh điều hướng mobile:** thanh dưới đáy, 4 mục: *Bói* · *Hôm nay* · *Lá bài* · *Nhật ký*.
Nút Cài đặt (bánh răng) và nút Âm thanh luôn ở góc trên phải.

---

## 5. Luồng bói chính (`/boi`)

### 5.1 Máy trạng thái

Toàn bộ luồng là **một máy trạng thái** (state machine — danh sách bước cố định, mỗi lúc chỉ ở một bước).
Dùng `useReducer`, không dùng thư viện quản lý trạng thái.

```
intro ─► asking ─► choosingSpread ─► choosingDeck* ─► shuffling ─► cutting ─► picking ─► revealing ─► reading ─► done
                                                                                                         │
                                                                                         (giai đoạn 3) followUp
* choosingDeck chỉ hiện khi có > 1 bộ bài. choosingReader thêm vào trước shuffling ở giai đoạn 3.
```

| Trạng thái | Giao diện 2D | Khung 3D | Chuyển sang khi |
|---|---|---|---|
| `intro` | Logo, câu chào, nút "Bắt đầu" | Camera bay từ trời xuống hồ | Bấm "Bắt đầu" hoặc hết cảnh (tự bỏ qua nếu đã xem) |
| `asking` | Chọn chủ đề (chip) + ô câu hỏi (≤ 200 ký tự, **không bắt buộc**) + câu hỏi mẫu | Đèn lồng cháy nhẹ | Bấm "Gửi câu hỏi" |
| `choosingSpread` | Danh sách kiểu trải; kiểu **gợi ý** đứng đầu | Hình mờ vị trí các lá trên bàn | Chọn kiểu |
| `choosingDeck` | Thẻ chọn bộ bài | Mặt sau bài đổi theo | Chọn bộ |
| `shuffling` | Nút tròn "Giữ để xáo" + thanh tiến độ + nút "Xáo giúp tôi" | Bộ bài xáo | Thả tay sau ≥ 1 giây, hoặc bấm nút thay thế |
| `cutting` | Chữ "Vuốt để cắt bài" + nút "Bỏ qua" | Bộ bài tách 3 chồng | Chọn 1 chồng |
| `picking` | "Chọn thêm N lá" + nút "Để trực giác chọn" | 78 lá xòe vòng cung | Đủ số lá |
| `revealing` | Nút "Lật tất cả" | Từng lá lật | Đủ lá đã lật |
| `reading` | Bảng lời giải (mục 11) | Camera đi qua từng lá, nối chòm sao | Đọc xong |
| `done` | Nút: Lưu nhật ký · Chia sẻ ảnh · Bói lại · Hỏi tiếp (GĐ 3) | Cảnh tĩnh | — |

**Luôn có:** nút *Quay lại* (về bước trước, trừ sau khi đã rút) và nút *Bỏ qua hiệu ứng* (nhảy thẳng tới kết quả 2D).

### 5.2 Gợi ý kiểu trải (giai đoạn 1 — không cần AI)

Quy tắc đơn giản theo chủ đề + từ khoá trong câu hỏi:
- Có "hay", "hoặc", "nên chọn", "A hay B" → **Hai lựa chọn**
- Có "có nên", "liệu", "có… không" → **Có / Không**
- Chủ đề Tình yêu + có "người ấy", "anh ấy", "cô ấy", "chúng tôi" → **Hai người**
- Có "năm nay", "12 tháng", "năm tới" → **12 tháng tới**
- Câu hỏi trống → **Ba lá thời gian**
- Còn lại → **Gỡ một vấn đề**

Giai đoạn 3: AI gợi ý thay quy tắc này; quy tắc vẫn giữ làm dự phòng.

### 5.3 Tính ngẫu nhiên (quan trọng — phải trung thực)

- Thứ tự bộ bài được xáo bằng **Fisher–Yates** với `crypto.getRandomValues` tại **lúc người dùng thả tay** khỏi nút xáo.
- Nếu bật *Lá ngược*: mỗi lá được gán ngược/xuôi xác suất 50% ngay lúc xáo.
- Cắt bài: chồng được chọn **thật sự** đưa lên đầu mảng.
- Chạm lá thứ `i` trên vòng cung → lấy đúng phần tử thứ `i` của mảng đã xáo.
- "Để trực giác chọn" → chọn ngẫu nhiên một chỉ số chưa rút.
- **Hiệu ứng chỉ là trình diễn**, không quyết định kết quả. Không bao giờ "chọn lá đẹp" cho người dùng.
- Hàm xáo đặt ở `src/lib/random.ts`, có kiểm thử: 100.000 lần xáo, mỗi lá xuất hiện ở vị trí 0 với tần suất ≈ 1/78 (sai lệch < 5%).

### 5.4 Cài đặt (lưu trên máy)

- Lá ngược: bật/tắt (mặc định **bật**)
- Bộ bài: 78 lá / chỉ 22 lá Ẩn chính (mặc định 78)
- Lật: từng lá / lật tất cả cuối cùng (mặc định từng lá)
- Hiệu ứng: Tự động / Cao / Vừa / Thấp / Tắt (2D) (mặc định Tự động — mục 13)
- Âm thanh: bật/tắt (mặc định **tắt**)
- Rung: bật/tắt (mặc định bật, chỉ Android)

---

## 6. Khung cảnh 3D — đặc tả kỹ thuật

### 6.1 Đơn vị & trục

- 1 đơn vị = 10 cm thật. Trục Y hướng lên. Mặt bàn ở `y = 0`, tâm bàn tại gốc toạ độ.
- Canvas 3D chiếm toàn màn hình, nằm **dưới** giao diện 2D (`z-index` thấp hơn). Giao diện 2D là HTML thường.

### 6.2 Danh sách vật thể (scene graph)

```
Scene
├── Bầu trời: nền gradient + 2.000 ngôi sao (Points) + mặt trăng (sprite phát sáng)
├── Mặt hồ: mặt phẳng lớn, shader phản chiếu trăng + gợn sóng        [tắt ở mức Thấp]
├── Hoa sen: 6–10 cái, dùng instancing (vẽ nhiều bản sao một lần)     [Vừa: 4, Thấp: 0]
├── Thuỷ tạ: sàn gỗ, 4 cột, mái (low-poly, tối giản)
├── Đèn lồng: 3 cái, mỗi cái 1 PointLight màu đèn lồng, lắc nhẹ       [Thấp: 1 đèn]
├── Rèm lụa: 2 tấm, mặt phẳng uốn bằng shader gió                   [tắt ở mức Thấp]
├── Bàn + khăn lụa chàm
├── Bộ bài: 78 lá (InstancedMesh khi nằm chồng; tách thành Mesh khi đã rút)
├── Đom đóm: 60 hạt (Points)                                         [Vừa: 30, Thấp: 12]
├── Khói trầm: 1 dải hạt                                              [tắt ở mức Thấp]
└── Chòm sao kết nối: đường sáng giữa các lá đã rút (Line)
```

### 6.3 Ánh sáng

- `AmbientLight` màu sương `#2B3557`, cường độ 0.4
- `DirectionalLight` (trăng) `#CFE0FF`, cường độ 0.8, từ trên–sau–trái. Bóng đổ chỉ ở mức Cao.
- `PointLight` đèn lồng `#FFB067`, cường độ 1.2, tầm 6, nhấp nháy ±8% theo nhiễu chậm.
- Hậu kỳ (post-processing): Bloom (ngưỡng 0.8) · Vignette nhẹ · Độ sâu trường ảnh chỉ khi zoom vào lá (mức Cao).

### 6.4 Lá bài

- Tỉ lệ 0.58 (rộng : cao). Kích thước: rộng **0.60**, cao **1.03**, dày **0.004**, bo góc 0.04.
- Mặt trước: ảnh lá (texture) + **mặt nạ ánh kim** (vùng khung viền vàng).
- Mặt sau: hoa văn tự thiết kế; mọi lá chung một texture.
- Vật liệu: `MeshPhysicalMaterial`, clearcoat 0.6, roughness 0.45.
- **Shader ánh kim (foil):** trên vùng mặt nạ, cộng một dải màu cầu vồng–vàng theo góc nhìn
  `(normal · viewDir)` + độ nghiêng máy (`uTilt.xy`). Máy tính: dùng vị trí chuột thay cho độ nghiêng.
- Kích thước ảnh: 512×884 cho cảnh thường, 1024×1766 khi zoom. Định dạng WebP (hoặc KTX2 nếu đã duyệt).

### 6.5 Camera (các điểm đặt trước)

| Tên | Vị trí | Nhìn vào | Góc mở |
|---|---|---|---|
| `sky` | (0, 18, 22) | (0, 6, 0) | 50° |
| `lake` | (0, 3.5, 9) | (0, 0.5, 0) | 45° |
| `table` | (0, 4.2, 5.2) | (0, 0, 0) | 42° |
| `fan` | (0, 3.0, 4.6) | (0, 0.2, -0.6) | 45° |
| `spread` | tính theo khung bao các lá đã rút (vừa khít + 15% lề) | tâm khung bao | 40° |
| `focus(card)` | cách lá 1.6, cao hơn 0.8 | tâm lá | 35° |

Chuyển camera dùng `ritual` + `ease-in-out`. Màn hình dọc: lùi camera thêm 25% để lọt khung.
Người dùng **không** tự xoay camera tự do (tránh lạc hướng); chỉ có hiệu ứng nghiêng nhẹ (parallax) theo cảm biến/chuột, tối đa ±3°.

### 6.6 Bố cục vòng cung khi chọn bài

- Số lá `n` = 78 (hoặc 22). Bán kính tối đa `R = 3.2`. Góc trải `A = 150°`.
- Lá `i`: `θ = -A/2 + i·A/(n-1)`, `x = R·sinθ`, `z = -R·cosθ + R + Z`, `y = 0.02 + i·0.0005`, xoay `rotY = -θ`.
- **Vòng cung luôn nằm gọn trong màn hình** (không tràn viền): mỗi khi vào bước chọn bài hoặc đổi kích thước màn hình,
  tính `R` (lớn nhất có thể, từ 3.2 trở xuống) và `Z` (đỉnh vòng cung; màn hình ngang `-1.2`, màn hình dọc thử `-0.5 → -1.25`)
  sao cho các góc của lá ở hai đầu vòng cung chiếu lên màn hình nằm trong ±94% chiều ngang **và** phía trên mép bảng hướng dẫn.
  *(Đã bỏ cách cũ "vòng cung rộng hơn màn hình, kéo để xoay" vì trông như lỗi tràn viền.)*
- **Chạm (điện thoại):** đặt ngón tay lên vòng bài và rê dọc theo vòng — lá dưới ngón tay nhô lên (+0.14 y) và phát sáng viền vàng,
  rung nhẹ khi đổi lá; **thả tay → rút lá đó**. Lá dưới ngón tay được tìm theo **góc trên vòng cung** (giao tia với mặt bàn),
  không dò từng lá, để không bị nhảy giữa các lá mỏng sát nhau.
- Máy tính: rê chuột lên lá → lá nhô; bấm → rút.
- Bàn phím: mũi tên trái/phải chọn lá, Enter rút (mục 14).

---

## 7. Hiệu ứng từng bước

| Bước | Hiệu ứng | Thời lượng | Ghi chú |
|---|---|---|---|
| Mở đầu | Camera `sky` → `lake` → `table`, xuyên qua lớp mây; trăng sáng dần; đèn lồng bật lần lượt | `epic` | Chỉ lần đầu trong ngày; nút "Bỏ qua" hiện sau 0.5s |
| Đặt câu hỏi | Khi gửi: chữ trong ô tách thành hạt sáng, bay vào đèn lồng giữa; lửa bùng lên 1 nhịp | `slow` | Mức Thấp: chữ mờ dần |
| Xáo bài | Giữ nút: bộ bài tách đôi, xáo kiểu bắc cầu lặp lại, tốc độ tăng theo thời gian giữ (tối đa sau 3s). Rung nhẹ 10ms mỗi nhịp (Android) | 1–3s | Thả tay → dồn bài gọn lại |
| Cắt bài | Vuốt ngang: bộ bài trượt thành 3 chồng; chạm 1 chồng → chồng đó nhấc lên đặt trên cùng | `slow` | |
| Xòe bài | Bộ bài trượt ra thành vòng cung từ trái sang phải, mỗi lá trễ 8ms | ~1s | |
| Trực giác | Một lá ngẫu nhiên phát sáng đập nhịp như tim (1.2s/nhịp) | — | Chạm lá đó hoặc bất kỳ lá nào |
| Rút bài | Lá nhấc lên, bay theo đường cong Bezier tới vị trí trải bài, kéo vệt bụi vàng; vị trí đó sáng lên | `slow` | |
| Lật bài | Xoay 180° quanh trục dọc, hơi nâng lên giữa chừng; ánh trăng lướt qua mặt lá | `ritual` | Lá Ẩn chính: thêm khoảnh khắc mục 8 |
| Lá ngược | Lật xong, lá **xoay chậm thêm 180°** trong mặt bàn; ánh sáng lá dịu đi 20%; dưới mặt hồ hiện bóng phản chiếu | `slow` | Người dùng hiểu "ngược" mà không cần đọc |
| Giải bài | Camera `focus` lần lượt từng lá theo thứ tự vị trí, chữ hiện dần đồng thời | theo nhịp đọc | Người dùng bấm "Tiếp" hoặc tự chạy |
| Chòm sao | Sau lá cuối: các lá nối với nhau bằng đường sáng mảnh, xuất hiện tuần tự; camera lùi về `spread` | `epic` | Đường nối mô tả quan hệ (mục 11.3) |
| Kết thúc | Đom đóm tụ lại quanh bộ trải bài rồi tản ra | `slow` | |

---

## 8. 22 khoảnh khắc lá Ẩn chính

Khi lật một lá Ẩn chính: khung cảnh đổi trong `epic` (2.4s) rồi **từ từ trở lại bình thường**.
Mỗi khoảnh khắc chỉ chạy **một lần mỗi lần bói** cho mỗi lá. Mức Thấp: chỉ đổi màu ánh sáng.

| # | Lá | Khoảnh khắc |
|---|---|---|
| 0 | Chàng Khờ (The Fool) | Gió nổi, cánh hoa trắng bay ngang màn hình |
| 1 | Nhà Ảo Thuật (The Magician) | 4 tia sáng (đỏ, xanh, vàng, trắng) xoáy quanh lá rồi nhập vào |
| 2 | Nữ Tư Tế (The High Priestess) | Mặt hồ phẳng lặng như gương, trăng phản chiếu rõ nét |
| 3 | Hoàng Hậu (The Empress) | Hoa sen trên hồ đồng loạt nở |
| 4 | Hoàng Đế (The Emperor) | Ánh sáng chuyển đỏ cam, đá viền bàn hiện lên vững chãi |
| 5 | Giáo Hoàng (The Hierophant) | Tiếng chuông chùa xa (âm thanh), quầng sáng vàng tròn sau lá |
| 6 | Tình Nhân (The Lovers) | Hai đom đóm bay vòng quanh nhau rồi hợp làm một |
| 7 | Cỗ Xe (The Chariot) | Vệt sáng lao nhanh từ trái sang phải, gió kéo rèm |
| 8 | Sức Mạnh (Strength) | Ánh sáng ấm như nắng chiều, nhịp thở chậm của ánh đèn |
| 9 | Ẩn Sĩ (The Hermit) | Mọi đèn tắt, chỉ còn một ngọn đèn nhỏ trên lá |
| 10 | Bánh Xe Số Phận (Wheel of Fortune) | Chòm sao trên trời xoay một vòng |
| 11 | Công Lý (Justice) | Đường sáng dọc chia đôi màn hình, cân bằng hai bên |
| 12 | Người Treo Ngược (The Hanged Man) | Khung cảnh lật ngược nhẹ 8° rồi trở lại |
| 13 | Cái Chết (Death) | Cánh sen rơi, tan thành hạt sáng — **không** dùng hình đáng sợ |
| 14 | Tiết Độ (Temperance) | Hai dòng nước sáng chảy qua lại giữa hai đèn lồng |
| 15 | Ác Quỷ (The Devil) | Ánh sáng chuyển đỏ sẫm, bóng đổ dài, khói dày hơn |
| 16 | Toà Tháp (The Tower) | Tia chớp xa, màn hình rung nhẹ 1 nhịp (tắt khi giảm chuyển động) |
| 17 | Ngôi Sao (The Star) | Mưa sao băng nhẹ, mặt hồ lấp lánh |
| 18 | Mặt Trăng (The Moon) | Sương dâng từ mặt hồ, trăng to và sáng hơn |
| 19 | Mặt Trời (The Sun) | Ánh vàng ấm tràn khắp cảnh như bình minh |
| 20 | Phán Xét (Judgement) | Cột sáng từ trời chiếu xuống lá, tiếng chuông gió |
| 21 | Thế Giới (The World) | Vòng sáng hoa sen bao quanh lá, đom đóm xoay thành vòng tròn |

Tên tiếng Việt các lá: dùng đúng bảng trên trong toàn bộ trang.

---

## 9. Các kiểu trải bài

Toạ độ `(x, y)` tính theo **đơn vị lá bài** trên mặt bàn (x sang phải, y lùi về phía xa).
`rot` = xoay trong mặt bàn (độ). Bố cục tự co cho vừa camera `spread`.

| slug | Tên | Số lá | Vị trí (thứ tự · nhãn · ý nghĩa · toạ độ) | Gợi ý dùng |
|---|---|---|---|---|
| `mot-la` | Một lá | 1 | 1 Thông điệp · (0,0) | Câu hỏi nhanh |
| `co-hay-khong` | Có hay Không | 1 | 1 Câu trả lời · (0,0) | Câu hỏi đóng |
| `ba-la-thoi-gian` | Dòng thời gian | 3 | 1 Quá khứ (-1.2,0) · 2 Hiện tại (0,0) · 3 Tương lai (1.2,0) | Mặc định |
| `go-van-de` | Gỡ một vấn đề | 3 | 1 Vấn đề (-1.2,0) · 2 Trở ngại (0,0) · 3 Lời khuyên (1.2,0) | |
| `hai-lua-chon` | Hai lựa chọn | 5 | 1 Hiện trạng (0,-1.3) · 2 Lựa chọn A (-1.2,0) · 3 Kết quả A (-1.2,1.3) · 4 Lựa chọn B (1.2,0) · 5 Kết quả B (1.2,1.3) | A hay B |
| `hai-nguoi` | Hai người | 5 | 1 Bạn (-1.2,-0.7) · 2 Người ấy (1.2,-0.7) · 3 Sợi dây kết nối (0,0) · 4 Thử thách (0,1.3) · 5 Hướng đi (0,-1.5) | Tình yêu, hợp tác |
| `muc-tieu` | Mục tiêu | 5 | 1 Mục tiêu (0,1.3) · 2 Điểm mạnh (-1.2,0) · 3 Trở ngại (1.2,0) · 4 Hành động (0,0) · 5 Kết quả (0,-1.3) | |
| `mong-ngua` | Móng ngựa | 7 | Hình chữ V: 1 Quá khứ · 2 Hiện tại · 3 Điều ẩn giấu · 4 Trở ngại · 5 Người xung quanh · 6 Lời khuyên · 7 Kết quả · toạ độ: (-3,1.2) (-2,0.4) (-1,-0.2) (0,-0.5) (1,-0.2) (2,0.4) (3,1.2) | |
| `celtic-cross` | Chữ thập Celtic | 10 | 1 Hiện tại (0,0) · 2 Thử thách (0,0,rot 90) · 3 Gốc rễ (0,-1.3) · 4 Quá khứ gần (-1.2,0) · 5 Mục tiêu (0,1.3) · 6 Tương lai gần (1.2,0) · 7 Bản thân (2.8,-1.95) · 8 Môi trường (2.8,-0.65) · 9 Hy vọng & lo sợ (2.8,0.65) · 10 Kết quả (2.8,1.95) | Câu hỏi lớn |
| `muoi-hai-thang` | 12 tháng tới | 13 | 1 Chủ đề năm (0,0) · 2–13 Tháng 1→12 đặt trên vòng tròn bán kính 2.6, bắt đầu từ trên cùng, theo chiều kim đồng hồ | Đầu năm, Tết |
| `la-hom-nay` | Lá bài hôm nay | 1 | 1 Năng lượng hôm nay · (0,0) | Chỉ ở `/la-bai-hom-nay` |

**Lá bài hôm nay:** mỗi thiết bị 1 lá/ngày theo giờ Việt Nam (`Asia/Ho_Chi_Minh`), lưu trên máy, giữ nguyên đến 0:00 hôm sau.

**Có / Không:** mỗi lá có trường `yesNo` (`co` | `khong` | `co-the`). Lá ngược: `co` → `co-the`, `co-the` → `khong`, `khong` giữ nguyên.

---

## 10. Dữ liệu

Toàn bộ dữ liệu lá bài, trải bài là **tệp JSON tĩnh** trong `src/data/`. Kiểu dữ liệu viết bằng TypeScript ở `src/types/`.

### 10.1 Lá bài — `src/data/cards.json`

```ts
type Topic = 'tong-quat' | 'tinh-yeu' | 'cong-viec' | 'tai-chinh' | 'suc-khoe' | 'gia-dinh' | 'hoc-tap';

interface Card {
  id: string;              // 'major-00', 'cups-01' … 'pentacles-14'
  slug: string;            // 'chang-kho', 'at-coc' … (dùng cho URL)
  arcana: 'major' | 'minor';
  suit: 'cups' | 'wands' | 'swords' | 'pentacles' | null;
  number: number;          // 0–21 với major; 1–14 với minor (11 Tiểu Đồng, 12 Kỵ Sĩ, 13 Hoàng Hậu, 14 Vua)
  nameVi: string;          // 'Chàng Khờ'
  nameEn: string;          // 'The Fool'
  element: 'lua' | 'nuoc' | 'khi' | 'dat' | null;   // Gậy=lửa, Cốc=nước, Kiếm=khí, Tiền=đất
  keywords: { upright: string[]; reversed: string[] };   // 3–5 từ mỗi chiều
  summary: { upright: string; reversed: string };       // 1 câu
  meaning: Record<Topic, { upright: string; reversed: string }>;  // 2–4 câu mỗi ô
  advice: { upright: string; reversed: string };
  yesNo: 'co' | 'khong' | 'co-the';
  image: { rws: string; visconti?: string };            // đường dẫn trong /public/cards/
  imageCredit: string;     // nguồn + giấy phép
}
```

**Tên nhóm:** Gậy (Wands) · Cốc (Cups) · Kiếm (Swords) · Tiền (Pentacles).
**Nội dung nghĩa lá bài phải tự viết** (hoặc AI viết rồi người duyệt). Không sao chép từ website hay sách khác.
Văn phong: ấm áp, gợi mở, dùng "bạn", tránh khẳng định tuyệt đối ("chắc chắn", "nhất định").

### 10.2 Trải bài — `src/data/spreads.json`

```ts
interface Spread {
  slug: string; nameVi: string; description: string; cardCount: number;
  positions: { index: number; label: string; meaning: string; x: number; y: number; rot?: number }[];
  topics: Topic[];         // chủ đề phù hợp
  phase: 1 | 2 | 3 | 4;    // giai đoạn mở
}
```

### 10.3 Lần bói — lưu trong máy

```ts
interface Reading {
  id: string;                 // crypto.randomUUID()
  createdAt: string;          // ISO, giờ máy
  topic: Topic;
  question: string;           // có thể rỗng
  spreadSlug: string;
  deckId: 'rws' | 'visconti';
  readerId?: string;          // giai đoạn 3
  cards: { cardId: string; reversed: boolean; positionIndex: number }[];
  interpretation: { source: 'static' | 'ai'; text: string };
  followUps?: { q: string; a: string; at: string }[];  // giai đoạn 3
  journal?: { note: string; mood?: 1|2|3|4|5; checkedAt?: string; cameTrue?: 'dung' | 'mot-phan' | 'khong' };
  favorite?: boolean;
}
```

### 10.4 Thầy bói AI (giai đoạn 3) — `src/data/readers.json`

Nhân vật **tự sáng tác**, không trùng tên/ảnh với đối thủ.

| id | Tên | Giọng | Hợp với |
|---|---|---|---|
| `ba-nguyet` | Bà Nguyệt | Hiền, ấm, kể như bà kể chuyện | Mặc định, người mới |
| `thay-suong` | Thầy Sương | Ẩn dụ, thơ, nhiều hình ảnh thiên nhiên | Người thích chiêm nghiệm |
| `minh` | Minh | Lý trí, gạch đầu dòng, đi thẳng vào hành động | Công việc, tài chính |
| `co-sen` | Cô Sen | Dịu dàng, chữa lành, hỏi lại cảm xúc | Tình yêu, gia đình |
| `lua` | Lửa | Thẳng thắn, thách thức giả định | Người muốn nghe sự thật |

Mỗi nhân vật: `{ id, name, avatar, tagline, systemStyle, sampleLine, premium: boolean }`.

---

## 11. Lời giải

### 11.1 Cấu trúc hiển thị (cả bản soạn sẵn và AI)

1. **Câu tóm tắt** (1–2 câu, chữ `h3`, màu `gold-400`)
2. **Từng vị trí:** tên vị trí → ảnh nhỏ lá → tên lá (xuôi/ngược) → 2–4 câu
3. **Bức tranh chung** (chòm sao): quan hệ giữa các lá
4. **Lời khuyên hành động** (1–3 gạch đầu dòng)
5. **Dòng miễn trừ** (chữ `small`, `ivory-300`)

### 11.2 Bản soạn sẵn (giai đoạn 1 — luôn có, kể cả khi đã có AI)

Ghép từ dữ liệu theo mẫu, ở `src/lib/interpret.ts`:
- Từng vị trí: `"Ở vị trí {label} — {meaning của vị trí}, bạn gặp {nameVi}{ ' (ngược)' }. {card.meaning[topic][chiều]}"`
- Tóm tắt dựa trên **dấu hiệu tổng hợp**:
  - Số lá Ẩn chính ≥ một nửa → "Đây là giai đoạn có nhiều chuyển biến lớn, vượt ngoài những việc thường ngày."
  - Một nhóm chiếm đa số → câu theo nguyên tố (Cốc: cảm xúc; Gậy: hành động, đam mê; Kiếm: suy nghĩ, mâu thuẫn; Tiền: vật chất, công việc).
  - Lá ngược ≥ một nửa → "Nhiều năng lượng đang bị chặn hoặc hướng vào bên trong."
- Lời khuyên: lấy `advice` của lá ở vị trí cuối (hoặc vị trí "Lời khuyên" nếu có).
- Nội dung phải **cố định** với cùng bộ lá (không ngẫu nhiên câu chữ).

### 11.3 Đường nối chòm sao

Nối các lá theo thứ tự vị trí. Màu đường nối:
- Hai lá cùng nhóm/nguyên tố → `gold-400` (hỗ trợ nhau)
- Nguyên tố đối nghịch (Lửa–Nước, Khí–Đất) → `lantern-500` (căng thẳng)
- Còn lại → `ivory-300` mờ 50%

### 11.4 Bản AI (giai đoạn 3)

- Gọi từ **phía máy chủ** (Next.js Route Handler `src/app/api/reading/route.ts`). Khoá API ở `.env`, **không** gửi lên trình duyệt.
- Mô hình: `CHƯA ĐIỀN` (đề xuất: Claude, bản mới nhất phù hợp chi phí).
- Đầu vào gửi AI: chủ đề, câu hỏi, kiểu trải, từng vị trí + lá + chiều, nghĩa soạn sẵn của lá (làm nền), giọng thầy bói.
- Yêu cầu bắt buộc trong lời nhắc hệ thống (system prompt): trả lời tiếng Việt; không khẳng định tương lai chắc chắn; không lời khuyên y tế/pháp lý/tài chính cụ thể; không bịa lá không có trong trải bài; theo đúng cấu trúc 11.1; ≤ 450 từ.
- Trả về dạng **stream** (chữ chạy dần) để khớp hiệu ứng camera.
- Hỏi tiếp: gửi lại toàn bộ lần bói + lịch sử hỏi đáp; tối đa theo gói (mục 20, giai đoạn 4).
- **AI lỗi / hết lượt / quá 20 giây → hiện bản soạn sẵn**, kèm dòng "Thầy bói đang bận, đây là lời giải từ sách bài." Không bao giờ hiện lỗi kỹ thuật thô.
- Giới hạn tần suất: theo thiết bị (lưu mã thiết bị ẩn danh) + theo IP ở máy chủ.

### 11.5 An toàn

Trước khi bói (cả bản soạn sẵn), kiểm tra câu hỏi theo danh sách từ khoá nhạy cảm
(tự tử, tự làm hại, muốn chết, bạo hành, có thai không, bệnh nặng, kiện tụng…):
- Nhóm **tự hại / tuyệt vọng** → **không bói**, hiện thông điệp quan tâm + số đường dây hỗ trợ: `CHƯA ĐIỀN — cần xác minh số chính xác trước khi đưa lên`.
- Nhóm **y tế / pháp lý / tài chính lớn** → vẫn bói, nhưng thêm khung nhắc "Hãy hỏi ý kiến bác sĩ / luật sư / chuyên gia".

---

## 12. Âm thanh

- **Mặc định tắt.** Chỉ phát sau khi người dùng bấm nút loa. Nút loa luôn nhìn thấy ở góc trên phải. Lựa chọn lưu trên máy.
- Lớp nền: tiếng nước + côn trùng đêm, lặp liền mạch, âm lượng 30%.
- Hiệu ứng: xáo bài (sột soạt), rút bài (vút nhẹ), lật (chuông gió), lá Ẩn chính (chuông/âm trầm theo mục 8), chòm sao (chuông ngân).
- Tạm dừng khi chuyển tab (`visibilitychange`).
- Dùng Web Audio API có sẵn của trình duyệt. Tệp `.mp3` + `.ogg`, mỗi hiệu ứng < 60 KB, nhạc nền < 800 KB, tải sau cùng.
- Mọi tệp âm thanh phải có nguồn + giấy phép (mục 18).

---

## 13. Hiệu năng & mức chất lượng

### 13.1 Bốn mức

| Mức | Bật | Khi nào |
|---|---|---|
| **Cao** | Tất cả: mặt hồ phản chiếu, bóng đổ, bloom, độ sâu trường ảnh, 60 đom đóm, rèm, khói | Máy tính, iPhone ≥ 12, Android cao cấp |
| **Vừa** | Mặt hồ đơn giản, bloom nhẹ, 30 đom đóm, không bóng, không khói | Mặc định trên điện thoại & trình duyệt trong Zalo/Facebook |
| **Thấp** | Không mặt hồ, không hậu kỳ, 12 đom đóm, 1 đèn, độ phân giải 0.75× | Máy yếu |
| **2D** | Không WebGL. Lá bài lật bằng CSS 3D, nền ảnh tĩnh + hạt CSS | WebGL lỗi, giảm chuyển động, hoặc người dùng chọn |

### 13.2 Tự chọn mức (`src/lib/quality.ts`)

1. Không có WebGL → **2D**.
2. `prefers-reduced-motion` → **2D**.
3. Trình duyệt trong app (user agent có `Zalo`, `FBAN`, `FBAV`, `Instagram`, `TikTok`) → bắt đầu ở **Vừa**.
4. `navigator.hardwareConcurrency ≤ 4` hoặc `deviceMemory ≤ 3` → **Thấp**.
5. Đo FPS 2 giây đầu: trung bình < 40 → hạ 1 mức; < 25 → hạ 2 mức. Không tự nâng mức.
6. Người dùng chọn trong Cài đặt → ghi đè tất cả.

### 13.3 Ngân sách (phải kiểm tra mỗi giai đoạn)

- Chữ và nút hiện (LCP) **< 2.5 giây** trên 4G giả lập.
- JS tải đầu (không gồm 3D) **< 250 KB** (đã nén gzip).
- Gói 3D **tải lười** (lazy load — chỉ tải khi cần) **< 650 KB** gzip.
- Tổng tải tới khi thấy khung cảnh đầu **< 3 MB**. Ảnh 78 lá chỉ tải khi xòe bài (mặt sau dùng chung) và khi lật (mặt trước).
- Giữ **≥ 30 FPS** ở mức Vừa trên Android tầm trung (ví dụ Samsung A-series 2–3 năm tuổi).
- `devicePixelRatio` tối đa 2 (Cao), 1.5 (Vừa), 1 (Thấp).
- Dừng vòng vẽ khi tab ẩn hoặc canvas ra khỏi màn hình.

---

## 14. Trợ năng (accessibility)

- **Mọi thao tác cử chỉ đều có nút thay thế:** "Xáo giúp tôi", "Bỏ qua cắt bài", "Để trực giác chọn", "Lật tất cả".
- Bàn phím: Tab đi qua mọi nút; vòng cung bài dùng ← → và Enter; Esc đóng hộp thoại.
- Kết quả rút/lật được đọc cho trình đọc màn hình qua vùng `aria-live="polite"`: "Lá thứ 2, vị trí Hiện tại: Mặt Trăng, ngược."
- Canvas 3D có `aria-hidden="true"`; mọi thông tin quan trọng đều có ở HTML.
- Viền tiêu điểm (focus) rõ: 2px `gold-400`, lệch 2px.
- Không nhấp nháy quá 3 lần/giây (tia chớp lá Toà Tháp: 1 lần).
- Chữ phóng to 200% không vỡ bố cục.

---

## 15. Lưu trữ & quyền riêng tư

| Khoá `localStorage` | Nội dung | Giai đoạn |
|---|---|---|
| `tarot.v1.settings` | Cài đặt (mục 5.4) | 1 |
| `tarot.v1.readings` | Mảng `Reading`, tối đa 200, cũ nhất bị xoá trước | 2 |
| `tarot.v1.daily` | `{ date: 'YYYY-MM-DD', cardId, reversed }` | 2 |
| `tarot.v1.introSeen` | Ngày đã xem cảnh mở đầu | 1 |
| `tarot.v1.deviceId` | Mã ẩn danh ngẫu nhiên (chỉ để giới hạn lượt AI) | 3 |

- Đọc/ghi qua một lớp duy nhất `src/lib/storage.ts` (có kiểm tra phiên bản, lỗi JSON → bỏ qua dữ liệu hỏng, không làm sập trang).
- Nhật ký có nút **"Xoá toàn bộ lịch sử"** và **"Xuất ra tệp"** (JSON).
- Câu hỏi của người dùng là dữ liệu riêng tư: chỉ gửi lên máy chủ khi dùng AI (giai đoạn 3), không lưu trên máy chủ quá thời gian xử lý, trừ khi đã có tài khoản và người dùng bật đồng bộ (giai đoạn 4).
- **Không** gắn mã theo dõi quảng cáo. Thống kê truy cập (nếu cần) chỉ dùng loại không cookie: `CHƯA ĐIỀN`.
- Khoá API, mật khẩu → `.env`, và `.env` nằm trong `.gitignore`.

---

## 16. Chia sẻ ảnh kết quả (giai đoạn 2)

- Hai khổ: **1080×1920** (story Zalo/Facebook/TikTok) và **1200×630** (ảnh xem trước khi dán link).
- Bố cục story: nền khung cảnh (chụp từ canvas) → tên kiểu trải → các lá đã rút → câu tóm tắt → tên trang + đường dẫn ngắn.
- **Không** in câu hỏi của người dùng lên ảnh (riêng tư), trừ khi họ tích chọn "Hiện câu hỏi".
- Cách làm: vẽ lại bằng Canvas 2D (ghép ảnh canvas 3D + chữ). Chia sẻ bằng Web Share API (có tệp); không hỗ trợ → tải ảnh về.
- Mỗi trang lá bài `/la-bai/[slug]` có ảnh xem trước (OG image) riêng, tạo sẵn lúc build.

---

## 17. SEO

- Mỗi trang có `title`, `description` riêng, tiếng Việt, chứa từ khoá chính
  (ví dụ trang chủ: *"Bói bài Tarot online miễn phí — Rút bài 3D, lời giải chi tiết"*).
- 78 trang lá bài + 11 trang kiểu trải được **tạo tĩnh lúc build** (đọc được khi chưa chạy JS).
- Dưới mỗi công cụ: bài viết ngắn (300–600 từ) + 4–6 câu hỏi thường gặp, đánh dấu dữ liệu có cấu trúc `FAQPage`.
- `sitemap.xml`, `robots.txt`, đường dẫn chuẩn (canonical).
- Khung cảnh 3D không chặn việc hiển thị chữ (mục 13.3).

---

## 18. Tài nguyên & bản quyền

**Quy tắc:** mọi tài nguyên bên ngoài phải được **chủ dự án duyệt** trước khi tải, và ghi vào `README.md`
(mục "Nguồn tài nguyên") gồm: tên, đường dẫn gốc, tác giả, giấy phép, ngày tải.
**Cấm** lấy từ: website tarot khác, Pinterest, Google Images, YouTube, nhạc pop/nhạc phim.

| Loại | Nguồn được phép | Giấy phép | Lưu ý |
|---|---|---|---|
| Ảnh Rider–Waite–Smith | Wikimedia Commons — bản quét **ấn bản 1909** (tranh Pamela Colman Smith) | Phạm vi công cộng | **Không** dùng các bản tô màu lại về sau (ví dụ bản của U.S. Games) — còn bản quyền. Kiểm tra trang mô tả từng tệp |
| Ảnh Visconti–Sforza | Wikimedia Commons, bộ sưu tập bảo tàng (Morgan Library, Accademia Carrara…) có ghi phạm vi công cộng | Phạm vi công cộng | Kiểm tra từng tệp; một số bảo tàng giới hạn ảnh độ phân giải cao |
| Mô hình 3D | Poly Haven, Kenney, Sketchfab (lọc CC0) | CC0 | Ưu tiên tự dựng hình đơn giản (low-poly) |
| Vật liệu (gỗ, lụa, giấy) | Poly Haven, ambientCG | CC0 | |
| Âm thanh | Freesound (lọc CC0) | CC0 | Nếu dùng CC-BY phải ghi tên tác giả trên trang |
| Font | Google Fonts | SIL OFL | Đã chọn ở mục 3.2 |
| Khung viền, mặt sau lá, logo | **Tự thiết kế** hoặc đặt họa sĩ | Thuộc chủ dự án | Đây là phần tạo thương hiệu |
| Chân dung thầy bói AI | Đặt họa sĩ hoặc tự vẽ | Thuộc chủ dự án | Ảnh do AI tạo: quyền sở hữu chưa rõ — hỏi chủ dự án trước |

Xử lý ảnh lá bài (script ở `scripts/`): cắt viền thừa → chỉnh màu ấm thống nhất → ghép khung tự thiết kế → xuất WebP 2 kích thước (mục 6.4) + tạo mặt nạ ánh kim.

---

## 19. Công nghệ & cấu trúc thư mục

### 19.1 Thư viện (cần chủ dự án duyệt trước khi cài)

| Thư viện | Vai trò | Giai đoạn | Trạng thái |
|---|---|---|---|
| `next`, `react`, `react-dom`, `typescript` | Khung trang web | 1 | Chờ duyệt |
| `tailwindcss` | CSS theo token | 1 | Chờ duyệt |
| `framer-motion` | Chuyển động giao diện 2D | 1 | Chờ duyệt |
| `lucide-react` | Biểu tượng (icon) | 1 | Chờ duyệt |
| `three`, `@react-three/fiber` | Dựng khung cảnh 3D trong React | 1 | Chờ duyệt |
| `@react-three/drei` | Công cụ 3D có sẵn (camera, sương, chữ…) | 1 | Chờ duyệt |
| `@react-three/postprocessing` | Bloom, vignette, độ sâu | 2 | Chờ duyệt |
| `@anthropic-ai/sdk` | Gọi AI giải bài | 3 | Chờ duyệt |
| `@supabase/supabase-js` | Tài khoản, đồng bộ | 4 | Chờ duyệt |

Không dùng: jQuery, thư viện UI lớn (MUI, Ant Design), thư viện quản lý trạng thái (Redux, Zustand) khi `useReducer` + Context còn đủ.

### 19.2 Cấu trúc thư mục

```
.
├── DESIGN.md                    ← tệp này
├── CLAUDE.md                    ← quy tắc làm việc (trỏ về tệp này)
├── README.md                    ← cách chạy + nguồn tài nguyên
├── public/
│   ├── cards/rws/               ← 78 ảnh WebP (sm + lg)
│   ├── cards/visconti/
│   ├── cards/back.webp, foil-mask.webp
│   ├── scene/                   ← texture, mô hình 3D
│   └── audio/
├── scripts/                     ← xử lý ảnh, tạo OG image
└── src/
    ├── app/                     ← các trang theo mục 4
    │   ├── page.tsx
    │   ├── boi/page.tsx
    │   ├── la-bai/[slug]/page.tsx
    │   └── api/reading/route.ts            (giai đoạn 3)
    ├── components/
    │   ├── ui/                  ← Button, Chip, Sheet, Dialog, TextArea, Toggle
    │   ├── reading/             ← AskStep, SpreadPicker, ShuffleButton, PickHint, InterpretationPanel
    │   ├── scene/               ← SceneRoot, Sky, Lake, Pavilion, Lanterns, Fireflies, Deck, Card3D,
    │   │                           FanLayout, SpreadLayout, Constellation, MajorMoments/
    │   ├── fallback2d/          ← Card2D, Deck2D (mức 2D)
    │   └── layout/              ← BottomNav, TopBar, SoundToggle
    ├── shaders/                 ← foil.glsl, lake.glsl, silk.glsl
    ├── data/                    ← cards.json, spreads.json, readers.json, sensitive-words.json
    ├── lib/                     ← random.ts, interpret.ts, storage.ts, quality.ts, audio.ts,
    │                               suggestSpread.ts, safety.ts, share.ts
    ├── state/                   ← readingMachine.ts (useReducer), SettingsContext.tsx
    └── types/                   ← card.ts, spread.ts, reading.ts
```

**Quy tắc code:**
- Mỗi tệp component ≤ 200 dòng. Lớn hơn → tách.
- Phần 3D (`components/scene/`) **không** chứa chữ hiển thị cho người dùng; chữ để ở HTML.
- Gói 3D nạp bằng `next/dynamic` với `ssr: false`.
- Toạ độ, thời lượng, màu trong 3D lấy từ `src/lib/tokens.ts` (sinh ra từ mục 3), không viết số trực tiếp rải rác.

---

## 20. Lộ trình & tiêu chí hoàn thành

> Giai đoạn hiện tại: **Giai đoạn 0** (chưa có mã nguồn). Mỗi giai đoạn chia thành bước nhỏ;
> xong bước nào, người dùng chạy thử rồi mới làm bước sau.

### Giai đoạn 0 — Bản thử cảm giác (1 tệp HTML, không cài gì)
- Nền tối + đom đóm → giữ để xáo → xòe vòng cung → chọn 3 lá → lật có ánh kim → khoảnh khắc lá Mặt Trăng.
- ✅ Xong khi: mở bằng link trong Zalo trên 2–3 điện thoại thật thấy mượt (≥ 30 FPS) và chủ dự án thích cảm giác.

### Giai đoạn 1 — Lõi bói
1. Khởi tạo dự án, Tailwind theo token mục 3, font, thanh điều hướng.
2. Dữ liệu `cards.json` (78 lá, đủ nghĩa) + `spreads.json` (4 kiểu: `mot-la`, `co-hay-khong`, `ba-la-thoi-gian`, `go-van-de`).
3. Máy trạng thái luồng bói + giao diện 2D các bước.
4. Bản 2D (Card2D) chạy trọn luồng — **làm trước 3D** để luôn có bản dự phòng.
5. Khung cảnh 3D mức Vừa: trời, bàn, đèn, đom đóm, bộ bài, xáo, cắt, vòng cung, rút, lật, ánh kim.
6. Lời giải soạn sẵn (mục 11.2) + kiểm tra an toàn (11.5).
7. Tự chọn mức chất lượng (13.2), cài đặt (5.4), âm thanh (12).
- ✅ Xong khi: bói trọn vẹn 4 kiểu trên điện thoại thật; F5 giữ cài đặt; mức 2D chạy khi tắt WebGL; đạt ngân sách 13.3; không có chữ không dấu.

### Giai đoạn 2 — Gắn bó
- Lá bài hôm nay · Thư viện 78 lá · Trang kiểu trải · Thêm 6 kiểu trải còn lại · Nhật ký + ghi chú + "điều này có đúng không?" · Ảnh chia sẻ · 22 khoảnh khắc Ẩn chính · mức Cao + hậu kỳ · bộ Visconti · SEO.
- ✅ Xong khi: 78 trang lá + 11 trang kiểu trải tạo tĩnh; ảnh chia sẻ đúng 2 khổ; nhật ký xoá/xuất được.

### Giai đoạn 3 — AI
- Route AI phía máy chủ · stream lời giải · 5 thầy bói · hỏi tiếp · AI gợi ý kiểu trải · giới hạn lượt · dự phòng bản soạn sẵn.
- ✅ Xong khi: tắt khoá API → trang vẫn bói được bằng bản soạn sẵn; không lộ khoá ở trình duyệt.

### Giai đoạn 4 — Mở rộng & thu phí
- Tài khoản (Supabase), đồng bộ nhật ký · Gói & điểm · Học Tarot · Bói theo tháng/năm, âm lịch, tiết khí · Thông báo lá hôm nay · Blog.
- Gói đề xuất: **Miễn phí** (1 lượt AI/ngày + 1 lần hỏi tiếp; không giới hạn bản soạn sẵn, lá hôm nay, Có/Không, thư viện, nhật ký trên máy) · **Điểm mua lẻ** · **Gói tháng**. Giá: `CHƯA ĐIỀN`.
- ⚠️ Trước khi thu tiền: tìm hiểu quy định pháp luật Việt Nam liên quan đến dịch vụ bói toán và thanh toán; định vị sản phẩm là **giải trí**.

---

## 21. Câu chữ mẫu (UI copy)

| Chỗ | Câu |
|---|---|
| Lời chào trang chủ | **"Trăng đã lên. Bạn đang nghĩ về điều gì?"** |
| Ô câu hỏi (gợi ý) | "Ví dụ: Mình nên làm gì để công việc tháng này thuận lợi hơn?" |
| Câu hỏi mẫu | "Người ấy đang nghĩ gì về mình?" · "Mình có nên đổi việc không?" · "Điều gì đang chờ mình phía trước?" |
| Nút gửi | "Gửi câu hỏi vào ánh trăng" |
| Nút xáo | "Giữ để xáo bài" · thay thế: "Xáo giúp tôi" |
| Cắt bài | "Vuốt để chia bài làm ba, rồi chọn một chồng" |
| Chọn lá | "Hít thở chậm. Chọn thêm {n} lá" · "Để trực giác chọn" |
| Lật | "Chạm để lật" · "Lật tất cả" |
| Đang giải (AI) | "Thầy bói đang chiêm nghiệm…" |
| AI lỗi | "Thầy bói đang bận, đây là lời giải từ sách bài." |
| Lưu | "Lưu vào nhật ký" · đã lưu: "Đã cất vào nhật ký của bạn" |
| Nhắc nhật ký | "Một tuần trước bạn đã rút {tên lá}. Điều đó có đúng với bạn không?" |
| Miễn trừ | "Tarot là công cụ để bạn lắng nghe chính mình, không phải lời tiên tri. Với các vấn đề sức khỏe, pháp lý, tài chính, hãy hỏi ý kiến chuyên gia." |
| Lỗi chung | "Có chút trục trặc, bạn thử lại giúp mình nhé." (không hiện mã lỗi) |
| Trang 404 | "Lá bài này lạc mất rồi. Về lại mặt hồ nhé?" |

Giọng văn: xưng "mình" – "bạn", nhẹ nhàng, câu ngắn, không dùng tiếng lóng, không dọa dẫm.

---

## 22. Quyết định còn mở

| # | Câu hỏi | Đề xuất | Trạng thái |
|---|---|---|---|
| 1 | Tên thương hiệu & tên miền | — | `CHƯA ĐIỀN` |
| 2 | Hướng hình ảnh | A "Đêm trăng Đông Dương" + chòm sao + mặt hồ | Chờ xác nhận |
| 3 | Bộ bài | RWS 1909 (chính) + Visconti–Sforza (cao cấp) | Chờ xác nhận |
| 4 | Ai thiết kế khung viền, mặt sau, logo | Đặt họa sĩ | `CHƯA ĐIỀN` |
| 5 | Danh sách thư viện mục 19.1 | Như bảng | Chờ duyệt |
| 6 | Mô hình AI & ngân sách chi phí AI/tháng | Claude | `CHƯA ĐIỀN` |
| 7 | Số đường dây hỗ trợ tâm lý (mục 11.5) | Cần xác minh | `CHƯA ĐIỀN` |
| 8 | Công cụ thống kê truy cập không cookie | — | `CHƯA ĐIỀN` |
| 9 | Giá gói & điểm | — | `CHƯA ĐIỀN` |
| 10 | Nơi đưa trang lên mạng (hosting) | Vercel (hợp với Next.js) | `CHƯA ĐIỀN` |
