const express = require('express');
const router = express.Router();
const memberController = require('../controllers/memberController');

// GET /api/members - Lấy tất cả members
router.get('/', memberController.getAllMembers);

// GET /api/members/:id - Lấy member theo ID
router.get('/:id', memberController.getMemberById);

// GET /api/members/:id/tasks - Lấy tasks của member
router.get('/:id/tasks', memberController.getMemberTasks);

// POST /api/members - Tạo member mới
router.post('/', memberController.createMember);

// PUT /api/members/:id - Cập nhật member
router.put('/:id', memberController.updateMember);

// DELETE /api/members/:id - Xóa member
router.delete('/:id', memberController.deleteMember);

module.exports = router;

