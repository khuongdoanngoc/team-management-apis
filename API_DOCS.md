# Team Management API Documentation

## Base URL
```
http://localhost:3000
```

## Response Format

Tất cả API responses đều follow format chuẩn:

**Success Response:**
```json
{
  "statusCode": 200,
  "message": "Success message",
  "data": { /* response data */ }
}
```

**Error Response:**
```json
{
  "statusCode": 400/404/500,
  "message": "Error message",
  "data": null
}
```

---

## 📋 Tasks APIs

### 1. Get All Tasks (với Pagination & Filtering)

**Endpoint:** `GET /api/tasks`

**Description:** Lấy danh sách tasks với hỗ trợ pagination, sorting và filtering

**Query Parameters:**

| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| page | integer | No | 1 | Số trang (min: 1) |
| limit | integer | No | 10 | Số items mỗi trang (min: 1, max: 100) |
| sortBy | string | No | createdAt | Field để sort (id, name, type, status, dueDate, createdAt, updatedAt) |
| order | string | No | DESC | Thứ tự sort (ASC, DESC) |
| status | string | No | - | Filter theo status (Pending, In Progress, Completed) |
| type | string | No | - | Filter theo type (document, design, development) |
| assigneeId | integer | No | - | Filter theo ID của assignee |
| search | string | No | - | Tìm kiếm theo tên task (partial match) |

**Request Example:**
```bash
GET /api/tasks?page=1&limit=10&status=In Progress&sortBy=dueDate&order=ASC
GET /api/tasks?assigneeId=1
GET /api/tasks?search=dashboard
GET /api/tasks?status=Pending&type=development
```

**Success Response (200):**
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
        "createdAt": "2025-10-20T10:00:00.000Z",
        "updatedAt": "2025-10-25T15:30:00.000Z",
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

**Error Response (500):**
```json
{
  "statusCode": 500,
  "message": "Database error message",
  "data": null
}
```

---

### 2. Get Task by ID

**Endpoint:** `GET /api/tasks/:id`

**Description:** Lấy thông tin chi tiết của một task

**Path Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| id | integer | Yes | Task ID |

**Request Example:**
```bash
GET /api/tasks/1
```

**Success Response (200):**
```json
{
  "statusCode": 200,
  "message": "Task retrieved successfully",
  "data": {
    "id": 1,
    "name": "Write dashboad requirement",
    "type": "document",
    "status": "In Progress",
    "dueDate": "2025-11-18",
    "assigneeId": 1,
    "createdAt": "2025-10-20T10:00:00.000Z",
    "updatedAt": "2025-10-25T15:30:00.000Z",
    "assigneeName": "Leslie Alexander",
    "assigneeEmail": "leslie@example.com",
    "assigneeAvatar": "https://i.pravatar.cc/150?img=1"
  }
}
```

**Error Response (404):**
```json
{
  "statusCode": 404,
  "message": "Task not found",
  "data": null
}
```

---

### 3. Create Task

**Endpoint:** `POST /api/tasks`

**Description:** Tạo một task mới

**Request Body:**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| name | string | Yes | Tên task (min: 1 char, max: 255 chars) |
| type | string | Yes | Loại task (document, design, development) |
| status | string | No | Status (Pending, In Progress, Completed). Default: Pending |
| dueDate | string | No | Deadline (ISO 8601 format: YYYY-MM-DD) |
| assigneeId | integer | No | ID của member được assign |

**Request Example:**
```bash
POST /api/tasks
Content-Type: application/json

{
  "name": "Implement user authentication",
  "type": "development",
  "status": "Pending",
  "dueDate": "2025-12-31",
  "assigneeId": 5
}
```

**Success Response (201):**
```json
{
  "statusCode": 201,
  "message": "Task created successfully",
  "data": {
    "id": 7,
    "name": "Implement user authentication",
    "type": "development",
    "status": "Pending",
    "dueDate": "2025-12-31",
    "assigneeId": 5,
    "createdAt": "2025-10-27T10:00:00.000Z",
    "updatedAt": "2025-10-27T10:00:00.000Z"
  }
}
```

**Error Response (500):**
```json
{
  "statusCode": 500,
  "message": "Error message from database",
  "data": null
}
```

---

### 4. Update Task

**Endpoint:** `PUT /api/tasks/:id`

