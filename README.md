# Team Management API

API đơn giản cho ứng dụng quản lý team sử dụng Node.js, Express và MSSQL.

## 🚀 Cài đặt

1. Cài đặt dependencies:
```bash
npm install
```

2. Chạy MSSQL bằng Docker:
```bash
docker-compose up -d
```

3. Chạy server:
```bash
# Development mode
npm run dev

# Production mode
npm start
```

Server sẽ chạy tại: `http://localhost:3000`

## 📚 API Documentation

**📖 Xem full API documentation tại:** [API_DOCS.md](./API_DOCS.md)

Document bao gồm:
- ✅ Tất cả endpoints với request/response format chi tiết
- ✅ Query parameters, path parameters, request body schemas
- ✅ Success & error response examples
- ✅ Pagination & filtering guides
- ✅ Data type definitions (TypeScript style)
- ✅ cURL examples
- ✅ Common errors và troubleshooting

**🧪 Test APIs:** Sử dụng file [API_EXAMPLES.http](./API_EXAMPLES.http)
- Mở với VS Code REST Client extension
- Hoặc copy-paste examples vào Postman/Insomnia
- Bao gồm 29+ test cases và scenarios

## 📚 API Endpoints (Quick Reference)

### Tasks

- `GET /api/tasks` - Lấy tất cả tasks (có pagination & filtering)
- `GET /api/tasks/stats` - Lấy thống kê tasks (total, completed, in progress, pending)
- `GET /api/tasks/:id` - Lấy task theo ID
- `POST /api/tasks` - Tạo task mới
- `PUT /api/tasks/:id` - Cập nhật task
- `DELETE /api/tasks/:id` - Xóa task

**Query Parameters cho GET /api/tasks:**
- `page` - Số trang (default: 1)
- `limit` - Số items mỗi trang (default: 10, max: 100)
- `sortBy` - Sắp xếp theo field (id, name, type, status, dueDate, createdAt, updatedAt)
- `order` - Thứ tự sắp xếp (ASC, DESC) (default: DESC)
- `status` - Filter theo status (Pending, In Progress, Completed)
- `type` - Filter theo type (document, design, development)
- `assigneeId` - Filter theo assignee ID
- `search` - Tìm kiếm theo tên task

### Members

- `GET /api/members` - Lấy tất cả members (có pagination & filtering)
- `GET /api/members/:id` - Lấy member theo ID
- `GET /api/members/:id/tasks` - Lấy tasks của member
- `POST /api/members` - Tạo member mới
- `PUT /api/members/:id` - Cập nhật member
- `DELETE /api/members/:id` - Xóa member

**Query Parameters cho GET /api/members:**
- `page` - Số trang (default: 1)
- `limit` - Số items mỗi trang (default: 10, max: 100)
- `sortBy` - Sắp xếp theo field (id, name, email, role, createdAt)
- `order` - Thứ tự sắp xếp (ASC, DESC) (default: DESC)
- `role` - Filter theo role
- `search` - Tìm kiếm theo tên hoặc email

## 📝 API Response Format

Tất cả API responses đều có format nhất quán:

### Success Response
```json
{
  "statusCode": 200,
  "message": "Success message",
  "data": {
    // Response data here
  }
}
```

### Error Response
```json
{
  "statusCode": 404,
  "message": "Error message",
  "data": null
}
```

## 📋 Request & Response Examples

### Tạo Task mới
**Request:**
```json
POST /api/tasks
{
  "name": "New Task",
  "type": "development",
  "status": "Pending",
  "dueDate": "2025-12-31",
  "assigneeId": 1
}
```

**Response:**
```json
{
  "statusCode": 201,
  "message": "Task created successfully",
  "data": {
    "id": 7,
    "name": "New Task",
    "type": "development",
    "status": "Pending",
    "dueDate": "2025-12-31",
    "assigneeId": 1,
    "createdAt": "2025-10-25T10:30:00.000Z",
    "updatedAt": "2025-10-25T10:30:00.000Z"
  }
}
```

