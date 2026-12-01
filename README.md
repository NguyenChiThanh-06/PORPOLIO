# Portfolio — Nguyễn Chí Thành

Portfolio cá nhân của **Nguyễn Chí Thành** — Media Producer tại TP. Hồ Chí Minh.
Website giới thiệu hồ sơ, kinh nghiệm, kỹ năng, dự án và thông tin liên hệ, được xây dựng từ nội dung CV gốc.

## Xem website

Cách nhanh nhất: mở trực tiếp file `index.html` bằng trình duyệt.

Nếu muốn chạy qua local server (khuyến nghị khi kiểm tra font, ảnh hoặc chia sẻ trong mạng LAN):

```bash
# Python 3
python -m http.server 8000
```

Sau đó mở `http://localhost:8000`.

## Cấu trúc

```text
POR4/
├── index.html                      # Toàn bộ nội dung trang
├── CV NGUYEN CHI THANH.pdf         # CV gốc dùng cho nút tải CV
├── robots.txt
├── README.md
└── assets/
    ├── css/style.css               # Giao diện, responsive, animation
    ├── js/main.js                  # Menu, scroll reveal, active nav, progress
    ├── fonts/                      # Fraunces + Be Vietnam Pro (self-hosted)
    └── img/
        ├── portrait.jpg            # Chân dung trích từ CV
        ├── project-yen-luu.jpg     # Ảnh dự án Giáo xứ Yên Lưu
        ├── project-khoi-nguyen.jpg # Ảnh dự án Khôi Nguyên Media
        └── favicon.svg
```

## Chỉnh sửa nhanh

- **Nội dung, liên kết, CV:** sửa trong `index.html`.
- **Màu sắc, typography, layout:** sửa trong `assets/css/style.css` (các biến ở `:root`).
- **Tương tác:** sửa trong `assets/js/main.js`.
- **Thay ảnh:** giữ nguyên tên file trong `assets/img/` hoặc cập nhật đường dẫn `src` tương ứng.
- **Tải CV:** file PDF nằm ở thư mục gốc; nếu đổi tên, cập nhật cả 3 liên kết `download` trong trang.

## Ghi chú kỹ thuật

- Không cần build, không phụ thuộc framework hay CDN.
- Font được self-host dưới dạng `.woff2`, có subset tiếng Việt.
- Có hỗ trợ `prefers-reduced-motion` cho người dùng hạn chế chuyển động.
- Bố cục responsive theo các breakpoint 1180 / 960 / 860 / 720 / 560 px.
- Ảnh chân dung được trích xuất từ CV gốc; ảnh dự án lấy từ các kênh YouTube tương ứng.

## Nguồn nội dung

- CV: `CV NGUYEN CHI THANH.pdf`
- Facebook: [nt.13.03.06](https://www.facebook.com/nt.13.03.06)
- YouTube Giáo xứ Yên Lưu: [@giaoxu.yenluu1907](https://www.youtube.com/@giaoxu.yenluu1907)
- YouTube Khôi Nguyên Media: [@nguyenkhoi-k8x](https://www.youtube.com/@nguyenkhoi-k8x)