**Description:** Cập nhật thông tin task

**Path Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| id | integer | Yes | Task ID |

**Request Body:**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| name | string | Yes | Tên task |
| type | string | Yes | Loại task |
| status | string | Yes | Status |
| dueDate | string | No | Deadline |
| assigneeId | integer | No | ID của member được assign |

**Request Example:**
```bash
PUT /api/tasks/1
Content-Type: application/json

{
  "name": "Write dashboard requirement - Updated",
  "type": "document",
  "status": "Completed",
  "dueDate": "2025-11-18",
  "assigneeId": 1
}
```

**Success Response (200):**
```json
{
  "statusCode": 200,
  "message": "Task updated successfully",
  "data": {
    "id": 1,
    "name": "Write dashboard requirement - Updated",
    "type": "document",
    "status": "Completed",
    "dueDate": "2025-11-18",
    "assigneeId": 1,
    "createdAt": "2025-10-20T10:00:00.000Z",
    "updatedAt": "2025-10-27T10:30:00.000Z"
  }
}
```

**Error Response (404):**
```json
{
  "statusCode": 404,
  "message": "Task not found",
  "data": null
}
```

---

### 5. Delete Task

**Endpoint:** `DELETE /api/tasks/:id`

**Description:** Xóa một task

**Path Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| id | integer | Yes | Task ID |

**Request Example:**
```bash
DELETE /api/tasks/1
```

**Success Response (200):**
```json
{
  "statusCode": 200,
  "message": "Task deleted successfully",
  "data": null
}
```

**Error Response (500):**
```json
{
  "statusCode": 500,
  "message": "Error message",
  "data": null
}
```

---

### 6. Get Task Statistics

**Endpoint:** `GET /api/tasks/stats`

**Description:** Lấy thống kê tổng quan về tasks

**Request Example:**
```bash
GET /api/tasks/stats
```

**Success Response (200):**
```json
{
  "statusCode": 200,
  "message": "Task statistics retrieved successfully",
  "data": {
    "totalTasks": 120,
    "completed": 75,
    "inProgress": 35,
    "pending": 10
  }
}
```

---

## 👥 Members APIs

### 1. Get All Members (với Pagination & Filtering)

**Endpoint:** `GET /api/members`

**Description:** Lấy danh sách members với hỗ trợ pagination, sorting và filtering

**Query Parameters:**

| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| page | integer | No | 1 | Số trang (min: 1) |
| limit | integer | No | 10 | Số items mỗi trang (min: 1, max: 100) |
| sortBy | string | No | createdAt | Field để sort (id, name, email, role, createdAt) |
| order | string | No | DESC | Thứ tự sort (ASC, DESC) |
| role | string | No | - | Filter theo role |
| search | string | No | - | Tìm kiếm theo tên hoặc email (partial match) |

**Request Example:**
```bash
GET /api/members?page=1&limit=10&sortBy=name&order=ASC
GET /api/members?role=Developer
GET /api/members?search=john
```

**Success Response (200):**
```json
{
  "statusCode": 200,
  "message": "Members retrieved successfully",
  "data": {
    "items": [
      {
        "id": 1,
        "name": "Leslie Alexander",
        "email": "leslie@example.com",
        "avatar": "https://i.pravatar.cc/150?img=1",
        "role": "Developer",
        "createdAt": "2025-10-01T10:00:00.000Z",
        "taskCount": 5
      }
    ],
    "pagination": {
      "currentPage": 1,
      "pageSize": 10,
      "totalItems": 15,
      "totalPages": 2,
      "hasNextPage": true,
      "hasPreviousPage": false
    }
  }
}
```

---

### 2. Get Member by ID

**Endpoint:** `GET /api/members/:id`

**Description:** Lấy thông tin chi tiết của một member

**Path Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| id | integer | Yes | Member ID |

**Request Example:**
```bash
GET /api/members/1
```

**Success Response (200):**
```json
{
  "statusCode": 200,
  "message": "Member retrieved successfully",
  "data": {
    "id": 1,
    "name": "Leslie Alexander",
    "email": "leslie@example.com",
    "avatar": "https://i.pravatar.cc/150?img=1",
    "role": "Developer",
    "createdAt": "2025-10-01T10:00:00.000Z",
    "taskCount": 5
  }
}
```

