const { getPool, sql } = require('../config/database');

class Member {
  // Lấy tất cả members (có pagination và filtering)
  static async getAll(options = {}) {
    try {
      const pool = getPool();
      const { 
        limit = 10, 
        offset = 0, 
        sortBy = 'createdAt', 
        order = 'DESC',
        role,
        search
      } = options;

      // Build WHERE clause
      let whereConditions = [];
      let request = pool.request();

      if (role) {
        whereConditions.push('m.role = @role');
        request.input('role', sql.NVarChar, role);
      }

      if (search) {
        whereConditions.push('(m.name LIKE @search OR m.email LIKE @search)');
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
          m.id,
          m.name,
          m.email,
          m.avatar,
          m.role,
          m.createdAt,
          COUNT(t.id) as taskCount
        FROM Members m
        LEFT JOIN Tasks t ON m.id = t.assigneeId
        ${whereClause}
        GROUP BY m.id, m.name, m.email, m.avatar, m.role, m.createdAt
        ORDER BY m.${sortBy} ${order}
        OFFSET @offset ROWS
        FETCH NEXT @limit ROWS ONLY
      `);
      return result.recordset;
    } catch (error) {
      throw error;
    }
  }

  // Đếm tổng số members (có filtering)
  static async count(filters = {}) {
    try {
      const pool = getPool();
      const { role, search } = filters;

      // Build WHERE clause
      let whereConditions = [];
      let request = pool.request();

      if (role) {
        whereConditions.push('role = @role');
        request.input('role', sql.NVarChar, role);
      }

      if (search) {
        whereConditions.push('(name LIKE @search OR email LIKE @search)');
        request.input('search', sql.NVarChar, `%${search}%`);
      }

      const whereClause = whereConditions.length > 0 
        ? `WHERE ${whereConditions.join(' AND ')}` 
        : '';

      const result = await request.query(`
        SELECT COUNT(*) as total
        FROM Members
        ${whereClause}
      `);
      return result.recordset[0].total;
    } catch (error) {
      throw error;
    }
  }

  // Lấy member theo ID
  static async getById(id) {
    try {
      const pool = getPool();
      const result = await pool.request()
        .input('id', sql.Int, id)
        .query(`
          SELECT 
            m.id,
            m.name,
            m.email,
            m.avatar,
            m.role,
            m.createdAt,
            COUNT(t.id) as taskCount
          FROM Members m
          LEFT JOIN Tasks t ON m.id = t.assigneeId
          WHERE m.id = @id
          GROUP BY m.id, m.name, m.email, m.avatar, m.role, m.createdAt
        `);
      return result.recordset[0];
    } catch (error) {
      throw error;
    }
  }

  // Tạo member mới
  static async create(memberData) {
    try {
      const pool = getPool();
      const result = await pool.request()
        .input('name', sql.NVarChar, memberData.name)
        .input('email', sql.NVarChar, memberData.email)
        .input('avatar', sql.NVarChar, memberData.avatar || null)
        .input('role', sql.NVarChar, memberData.role || null)
        .query(`
          INSERT INTO Members (name, email, avatar, role)
          OUTPUT INSERTED.*
          VALUES (@name, @email, @avatar, @role)
        `);
      return result.recordset[0];
    } catch (error) {
      throw error;
    }
  }

  // Cập nhật member
  static async update(id, memberData) {
    try {
      const pool = getPool();
      const result = await pool.request()
        .input('id', sql.Int, id)
        .input('name', sql.NVarChar, memberData.name)
        .input('email', sql.NVarChar, memberData.email)
        .input('avatar', sql.NVarChar, memberData.avatar)
        .input('role', sql.NVarChar, memberData.role)
        .query(`
          UPDATE Members
          SET 
            name = @name,
            email = @email,
            avatar = @avatar,
            role = @role
          OUTPUT INSERTED.*
          WHERE id = @id
        `);
      return result.recordset[0];
    } catch (error) {
      throw error;
    }
  }

  // Xóa member
  static async delete(id) {
    try {
      const pool = getPool();
      // Kiểm tra nếu member có tasks
      const taskCheck = await pool.request()
        .input('id', sql.Int, id)
        .query('SELECT COUNT(*) as count FROM Tasks WHERE assigneeId = @id');
      
      if (taskCheck.recordset[0].count > 0) {
        throw new Error('Cannot delete member with assigned tasks');
      }
      
      await pool.request()
        .input('id', sql.Int, id)
        .query('DELETE FROM Members WHERE id = @id');
      return { message: 'Member deleted successfully' };
    } catch (error) {
      throw error;
    }
  }

  // Lấy tasks của member
  static async getTasks(memberId) {
    try {
      const pool = getPool();
      const result = await pool.request()
        .input('memberId', sql.Int, memberId)
        .query(`
          SELECT 
            t.id,
            t.name,
            t.type,
            t.status,
            t.dueDate,
            t.createdAt,
            t.updatedAt
          FROM Tasks t
          WHERE t.assigneeId = @memberId
          ORDER BY t.dueDate ASC
        `);
      return result.recordset;
    } catch (error) {
      throw error;
    }
  }
}

module.exports = Member;

