const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');

// GET /api/tasks - Lấy tất cả tasks
router.get('/', taskController.getAllTasks);

// GET /api/tasks/stats - Lấy thống kê tasks
router.get('/stats', taskController.getTaskStats);

// GET /api/tasks/:id - Lấy task theo ID
router.get('/:id', taskController.getTaskById);

// POST /api/tasks - Tạo task mới
router.post('/', taskController.createTask);

// PUT /api/tasks/:id - Cập nhật task
router.put('/:id', taskController.updateTask);

// DELETE /api/tasks/:id - Xóa task
router.delete('/:id', taskController.deleteTask);

module.exports = router;

