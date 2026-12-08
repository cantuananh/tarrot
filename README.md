# Đêm trăng Tarot

Thiết kế và đặc tả đầy đủ: xem [DESIGN.md](DESIGN.md).

## Giai đoạn 0 — Bản thử cảm giác

Tệp: `prototype/index.html` (một tệp duy nhất, không cần cài đặt).

**Mở trên máy tính:** bấm đúp vào tệp, hoặc chạy

```bash
cd prototype && python3 -m http.server 8000
# mở http://localhost:8000
```

**Thử trên điện thoại (cùng mạng Wi-Fi):** chạy lệnh trên, rồi mở `http://<địa-chỉ-IP-máy-tính>:8000`
trên điện thoại. Gửi link đó qua Zalo cho chính mình để thử trong trình duyệt của Zalo.
Lưu ý: hiệu ứng nghiêng máy trên iPhone chỉ chạy khi trang mở bằng `https://`.

Góc trên phải có nút hiện **mức hiệu ứng và FPS**, bấm để đổi mức: Tự động → Cao → Vừa → Thấp.

## Nguồn tài nguyên

| Tài nguyên | Nguồn | Giấy phép | Ghi chú |
|---|---|---|---|
| three.js 0.170.0 | cdn.jsdelivr.net/npm/three | MIT | Tải qua CDN trong bản thử |
| Cormorant Garamond, Be Vietnam Pro | Google Fonts | SIL OFL | Có bộ dấu tiếng Việt |
| Hình lá bài, mặt sau, khung cảnh, âm thanh | Tự vẽ / tự tổng hợp bằng code | Thuộc dự án | Chưa dùng ảnh hay âm thanh bên ngoài |
