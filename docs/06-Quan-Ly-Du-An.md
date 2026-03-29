# Quan Ly Du An - Tong Quan

Du an da hoan tat chuyen doi React -> Vue voi muc tieu giu nguyen hanh vi nghiep vu.

## Uu tien tinh nang
- **P0**: Upload anh + nhan dien ingredient + de xuat recipe.
- **P0**: CRUD recipe voi backend SQLite.
- **P1**: Tao anh minh hoa bang AI cho recipe.
- **P1**: Trang chi tiet recipe.
- **P2**: Cai tien UX/UI va toi uu responsive.
- **P3**: Bo sung auth va dong bo cloud.

## Sprint breakdown
- **Sprint 1**: Khoi tao Vue, router, layout.
- **Sprint 2**: Chuyen doi HomePage va luong AI upload.
- **Sprint 3**: Chuyen doi Recipe Manager + Recipe Detail + tai lieu.

## Do thi phu thuoc (rut gon)
- Frontend pages -> components -> axios client -> backend routes -> sqlite db.
- Backend AI upload -> Gemini text/image models -> luu recipe/anh vao DB + uploads.

## Rui ro va giam thieu
- Rui ro API timeout: them thong bao loading/retry.
- Rui ro output AI sai schema: backend da fallback ve mang rong.
- Rui ro file upload lon: da gioi han 5MB phia frontend.
