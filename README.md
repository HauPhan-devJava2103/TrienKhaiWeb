# IT Training Center Backend API

Ứng dụng Backend xây dựng bằng **Node.js** và **Express** cung cấp thông tin trung tâm đào tạo tin học và danh sách các khóa học (theo đề bài `BTTRIENKHAIWEB.pdf`). Dữ liệu được khai báo bằng mảng đối tượng trong bộ nhớ (chưa yêu cầu Database và Frontend React).

## 1. Cấu trúc thư mục

```text
1912/
├── postman/
│   └── IT_Training_Center_API.postman_collection.json
├── src/
│   ├── controllers/
│   │   ├── centerController.js
│   │   └── courseController.js
│   ├── data/
│   │   └── centerData.js
│   ├── routes/
│   │   ├── centerRoutes.js
│   │   └── courseRoutes.js
│   ├── app.js
│   └── server.js
├── tests/
│   └── api.test.js
├── .gitignore
├── package.json
└── README.md
```

## 2. Yêu cầu môi trường

- Node.js >= 18.0.0
- npm

## 3. Cài đặt & chạy dự án

```bash
# Cài đặt dependencies
npm install

# Chạy server (mặc định port 3000 hoặc biến môi trường PORT)
npm start

# Chạy server ở chế độ theo dõi thay đổi file
npm run dev

# Chạy kiểm thử tự động
npm test
```

## 4. Danh sách API Endpoints

### `GET /`
Trả về thông tin tổng quan về dịch vụ và danh sách endpoint hỗ trợ.

### Chức năng 1: `GET /health`
Kiểm tra trạng thái hoạt động của server.

```json
{
  "success": true,
  "status": "OK",
  "message": "Server đang hoạt động bình thường",
  "timestamp": "2026-12-19T01:30:00.000Z"
}
```

### Chức năng 2: `GET /api/center`
Lấy thông tin trung tâm đào tạo (tên, địa chỉ, số điện thoại, email).

```json
{
  "success": true,
  "data": {
    "name": "Trung tâm Đào tạo Tin học TechEdu",
    "address": "123 Đường Nguyễn Văn Cừ, Quận 5, TP. Hồ Chí Minh",
    "phone": "028 3835 1234",
    "email": "contact@techedu.edu.vn"
  }
}
```

### Chức năng 3: `GET /api/courses`
Lấy danh sách khóa học. Mỗi khóa học gồm đúng 6 thuộc tính: `id` (Number), `courseName` (String), `duration` (Number), `tuition` (Number), `description` (String), `status` (Boolean).

- Không truyền tham số: trả về toàn bộ danh sách khóa học.
- Truyền tham số lọc khóa học đang mở (`?status=true`, `?status=open`, hoặc `?open=true`): chỉ trả về các khóa học có `status === true`.
- Truyền giá trị lọc khác (ví dụ `?status=false`, `?status=abc`): trả về HTTP `400`.

### Chức năng 4: `GET /api/courses/:id`
Xem chi tiết một khóa học theo mã `id` (số nguyên dương).

- Tồn tại: HTTP `200` kèm thông tin khóa học.
- Không tồn tại: HTTP `404` kèm thông báo không tìm thấy khóa học.
- `id` không hợp lệ (ví dụ `abc`, `0`, `-1`): HTTP `400`.

### Chức năng 5: `GET /api/courses/search?name=React`
Tìm kiếm khóa học theo tên (không phân biệt chữ hoa/chữ thường).

- Có kết quả: HTTP `200` kèm `total` và danh sách `data`.
- Không có kết quả: HTTP `200` kèm `total: 0`, `data: []` và `message`.
- Thiếu hoặc rỗng tham số `name`: HTTP `400`.

## 5. Kiểm thử với Postman

1. Mở Postman -> chọn **Import**.
2. Chọn file `postman/IT_Training_Center_API.postman_collection.json`.
3. Collection đã cấu hình sẵn biến `baseUrl = https://trienkhaiweb.onrender.com` để kiểm thử trực tiếp trên Internet. Nếu muốn kiểm thử cục bộ, đổi `baseUrl` sang `http://localhost:3000` (hoặc giá trị của biến `localBaseUrl`).

## 6. Triển khai (Deploy)

- **GitHub Repository:** *(cập nhật ở bước deploy)*
- **Render Backend URL:** https://trienkhaiweb.onrender.com
- **Build Command:** `npm install`
- **Start Command:** `npm start`

### Đường dẫn kiểm thử trực tiếp (Live)
- Health check: https://trienkhaiweb.onrender.com/health
- Thông tin trung tâm: https://trienkhaiweb.onrender.com/api/center
- Danh sách khóa học: https://trienkhaiweb.onrender.com/api/courses
- Khóa học đang mở: https://trienkhaiweb.onrender.com/api/courses?status=true
- Chi tiết khóa học: https://trienkhaiweb.onrender.com/api/courses/1
- Tìm kiếm khóa học: https://trienkhaiweb.onrender.com/api/courses/search?name=React