**Error Response (404):**
```json
{
  "statusCode": 404,
  "message": "Member not found",
  "data": null
}
```

---

### 3. Create Member

**Endpoint:** `POST /api/members`

**Description:** Tạo một member mới

**Request Body:**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| name | string | Yes | Tên member (max: 100 chars) |
| email | string | Yes | Email (unique, max: 100 chars) |
| avatar | string | No | URL avatar (max: 255 chars) |
| role | string | No | Role/position (max: 50 chars) |

**Request Example:**
```bash
POST /api/members
Content-Type: application/json

{
  "name": "John Smith",
  "email": "john.smith@example.com",
  "avatar": "https://i.pravatar.cc/150?img=10",
  "role": "Backend Developer"
}
```

**Success Response (201):**
```json
{
  "statusCode": 201,
  "message": "Member created successfully",
  "data": {
    "id": 7,
    "name": "John Smith",
    "email": "john.smith@example.com",
    "avatar": "https://i.pravatar.cc/150?img=10",
    "role": "Backend Developer",
    "createdAt": "2025-10-27T10:00:00.000Z"
  }
}
```

**Error Response (500):**
```json
{
  "statusCode": 500,
  "message": "Violation of UNIQUE KEY constraint 'UQ__Members__AB6E6164...'. Cannot insert duplicate key in object 'dbo.Members'.",
  "data": null
}
```

---

### 4. Update Member

**Endpoint:** `PUT /api/members/:id`

**Description:** Cập nhật thông tin member

**Path Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| id | integer | Yes | Member ID |

**Request Body:**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| name | string | Yes | Tên member |
| email | string | Yes | Email |
| avatar | string | No | URL avatar |
| role | string | No | Role/position |

**Request Example:**
```bash
PUT /api/members/1
Content-Type: application/json

{
  "name": "Leslie Alexander",
  "email": "leslie.alexander@example.com",
  "avatar": "https://i.pravatar.cc/150?img=1",
  "role": "Senior Developer"
}
```

**Success Response (200):**
```json
{
  "statusCode": 200,
  "message": "Member updated successfully",
  "data": {
    "id": 1,
    "name": "Leslie Alexander",
    "email": "leslie.alexander@example.com",
    "avatar": "https://i.pravatar.cc/150?img=1",
    "role": "Senior Developer"
  }
}
```

**Error Response (404):**
```json
{
  "statusCode": 404,
  "message": "Member not found",
  "data": null
}
```

---

### 5. Delete Member

**Endpoint:** `DELETE /api/members/:id`

**Description:** Xóa một member (chỉ khi member không có tasks được assign)

**Path Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| id | integer | Yes | Member ID |

**Request Example:**
```bash
DELETE /api/members/1
```

**Success Response (200):**
```json
{
  "statusCode": 200,
  "message": "Member deleted successfully",
  "data": null
}
```

**Error Response (500):**
```json
{
  "statusCode": 500,
  "message": "Cannot delete member with assigned tasks",
  "data": null
}
```

---

### 6. Get Member's Tasks

**Endpoint:** `GET /api/members/:id/tasks`

**Description:** Lấy danh sách tất cả tasks được assign cho member

**Path Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| id | integer | Yes | Member ID |

**Request Example:**
```bash
GET /api/members/1/tasks
```

**Success Response (200):**
```json
{
  "statusCode": 200,
  "message": "Member tasks retrieved successfully",
  "data": [
    {
      "id": 1,
      "name": "Write dashboad requirement",
      "type": "document",
      "status": "In Progress",
      "dueDate": "2025-11-18",
      "createdAt": "2025-10-20T10:00:00.000Z",
      "updatedAt": "2025-10-25T15:30:00.000Z"
    },
    {
      "id": 4,
      "name": "Implement settings page - UI",
      "type": "development",
      "status": "In Progress",
      "dueDate": "2025-11-18",
      "createdAt": "2025-10-22T10:00:00.000Z",
      "updatedAt": "2025-10-25T15:30:00.000Z"
    }
  ]
}
```

**Error Response (500):**
```json
{
  "statusCode": 500,
  "message": "Error message",
  "data": null
}
```

---

## 🏠 Home/Health Check

### Get API Info

**Endpoint:** `GET /`

**Description:** Lấy thông tin về API và available endpoints

**Request Example:**
```bash
GET /
```

