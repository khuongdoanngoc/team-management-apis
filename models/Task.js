const { getPool, sql } = require('../config/database');

class Task {
  // Lấy tất cả tasks với thông tin assignee (có pagination và filtering)
  static async getAll(options = {}) {
    try {
      const pool = getPool();
      const { 
        limit = 10, 
        offset = 0, 
        sortBy = 'createdAt', 
        order = 'DESC',
        status,
        type,
        assigneeId,
        search
      } = options;

      // Build WHERE clause
      let whereConditions = [];
      let request = pool.request();

      if (status) {
        whereConditions.push('t.status = @status');
        request.input('status', sql.NVarChar, status);
      }

      if (type) {
        whereConditions.push('t.type = @type');
        request.input('type', sql.NVarChar, type);
      }

      if (assigneeId) {
        whereConditions.push('t.assigneeId = @assigneeId');
        request.input('assigneeId', sql.Int, parseInt(assigneeId));
      }

      if (search) {
        whereConditions.push('t.name LIKE @search');
        request.input('search', sql.NVarChar, `%${search}%`);
      }

      const whereClause = whereConditions.length > 0 
        ? `WHERE ${whereConditions.join(' AND ')}` 
        : '';

      // Add pagination params
      request.input('limit', sql.Int, limit);
      request.input('offset', sql.Int, offset);

      const result = await request.query(`
        SELECT 
          t.id,
          t.name,
          t.type,
          t.status,
          t.dueDate,
          t.assigneeId,
          t.createdAt,
          t.updatedAt,
          m.name as assigneeName,
          m.email as assigneeEmail,
          m.avatar as assigneeAvatar
        FROM Tasks t
        LEFT JOIN Members m ON t.assigneeId = m.id
        ${whereClause}
        ORDER BY t.${sortBy} ${order}
        OFFSET @offset ROWS
        FETCH NEXT @limit ROWS ONLY
      `);
      return result.recordset;
    } catch (error) {
      throw error;
    }
  }

  // Đếm tổng số tasks (có filtering)
  static async count(filters = {}) {
    try {
      const pool = getPool();
      const { status, type, assigneeId, search } = filters;

      // Build WHERE clause
      let whereConditions = [];
      let request = pool.request();

      if (status) {
        whereConditions.push('status = @status');
        request.input('status', sql.NVarChar, status);
      }

      if (type) {
        whereConditions.push('type = @type');
        request.input('type', sql.NVarChar, type);
      }

      if (assigneeId) {
        whereConditions.push('assigneeId = @assigneeId');
        request.input('assigneeId', sql.Int, parseInt(assigneeId));
      }

      if (search) {
        whereConditions.push('name LIKE @search');
        request.input('search', sql.NVarChar, `%${search}%`);
      }

      const whereClause = whereConditions.length > 0 
        ? `WHERE ${whereConditions.join(' AND ')}` 
        : '';

      const result = await request.query(`
        SELECT COUNT(*) as total
        FROM Tasks
        ${whereClause}
      `);
      return result.recordset[0].total;
    } catch (error) {
      throw error;
    }
  }

  // Lấy task theo ID
  static async getById(id) {
    try {
      const pool = getPool();
      const result = await pool.request()
        .input('id', sql.Int, id)
        .query(`
          SELECT 
            t.id,
            t.name,
            t.type,
            t.status,
            t.dueDate,
            t.assigneeId,
            t.createdAt,
            t.updatedAt,
            m.name as assigneeName,
            m.email as assigneeEmail,
            m.avatar as assigneeAvatar
          FROM Tasks t
          LEFT JOIN Members m ON t.assigneeId = m.id
          WHERE t.id = @id
        `);
      return result.recordset[0];
    } catch (error) {
      throw error;
    }
  }

  // Tạo task mới
  static async create(taskData) {
    try {
      const pool = getPool();
      const result = await pool.request()
        .input('name', sql.NVarChar, taskData.name)
        .input('type', sql.NVarChar, taskData.type)
        .input('status', sql.NVarChar, taskData.status || 'Pending')
        .input('dueDate', sql.Date, taskData.dueDate)
        .input('assigneeId', sql.Int, taskData.assigneeId)
        .query(`
          INSERT INTO Tasks (name, type, status, dueDate, assigneeId)
          OUTPUT INSERTED.*
          VALUES (@name, @type, @status, @dueDate, @assigneeId)
        `);
      return result.recordset[0];
    } catch (error) {
      throw error;
    }
  }

  // Cập nhật task
  static async update(id, taskData) {
    try {
      const pool = getPool();
      const result = await pool.request()
        .input('id', sql.Int, id)
        .input('name', sql.NVarChar, taskData.name)
        .input('type', sql.NVarChar, taskData.type)
        .input('status', sql.NVarChar, taskData.status)
        .input('dueDate', sql.Date, taskData.dueDate)
        .input('assigneeId', sql.Int, taskData.assigneeId)
        .query(`
          UPDATE Tasks
          SET 
            name = @name,
            type = @type,
            status = @status,
            dueDate = @dueDate,
            assigneeId = @assigneeId,
            updatedAt = GETDATE()
          OUTPUT INSERTED.*
          WHERE id = @id
        `);
      return result.recordset[0];
    } catch (error) {
      throw error;
    }
  }

  // Xóa task
  static async delete(id) {
    try {
      const pool = getPool();
      await pool.request()
        .input('id', sql.Int, id)
        .query('DELETE FROM Tasks WHERE id = @id');
      return { message: 'Task deleted successfully' };
    } catch (error) {
      throw error;
    }
  }

  // Lấy thống kê tasks
  static async getStats() {
    try {
      const pool = getPool();
      const result = await pool.request().query(`
        SELECT 
          COUNT(*) as totalTasks,
          SUM(CASE WHEN status = 'Completed' THEN 1 ELSE 0 END) as completed,
          SUM(CASE WHEN status = 'In Progress' THEN 1 ELSE 0 END) as inProgress,
          SUM(CASE WHEN status = 'Pending' THEN 1 ELSE 0 END) as pending
        FROM Tasks
      `);
      return result.recordset[0];
    } catch (error) {
      throw error;
    }
  }
}

module.exports = Task;

