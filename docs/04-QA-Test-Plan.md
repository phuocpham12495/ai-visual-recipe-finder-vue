# Ke Hoach Kiem Thu

## 1) Unit test mau theo module

### Frontend
- `ImageUploadComponent`: validate file type/size, emit event `file-select`.
- `HomePage`: xu ly state khi upload thanh cong/that bai.
- `RecipesPage`: CRUD form validation, pagination boundary.
- `RecipeDetailPage`: hien thi loi khi API fail.

### Backend
- `POST /api/upload-image`: tra ve danh sach ingredient va recipe.
- `GET /api/recipes`: danh sach recipe.
- `POST/PUT/DELETE /api/recipes`: thao tac CRUD.

## 2) Integration test scenarios
- Upload anh hop le -> hien thi ingredient tags va recipe cards.
- Tao recipe moi -> recipe xuat hien trong danh sach.
- Sua recipe -> thong tin moi duoc luu.
- Xoa recipe -> recipe bien mat khoi danh sach.
- Tu trang quan ly click "View Recipe" -> trang chi tiet dung ID.

## 3) E2E theo user stories
1. Nguoi dung tai anh tu tu lanh, nhan goi y mon an.
2. Nguoi dung luu/chinh sua mon an yeu thich trong kho local.
3. Nguoi dung xem chi tiet cach nau va nguyen lieu.

## 4) CI/CD de xuat
- Stage 1: Install dependencies (`backend`, `frontend`)
- Stage 2: Lint + Unit tests
- Stage 3: Build frontend (`npm run build`)
- Stage 4: Smoke test API routes
- Stage 5: Artifact upload (`frontend/dist`)
