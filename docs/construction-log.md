# Nhật Ký Xây Dựng (Vue Migration)

## 2026-03-27

- **16:09** - Tạo thư mục dự án `ai-visual-recipe-finder-vue`, sao chép `backend` từ bản React để tái sử dụng API và DB.
- **16:12** - Khởi tạo `frontend` dùng Vue 3 + Vite + vue-router, thiết kế lại cấu trúc thành `pages`, `components`, `router`.
- **16:17** - Chuyển đổi toàn bộ luồng trang chủ: upload ảnh, gọi API `/api/upload-image`, render nguyên liệu và recipe gợi ý.
- **16:20** - Chuyển đổi màn quản trị recipe: danh sách, thêm/sửa/xóa, tạo ảnh bằng `/api/generate-image`, phân trang client-side.
- **16:23** - Chuyển đổi trang chi tiết recipe và điều hướng `/recipes/:id`.
- **16:25** - Chạy `npm install` + `npm run build`, build thành công.

## Lý do quyết định chính

1. **Giữ backend cũ** để hạn chế rủi ro hồi quy API và tiết kiệm thời gian.
2. **Composition API (`script setup`)** để code Vue ngắn gọn, tương đương hooks của React.
3. **Giữ nguyên contract API** để frontend Vue hoạt động ngay với server hiện tại.
