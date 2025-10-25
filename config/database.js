const sql = require('mssql');
require('dotenv').config();

const config = {
  server: process.env.DB_SERVER,
  port: parseInt(process.env.DB_PORT),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  options: {
    encrypt: false,
    trustServerCertificate: true,
    enableArithAbort: true
  }
};

let pool = null;

const connectDB = async () => {
  try {
    if (pool) {
      return pool;
    }
    
    // Bước 1: Tạo database nếu chưa tồn tại (connect vào master trước)
    await createDatabaseIfNotExists();
    
    // Bước 2: Connect vào database chính
    pool = await sql.connect(config);
    console.log('✅ Connected to MSSQL Database');
    
    // Bước 3: Tạo bảng nếu chưa tồn tại
    await createTablesIfNotExists();
    
    return pool;
  } catch (error) {
    console.error('❌ Database connection error:', error.message);
    throw error;
  }
};

const createDatabaseIfNotExists = async () => {
  try {
    const masterConfig = { ...config, database: 'master' };
    const masterPool = await sql.connect(masterConfig);
    
    const result = await masterPool.request()
      .query(`SELECT database_id FROM sys.databases WHERE Name = '${config.database}'`);
    
    if (result.recordset.length === 0) {
      await masterPool.request().query(`CREATE DATABASE ${config.database}`);
      console.log(`✅ Database '${config.database}' created`);
    }
    
    await masterPool.close();
  } catch (error) {
    console.error('Error creating database:', error.message);
  }
};

const createTablesIfNotExists = async () => {
  try {
    // Tạo bảng Members
    await pool.request().query(`
      IF NOT EXISTS (SELECT * FROM sysobjects WHERE name='Members' AND xtype='U')
      CREATE TABLE Members (
        id INT PRIMARY KEY IDENTITY(1,1),
        name NVARCHAR(100) NOT NULL,
        email NVARCHAR(100) UNIQUE NOT NULL,
        avatar NVARCHAR(255),
        role NVARCHAR(50),
        createdAt DATETIME DEFAULT GETDATE()
      )
    `);
    
    // Tạo bảng Tasks
    await pool.request().query(`
      IF NOT EXISTS (SELECT * FROM sysobjects WHERE name='Tasks' AND xtype='U')
      CREATE TABLE Tasks (
        id INT PRIMARY KEY IDENTITY(1,1),
        name NVARCHAR(255) NOT NULL,
        type NVARCHAR(50) NOT NULL,
        status NVARCHAR(50) DEFAULT 'Pending',
        dueDate DATE,
        assigneeId INT,
        createdAt DATETIME DEFAULT GETDATE(),
        updatedAt DATETIME DEFAULT GETDATE(),
        FOREIGN KEY (assigneeId) REFERENCES Members(id) ON DELETE SET NULL
      )
    `);
    
    console.log('✅ Tables created/verified');
    
    // Insert dữ liệu mẫu nếu bảng rỗng
    await insertSampleData();
    
  } catch (error) {
    console.error('Error creating tables:', error.message);
  }
};

const insertSampleData = async () => {
  try {
    // Kiểm tra nếu đã có dữ liệu
    const membersCount = await pool.request().query('SELECT COUNT(*) as count FROM Members');
    
    if (membersCount.recordset[0].count === 0) {
      // Insert Members mẫu
      await pool.request().query(`
        INSERT INTO Members (name, email, avatar, role) VALUES
        ('Leslie Alexander', 'leslie@example.com', 'https://i.pravatar.cc/150?img=1', 'Developer'),
        ('Jerome Bell', 'jerome@example.com', 'https://i.pravatar.cc/150?img=2', 'Designer'),
        ('Courtney Henry', 'courtney@example.com', 'https://i.pravatar.cc/150?img=3', 'Project Manager'),
        ('Floyd Miles', 'floyd@example.com', 'https://i.pravatar.cc/150?img=4', 'Developer'),
        ('John Tran', 'john@example.com', 'https://i.pravatar.cc/150?img=5', 'Backend Developer'),
        ('Sandra Nguyen', 'sandra@example.com', 'https://i.pravatar.cc/150?img=6', 'Content Writer')
      `);
      
      // Insert Tasks mẫu
      await pool.request().query(`
        INSERT INTO Tasks (name, type, status, dueDate, assigneeId) VALUES
        ('Write dashboad requirement', 'document', 'In Progress', '2025-11-18', 1),
        ('Confirm All task design', 'design', 'Completed', '2025-10-20', 2),
        ('Update Members document', 'document', 'Pending', '2025-12-18', 3),
        ('Implement settings page - UI', 'development', 'In Progress', '2025-11-18', 4),
        ('Implement settings page - Server', 'development', 'In Progress', '2025-11-18', 5),
        ('Update translation terms', 'document', 'Pending', '2025-11-18', 6)
      `);
      
      console.log('✅ Sample data inserted');
    }
  } catch (error) {
    console.error('Error inserting sample data:', error.message);
  }
};

const getPool = () => {
  if (!pool) {
    throw new Error('Database not connected. Call connectDB first.');
  }
  return pool;
};

module.exports = {
  connectDB,
  getPool,
  sql
};

