# Mentor Huong Dan Ky Thuat

## 1) Diem vao ung dung
- Entry frontend: `frontend/src/main.js`
- Root shell + navigation: `frontend/src/App.vue`
- Router: `frontend/src/router/index.js`

## 2) Duyet cay component
- `HomePage.vue`
  - `ImageUploadComponent.vue`
  - `IdentifiedIngredientsList.vue`
  - `RecipeSuggestionsList.vue` -> `RecipeCard.vue`
- `RecipesPage.vue`
  - Form CRUD + pagination + generate image
- `RecipeDetailPage.vue`
  - `RecipeDetailsComponent.vue`

## 3) Luong quan ly state
- Dung `ref`/`computed` cua Vue Composition API.
- State theo tung page, chua dung store global vi pham vi nho.
- Routing state thong qua URL (`/recipes/:id`).

## 4) Chien luoc fetch/cache
- Dung `axios` goi truc tiep backend.
- Khi CRUD thanh cong thi goi lai `fetchRecipes()` de dong bo danh sach.
- Chua dung cache layer; co the nang cap bang Pinia + persisted cache.

## 5) Mau thiet ke chinh
- **Container/Presentational**: pages xu ly business logic, components tap trung render.
- **API Contract First**: frontend giu contract voi backend de tranh vo tinh nang.
