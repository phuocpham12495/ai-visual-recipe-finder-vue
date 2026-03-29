# README - Huong Dan Cai Dat

## 1) Yeu cau tien quyet
- Node.js >= 20
- npm >= 10
- Google Gemini API key cho backend (`GEMINI_API_KEY`)

## 2) Cau truc thu muc
- `backend/`: Express API + SQLite
- `frontend/`: Vue 3 + Vite
- `docs/`: tai lieu du an (Tieng Viet)

## 3) Cai dat
```bash
cd backend
npm install
```

```bash
cd ../frontend
npm install
```

## 4) Cau hinh bien moi truong
Tao file `backend/.env`:
```env
PORT=3001
GEMINI_API_KEY=your_api_key_here
```

## 5) Chay local
Terminal 1:
```bash
cd backend
npm start
```

Terminal 2:
```bash
cd frontend
npm run dev
```

Frontend mac dinh: `http://localhost:5173`  
Backend mac dinh: `http://localhost:3001`

## 6) Build production
```bash
cd frontend
npm run build
```
