# OpenAPI 3.0 (Tom tat de doc nhanh)

```yaml
openapi: 3.0.3
info:
  title: AI Visual Recipe Finder API
  version: 1.0.0
servers:
  - url: http://localhost:3001
paths:
  /api/upload-image:
    post:
      summary: Upload anh de AI nhan dien nguyen lieu va de xuat mon
      requestBody:
        required: true
        content:
          multipart/form-data:
            schema:
              type: object
              properties:
                image:
                  type: string
                  format: binary
      responses:
        "200":
          description: Danh sach ingredients + recipes
  /api/recipes:
    get:
      summary: Lay danh sach recipe
    post:
      summary: Tao recipe moi
  /api/recipes/{id}:
    get:
      summary: Lay chi tiet recipe
    put:
      summary: Cap nhat recipe
    delete:
      summary: Xoa recipe
  /api/generate-image:
    post:
      summary: Sinh anh minh hoa mon an bang AI
```

## Request/Response schema (TypeScript interfaces)

```ts
interface Recipe {
  id: string;
  name: string;
  description?: string;
  image_url?: string;
  instructions?: string[] | string;
}

interface UploadImageResponse {
  success: boolean;
  identifiedIngredients: string[];
  suggestedRecipes: Array<{
    id: string;
    name: string;
    image_url: string;
    match_count: number;
  }>;
}
```

## Ma loi va xu ly
- `400`: Thieu input (vd: khong co image/prompt).
- `404`: Khong tim thay recipe.
- `500`: Loi AI service, loi DB, loi server noi bo.

## Xac thuc
- Hien tai chua yeu cau auth token.
- Kien nghi bo sung API key gateway/JWT neu deploy public.