**Success Response (200):**
```json
{
  "statusCode": 200,
  "message": "Welcome to Team Management API",
  "data": {
    "version": "1.0.0",
    "endpoints": {
      "tasks": "/api/tasks",
      "members": "/api/members",
      "taskStats": "/api/tasks/stats"
    }
  }
}
```

---

## 📝 Common HTTP Status Codes

| Status Code | Description |
|-------------|-------------|
| 200 | OK - Request thành công |
| 201 | Created - Resource được tạo thành công |
| 400 | Bad Request - Invalid request data |
| 404 | Not Found - Resource không tồn tại |
| 500 | Internal Server Error - Lỗi server |

---

## 🔍 Data Types

### Task Object
```typescript
{
  id: number,
  name: string,
  type: 'document' | 'design' | 'development',
  status: 'Pending' | 'In Progress' | 'Completed',
  dueDate: string | null,        // ISO 8601 format
  assigneeId: number | null,
  createdAt: string,              // ISO 8601 format
  updatedAt: string,              // ISO 8601 format
  assigneeName?: string | null,   // Khi join với Members
  assigneeEmail?: string | null,  // Khi join với Members
  assigneeAvatar?: string | null  // Khi join với Members
}
```

### Member Object
```typescript
{
  id: number,
  name: string,
  email: string,
  avatar: string | null,
  role: string | null,
  createdAt: string,              // ISO 8601 format
  taskCount?: number              // Khi có GROUP BY với Tasks
}
```

### Pagination Object
```typescript
{
  currentPage: number,
  pageSize: number,
  totalItems: number,
  totalPages: number,
  hasNextPage: boolean,
  hasPreviousPage: boolean
}
```

---

## 🚀 Quick Start Examples

### 1. Lấy tất cả tasks trang 1
```bash
curl http://localhost:3000/api/tasks?page=1&limit=10
```

### 2. Search tasks theo tên
```bash
curl http://localhost:3000/api/tasks?search=dashboard
```

### 3. Lấy tasks của một member cụ thể
```bash
curl http://localhost:3000/api/members/1/tasks
```

### 4. Tạo task mới
```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "name": "New Task",
    "type": "development",
    "status": "Pending",
    "dueDate": "2025-12-31",
    "assigneeId": 1
  }'
```

### 5. Update task status
```bash
curl -X PUT http://localhost:3000/api/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Write dashboard requirement",
    "type": "document",
    "status": "Completed",
    "dueDate": "2025-11-18",
    "assigneeId": 1
  }'
```

### 6. Filter tasks by status và sort by dueDate
```bash
curl "http://localhost:3000/api/tasks?status=In%20Progress&sortBy=dueDate&order=ASC"
```

---

## 📌 Notes

1. **Pagination:** Default page=1, limit=10. Maximum limit là 100 items per page.
2. **Sorting:** Chỉ cho phép sort theo các fields được định nghĩa trong allowedSortFields.
3. **Filtering:** Các filter parameters là case-sensitive.
4. **Search:** Search sử dụng LIKE query với partial match (wildcard ở đầu và cuối).
5. **Date Format:** Tất cả dates sử dụng ISO 8601 format (YYYY-MM-DD hoặc YYYY-MM-DDTHH:mm:ss.sssZ).
6. **CORS:** API enable CORS cho tất cả origins.
7. **Content-Type:** Request body phải là JSON với header `Content-Type: application/json`.

---

## 🔒 Database Constraints

1. **Members.email:** UNIQUE constraint - không cho phép duplicate email
2. **Tasks.assigneeId:** Foreign key reference đến Members.id với ON DELETE SET NULL
3. **Member deletion:** Không được xóa member nếu có tasks được assign (checked trong code)

---

## 🐛 Common Error Messages

### Database Errors
- `"Violation of UNIQUE KEY constraint"` - Email đã tồn tại khi tạo/update member
- `"Cannot delete member with assigned tasks"` - Cố gắng xóa member có tasks

### Validation Errors
- `"Task not found"` - Task ID không tồn tại
- `"Member not found"` - Member ID không tồn tại

### Server Errors
- `"Database not connected"` - Connection pool chưa được khởi tạo
- `"Something went wrong!"` - Unhandled server error

---

**Last Updated:** October 27, 2025
**API Version:** 1.0.0

