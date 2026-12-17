# Hiên Mưa — Quán vườn giữa lòng Huế

> **Lưu ý:** Đây chỉ là dự án landing page mẫu phục vụ mục đích trưng bày / portfolio. Toàn bộ thông tin trên trang (tên quán, địa chỉ, số điện thoại/Zalo, thực đơn, giá cả và đánh giá khách hàng) đều là dữ liệu giả lập (ảo), không đại diện cho cơ sở kinh doanh có thật.

Landing page giới thiệu quán cà phê sân vườn **Hiên Mưa** (Kiệt 28 Nguyễn Công Trứ, Phú Hội, TP. Huế), được xây dựng bằng React, TypeScript, Tailwind CSS v4 và Vite.

## Tính năng & bố cục

- **Header cố định & điều hướng responsive**: Thanh điều hướng bo góc, menu rút gọn trên thiết bị di động và nút nổi `Đặt bàn / Zalo`.
- **Hero & Marquee**: Giới thiệu thông điệp chính, tem giờ mở cửa `7–22h`, các tiện ích nổi bật (`Wifi mạnh`, `Ổ cắm từng bàn`, `Sân vườn xanh`, `Nhạc acoustic`) và dải chữ chạy.
- **Câu chuyện Hiên Mưa (`01`)**: 3 thẻ giới thiệu giá trị cốt lõi của quán.
- **Thực đơn nhà Hiên (`02`)**: Chuyển đổi danh mục tương tác giữa **Cà phê**, **Trà** và **Bánh Huế**.
- **Góc vườn & quầy pha chế (`03`)**: Lưới 6 ảnh không gian quán với khung bo vòm.
- **Khách ghé Hiên nói gì (`04`)**: Đánh giá 5 sao từ khách hàng.
- **Ghé thăm & Đặt bàn trước (`05` – `06`)**: Thông tin giờ mở cửa, địa chỉ kèm liên kết Google Maps, và biểu mẫu đặt bàn trước kèm nút liên hệ Zalo.
- **Tối ưu tài nguyên**:
  - Toàn bộ hình ảnh được lưu nội bộ dưới định dạng `.webp` (đã tối ưu kích thước hiển thị và nén 65%).
  - Bộ font `Be Vietnam Pro` và `Playfair Display` được lưu tại `public/fonts/` (chỉ giữ các weight thực tế sử dụng), khai báo `@font-face` gộp chung trong `src/index.css` và `preload` các font chính trong `index.html`.
  - Bổ sung đầy đủ thẻ `<meta>` SEO, Open Graph và Twitter Card.

## Công nghệ sử dụng

- [React 19](https://react.dev/) & [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/vite`)
- [Vite 8](https://vite.dev/)
- [Lucide React](https://lucide.dev/)

## Cấu trúc thư mục

```text
├── public/
│   ├── favicon.svg
│   └── fonts/                  # Bộ font .woff2 (Be Vietnam Pro & Playfair Display)
├── src/
│   ├── assets/images/          # 7 ảnh .webp (hero & gallery)
│   ├── components/
│   │   ├── LogoMark.tsx
│   │   ├── Navbar.tsx
│   │   ├── HeroSection.tsx
│   │   ├── StorySection.tsx
│   │   ├── MenuSection.tsx
│   │   ├── GallerySection.tsx
│   │   ├── ReviewsSection.tsx
│   │   ├── VisitAndBookingSection.tsx
│   │   └── Footer.tsx
│   ├── App.tsx
│   ├── index.css               # @font-face, @theme và animation marquee
│   └── main.tsx
├── index.html                  # Meta SEO/OG/Twitter và preload font chính
└── package.json
```

## Cài đặt & chạy dự án

```bash
# Cài đặt thư viện
npm install

# Chạy môi trường phát triển
npm run dev

# Kiểm tra lint
npm run lint

# Kiểm tra kiểu TypeScript và build production
npm run build

# Xem trước bản build production
npm run preview
```
