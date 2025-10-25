const Task = require('../models/Task');
const { sendSuccess, sendError } = require('../utils/responseHandler');
const { parsePaginationParams, parseSortParams, buildPaginationResponse } = require('../utils/pagination');

// Lấy tất cả tasks (có pagination và filtering)
exports.getAllTasks = async (req, res) => {
  try {
    // Parse pagination params
    const { page, limit, offset } = parsePaginationParams(req.query);
    
    // Parse sort params - allow sorting by these fields
    const allowedSortFields = ['id', 'name', 'type', 'status', 'dueDate', 'createdAt', 'updatedAt'];
    const { sortBy, order } = parseSortParams(req.query, allowedSortFields, 'createdAt');
    
    // Extract filter params
    const { status, type, assigneeId, search } = req.query;
    
    // Build options object
    const options = {
      limit,
      offset,
      sortBy,
      order,
      status,
      type,
      assigneeId,
      search
    };
    
    // Get tasks and total count
    const [tasks, total] = await Promise.all([
      Task.getAll(options),
      Task.count({ status, type, assigneeId, search })
    ]);
    
    // Build paginated response
    const paginatedData = buildPaginationResponse(tasks, total, page, limit);
    
    return sendSuccess(res, 200, 'Tasks retrieved successfully', paginatedData);
  } catch (error) {
    return sendError(res, 500, error.message);
  }
};

// Lấy task theo ID
exports.getTaskById = async (req, res) => {
  try {
    const task = await Task.getById(req.params.id);
    if (!task) {
      return sendError(res, 404, 'Task not found');
    }
    return sendSuccess(res, 200, 'Task retrieved successfully', task);
  } catch (error) {
    return sendError(res, 500, error.message);
  }
};

// Tạo task mới
exports.createTask = async (req, res) => {
  try {
    const task = await Task.create(req.body);
    return sendSuccess(res, 201, 'Task created successfully', task);
  } catch (error) {
    return sendError(res, 500, error.message);
  }
};

// Cập nhật task
exports.updateTask = async (req, res) => {
  try {
    const task = await Task.update(req.params.id, req.body);
    if (!task) {
      return sendError(res, 404, 'Task not found');
    }
    return sendSuccess(res, 200, 'Task updated successfully', task);
  } catch (error) {
    return sendError(res, 500, error.message);
  }
};

// Xóa task
exports.deleteTask = async (req, res) => {
  try {
    await Task.delete(req.params.id);
    return sendSuccess(res, 200, 'Task deleted successfully', null);
  } catch (error) {
    return sendError(res, 500, error.message);
  }
};

// Lấy thống kê tasks
exports.getTaskStats = async (req, res) => {
  try {
    const stats = await Task.getStats();
    return sendSuccess(res, 200, 'Task statistics retrieved successfully', stats);
  } catch (error) {
    return sendError(res, 500, error.message);
  }
};

