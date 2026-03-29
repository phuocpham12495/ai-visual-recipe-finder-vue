# ADR 001 - Chuyển Frontend React sang Vue

## Trạng thái
Đã chấp thuận

## Bối cảnh
Ứng dụng hiện tại dùng React cho frontend và Node.js/Express cho backend AI + CRUD recipe. Yêu cầu là chuyển web app sang Vue nhưng vẫn giữ chức năng.

## Quyết định
- Dùng **Vue 3 + Vite + Vue Router 4** cho frontend mới.
- Giữ nguyên **backend Express + SQLite + Gemini API**.
- UI component chuyển 1-1 từ React JSX sang Vue SFC.

## Dependencies chính
- `vue@^3.5.22`
- `vue-router@^4.6.0`
- `axios@^1.13.6`
- `lucide-vue-next@^0.552.0`
- `vite@^8.0.1`
- `@vitejs/plugin-vue@^6.0.1`

## Đánh đổi
- **Ưu điểm:** code Vue tách template/script rõ ràng, dễ bảo trì.
- **Nhược điểm:** cần học lại syntax Vue cho team quen React.
- **Giảm thiểu:** giữ cấu trúc trang và API giống bản React để dễ chuyển giao.