### Lấy tất cả Tasks (với Pagination & Filtering)
**Request:**
```
GET /api/tasks?page=1&limit=10&status=In Progress&sortBy=dueDate&order=ASC
```

**Response:**
```json
{
  "statusCode": 200,
  "message": "Tasks retrieved successfully",
  "data": {
    "items": [
      {
        "id": 1,
        "name": "Write dashboad requirement",
        "type": "document",
        "status": "In Progress",
        "dueDate": "2025-11-18",
        "assigneeId": 1,
        "assigneeName": "Leslie Alexander",
        "assigneeEmail": "leslie@example.com",
        "assigneeAvatar": "https://i.pravatar.cc/150?img=1"
      }
    ],
    "pagination": {
      "currentPage": 1,
      "pageSize": 10,
      "totalItems": 25,
      "totalPages": 3,
      "hasNextPage": true,
      "hasPreviousPage": false
    }
  }
}
```

**Ví dụ khác:**
```bash
# Lấy tasks của assignee cụ thể
GET /api/tasks?assigneeId=1

# Search tasks theo tên
GET /api/tasks?search=dashboard

# Filter theo status và type
GET /api/tasks?status=Pending&type=development

# Kết hợp nhiều filters
GET /api/tasks?page=2&limit=20&status=In Progress&sortBy=dueDate&order=ASC
```

### Tạo Member mới
**Request:**
```json
POST /api/members
{
  "name": "John Doe",
  "email": "john@example.com",
  "avatar": "https://i.pravatar.cc/150?img=10",
  "role": "Developer"
}
```

**Response:**
```json
{
  "statusCode": 201,
  "message": "Member created successfully",
  "data": {
    "id": 7,
    "name": "John Doe",
    "email": "john@example.com",
    "avatar": "https://i.pravatar.cc/150?img=10",
    "role": "Developer",
    "createdAt": "2025-10-25T10:30:00.000Z"
  }
}
```

## 🗂️ Cấu trúc thư mục

```
team-management-apis/
├── config/
│   └── database.js         # Cấu hình database
├── controllers/
│   ├── taskController.js   # Logic xử lý tasks
│   └── memberController.js # Logic xử lý members
├── models/
│   ├── Task.js             # Model Task
│   └── Member.js           # Model Member
├── routes/
│   ├── taskRoutes.js       # Routes cho tasks
│   └── memberRoutes.js     # Routes cho members
├── utils/
│   ├── responseHandler.js  # Utility format response
│   └── pagination.js       # Utility pagination & filtering
├── .env                    # Biến môi trường
├── .gitignore
├── API_DOCS.md             # 📚 Full API Documentation
├── API_EXAMPLES.http       # 🧪 Test examples (REST Client)
├── docker-compose.yml      # Config MSSQL
├── dumb.sql                # Sample data SQL
├── index.js                # Entry point
├── package.json
└── README.md
```

## 🗄️ Database Schema

### Tasks Table
- `id` - INT (Primary Key)
- `name` - NVARCHAR(255)
- `type` - NVARCHAR(50)
- `status` - NVARCHAR(50) (Pending, In Progress, Completed)
- `dueDate` - DATE
- `assigneeId` - INT (Foreign Key)
- `createdAt` - DATETIME
- `updatedAt` - DATETIME

### Members Table
- `id` - INT (Primary Key)
- `name` - NVARCHAR(100)
- `email` - NVARCHAR(100) (Unique)
- `avatar` - NVARCHAR(255)
- `role` - NVARCHAR(50)
- `createdAt` - DATETIME

## 💡 Lưu ý

- Database và tables sẽ được tạo tự động khi chạy server lần đầu
- Dữ liệu mẫu sẽ được insert tự động nếu database trống
- CORS đã được enable cho tất cả origins

