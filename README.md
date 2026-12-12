# MStore — Landing Page

Trang giới thiệu sản phẩm **MStore — Hệ thống Quản lý Cửa hàng Tạp hóa & Bán lẻ Hiện đại**, được triển khai dưới dạng trang tĩnh trên GitHub Pages.

## Chạy local

```bash
npm install
npm run dev
```

Build bản tĩnh:

```bash
npm run build
npm run preview
```

## Deploy GitHub Pages

Repository đã có sẵn workflow tại `.github/workflows/deploy-pages.yml`.
1. Tạo repository **Public** trên GitHub tên `mstore-landing`.
2. Push mã nguồn lên nhánh `main`.
3. Vào **Settings → Pages → Build and deployment → Source** và chọn **GitHub Actions**.
4. Trang sẽ tự động được xuất bản tại: `https://huyhieu19.github.io/mstore-landing/`
