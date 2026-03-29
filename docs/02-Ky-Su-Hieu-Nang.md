# Báo Cáo Hiệu Năng

| Hạng mục | Kết quả đo | Ngưỡng mục tiêu | Đạt/Không đạt |
|---|---:|---:|---|
| Build production (frontend) | 9.20s | <= 15s | Dat |
| JS bundle (gzip) | 54.28 kB | <= 200 kB | Dat |
| CSS bundle (gzip) | 1.12 kB | <= 20 kB | Dat |
| HTML bundle (gzip) | 0.27 kB | <= 5 kB | Dat |
| Lighthouse Performance (mục tiêu) | >= 90 | >= 90 | Cho do |
| Memory runtime FE (mục tiêu) | <= 120 MB | <= 120 MB | Cho do |

## Ghi chú
- Dữ liệu build lấy từ lệnh `npm run build` (Vite).
- Lighthouse và memory runtime chưa đo tự động trong phiên này; đặt mục tiêu để QA đo ở môi trường thật.
