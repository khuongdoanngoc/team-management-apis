const Member = require('../models/Member');
const { sendSuccess, sendError } = require('../utils/responseHandler');
const { parsePaginationParams, parseSortParams, buildPaginationResponse } = require('../utils/pagination');

// Lấy tất cả members (có pagination và filtering)
exports.getAllMembers = async (req, res) => {
  try {
    // Parse pagination params
    const { page, limit, offset } = parsePaginationParams(req.query);
    
    // Parse sort params - allow sorting by these fields
    const allowedSortFields = ['id', 'name', 'email', 'role', 'createdAt'];
    const { sortBy, order } = parseSortParams(req.query, allowedSortFields, 'createdAt');
    
    // Extract filter params
    const { role, search } = req.query;
    
    // Build options object
    const options = {
      limit,
      offset,
      sortBy,
      order,
      role,
      search
    };
    
    // Get members and total count
    const [members, total] = await Promise.all([
      Member.getAll(options),
      Member.count({ role, search })
    ]);
    
    // Build paginated response
    const paginatedData = buildPaginationResponse(members, total, page, limit);
    
    return sendSuccess(res, 200, 'Members retrieved successfully', paginatedData);
  } catch (error) {
    return sendError(res, 500, error.message);
  }
};

// Lấy member theo ID
exports.getMemberById = async (req, res) => {
  try {
    const member = await Member.getById(req.params.id);
    if (!member) {
      return sendError(res, 404, 'Member not found');
    }
    return sendSuccess(res, 200, 'Member retrieved successfully', member);
  } catch (error) {
    return sendError(res, 500, error.message);
  }
};

// Tạo member mới
exports.createMember = async (req, res) => {
  try {
    const member = await Member.create(req.body);
    return sendSuccess(res, 201, 'Member created successfully', member);
  } catch (error) {
    return sendError(res, 500, error.message);
  }
};

// Cập nhật member
exports.updateMember = async (req, res) => {
  try {
    const member = await Member.update(req.params.id, req.body);
    if (!member) {
      return sendError(res, 404, 'Member not found');
    }
    return sendSuccess(res, 200, 'Member updated successfully', member);
  } catch (error) {
    return sendError(res, 500, error.message);
  }
};

// Xóa member
exports.deleteMember = async (req, res) => {
  try {
    await Member.delete(req.params.id);
    return sendSuccess(res, 200, 'Member deleted successfully', null);
  } catch (error) {
    return sendError(res, 500, error.message);
  }
};

// Lấy tasks của member
exports.getMemberTasks = async (req, res) => {
  try {
    const tasks = await Member.getTasks(req.params.id);
    return sendSuccess(res, 200, 'Member tasks retrieved successfully', tasks);
  } catch (error) {
    return sendError(res, 500, error.message);
  }
};

