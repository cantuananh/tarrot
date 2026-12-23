# Đêm trăng Tarot

Thiết kế và đặc tả đầy đủ: xem [DESIGN.md](DESIGN.md).

## Giai đoạn 0 — Bản thử cảm giác

Tệp: `public/index.html` (một tệp duy nhất, không cần cài đặt).

**Mở trên máy tính:** bấm đúp vào tệp, hoặc chạy

```bash
cd public && python3 -m http.server 8000
# mở http://localhost:8000
```

**Thử trên điện thoại (cùng mạng Wi-Fi):** chạy lệnh trên, rồi mở `http://<địa-chỉ-IP-máy-tính>:8000`
trên điện thoại. Gửi link đó qua Zalo cho chính mình để thử trong trình duyệt của Zalo.
Lưu ý: hiệu ứng nghiêng máy trên iPhone chỉ chạy khi trang mở bằng `https://`.

Góc trên phải có nút **mức hiệu ứng**, bấm để đổi mức: Tự động → Cao → Vừa → Thấp.
Thêm `?debug` vào địa chỉ để hiện số khung hình mỗi giây (FPS) và mở lối thử khoảnh khắc lá Ẩn chính.

**Trên Vercel / Next.js:** `next.config.ts` cho địa chỉ gốc `/` phục vụ thẳng `public/index.html`
cho tới khi có trang Next.js thay thế (`src/app/page.tsx`). Chạy thử: `npm run build && npm start`.

## Nguồn tài nguyên

| Tài nguyên | Nguồn | Giấy phép | Ghi chú |
|---|---|---|---|
| three.js 0.170.0 | cdn.jsdelivr.net/npm/three | MIT | Tải qua CDN trong bản thử |
| Cormorant Garamond, Be Vietnam Pro | Google Fonts | SIL OFL | Có bộ dấu tiếng Việt |
| Tranh 78 lá Rider–Waite–Smith (`public/cards/*.webp`) | Wikimedia Commons, bộ quét ấn bản 1909–1910 — tệp `RWS_Tarot_00_Fool.jpg` … `RWS_Tarot_21_World.jpg`, `Wands01.jpg` … `Pents14.jpg` (ví dụ https://commons.wikimedia.org/wiki/File:RWS_Tarot_00_Fool.jpg) | Phạm vi công cộng — PD-old-80-expired (cả 78 tệp, kiểm tra qua API Commons) | Tranh: Pamela Colman Smith. Tải ngày 24/12/2026. Đã cắt lề giấy và dải chữ tiếng Anh, chỉnh tông giấy cũ ấm nhẹ, xuất WebP rộng 460px |
| Mặt sau lá, khung lá, khung cảnh, âm thanh | Tự vẽ / tự tổng hợp bằng code | Thuộc dự án | Chưa dùng âm thanh bên ngoài |
