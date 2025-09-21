# User Management System

Hệ thống quản lý người dùng với Next.js frontend và Express.js API backend.

## 🚀 Cách chạy project

### Bước 1: Cài đặt dependencies cho API server
```bash
cd user-api
npm install
```

### Bước 2: Chạy API server (Terminal 1)
```bash
cd user-api
npm start
```
API server sẽ chạy trên: http://localhost:5000

### Bước 3: Cài đặt dependencies cho frontend (Terminal 2)
```bash
npm install
```

### Bước 4: Chạy frontend (Terminal 2)
```bash
npm run dev
```
Frontend sẽ chạy trên: http://localhost:3000

## 📋 API Endpoints

### Base URL: `http://localhost:5000`

| Method | Endpoint | Mô tả |
|--------|----------|-------|
| GET | `/api/users` | Lấy danh sách tất cả users |
| POST | `/api/users` | Thêm user mới |
| GET | `/api/users/:id` | Lấy user theo ID |
| PUT | `/api/users/:id` | Cập nhật user |
| DELETE | `/api/users/:id` | Xóa user |
| GET | `/api/health` | Health check |

## 🛠️ Cấu trúc project

```
manager_user/
├── pages/                 # Next.js pages
│   ├── index.tsx         # Trang chủ
│   ├── users.tsx         # Danh sách users
│   └── add-user.tsx      # Thêm user mới
├── lib/
│   └── api.ts           # API helper functions
├── components/
│   └── HomeButtons.tsx  # Component buttons trang chủ
└── user-api/            # Express.js API server
    ├── server.js        # API server chính
    └── package.json     # Dependencies cho API
```

## ✨ Tính năng

- ✅ Hiển thị danh sách users
- ✅ Thêm user mới với validation
- ✅ Error handling và loading states
- ✅ CORS enabled cho cross-origin requests
- ✅ Responsive UI
- ✅ TypeScript support

## 🔧 Troubleshooting

### Lỗi CORS
Nếu gặp lỗi CORS, đảm bảo API server đang chạy và CORS đã được cấu hình đúng.

### API không kết nối được
1. Kiểm tra API server có đang chạy trên port 5000 không
2. Kiểm tra console để xem error messages
3. Thử truy cập http://localhost:5000/api/health để test API

### Frontend không load được data
1. Đảm bảo cả 2 server đều đang chạy
2. Kiểm tra network tab trong browser dev tools
3. Xem console logs để debug

## 📝 Ghi chú

- API server sử dụng in-memory storage (dữ liệu sẽ mất khi restart server)
- Frontend sử dụng Next.js với TypeScript
- API server sử dụng Express.js với CORS middleware
