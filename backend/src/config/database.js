const { Pool } = require('pg');

// Database configuration
const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT) || 5432,
  database: process.env.DB_NAME || 'student_management_system',
  user: process.env.DB_USER || 'sms_user',
  password: process.env.DB_PASSWORD || '',
  max: 20, // Maximum number of connections in the pool
  idleTimeoutMillis: 30000, // Close idle connections after 30 seconds
  connectionTimeoutMillis: 2000, // Connection timeout
};

// Create connection pool
const pool = new Pool(dbConfig);

// Event handlers for the pool
pool.on('connect', (client) => {
  console.log('📦 New database connection established');
});

pool.on('error', (err, client) => {
  console.error('❌ Unexpected error on idle client', err);
});

// Function to test database connection
const testConnection = async () => {
  try {
    const client = await pool.connect();
    const result = await client.query('SELECT NOW() as current_time, version()');
    console.log('🔗 Database connected successfully');
    console.log('⏰ Server time:', result.rows[0].current_time);
    console.log('🐘 PostgreSQL version:', result.rows[0].version.split(' ')[0] + ' ' + result.rows[0].version.split(' ')[1]);
    client.release();
    return true;
  } catch (error) {
    // Don't log error here, let the caller handle it
    throw error;
  }
};

// Function to execute queries
const query = async (text, params) => {
  const start = Date.now();
  try {
    const res = await pool.query(text, params);
    const duration = Date.now() - start;
    console.log('🔍 Executed query', { text: text.substring(0, 50) + '...', duration, rows: res.rowCount });
    return res;
  } catch (error) {
    const duration = Date.now() - start;
    console.error('❌ Query error', { text: text.substring(0, 50) + '...', duration, error: error.message });
    throw error;
  }
};

// Function to get a client from the pool (for transactions)
const getClient = async () => {
  try {
    return await pool.connect();
  } catch (error) {
    console.error('❌ Failed to get database client:', error.message);
    throw error;
  }
};

// Function to execute transaction
const transaction = async (callback) => {
  const client = await getClient();
  try {
    await client.query('BEGIN');
    const result = await callback(client);
    await client.query('COMMIT');
    return result;
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
};

// Graceful shutdown
const closePool = async () => {
  try {
    await pool.end();
    console.log('🛑 Database pool closed');
  } catch (error) {
    console.error('❌ Error closing database pool:', error.message);
  }
};

// Common queries object for reusability
const queries = {
  // User queries
  users: {
    findByEmail: 'SELECT * FROM users WHERE email = $1',
    findById: 'SELECT * FROM users WHERE id = $1',
    create: `INSERT INTO users (email, password_hash, role, first_name, last_name) 
             VALUES ($1, $2, $3, $4, $5) RETURNING *`,
    update: `UPDATE users SET email = $2, first_name = $3, last_name = $4, updated_at = CURRENT_TIMESTAMP 
             WHERE id = $1 RETURNING *`,
    updatePassword: `UPDATE users SET password_hash = $2, updated_at = CURRENT_TIMESTAMP 
                     WHERE id = $1 RETURNING id, email, role`,
    deactivate: 'UPDATE users SET is_active = false, updated_at = CURRENT_TIMESTAMP WHERE id = $1'
  },
  
  // Student queries
  students: {
    findAll: `SELECT s.*, u.email, u.first_name, u.last_name, u.is_active 
              FROM students s JOIN users u ON s.user_id = u.id 
              ORDER BY s.student_id`,
    findById: `SELECT s.*, u.email, u.first_name, u.last_name, u.is_active 
               FROM students s JOIN users u ON s.user_id = u.id 
               WHERE s.id = $1`,
    findByUserId: `SELECT s.*, u.email, u.first_name, u.last_name, u.is_active 
                   FROM students s JOIN users u ON s.user_id = u.id 
                   WHERE s.user_id = $1`,
    findByStudentId: `SELECT s.*, u.email, u.first_name, u.last_name, u.is_active 
                      FROM students s JOIN users u ON s.user_id = u.id 
                      WHERE s.student_id = $1`,
    create: `INSERT INTO students (user_id, student_id, date_of_birth, gender, phone, address, 
             guardian_name, guardian_phone, guardian_email, admission_date, status) 
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11) RETURNING *`,
    update: `UPDATE students SET date_of_birth = $2, gender = $3, phone = $4, address = $5,
             guardian_name = $6, guardian_phone = $7, guardian_email = $8, status = $9,
             updated_at = CURRENT_TIMESTAMP WHERE id = $1 RETURNING *`
  },
  
  // Teacher queries
  teachers: {
    findAll: `SELECT t.*, u.email, u.first_name, u.last_name, u.is_active 
              FROM teachers t JOIN users u ON t.user_id = u.id 
              ORDER BY t.teacher_id`,
    findById: `SELECT t.*, u.email, u.first_name, u.last_name, u.is_active 
               FROM teachers t JOIN users u ON t.user_id = u.id 
               WHERE t.id = $1`,
    findByUserId: `SELECT t.*, u.email, u.first_name, u.last_name, u.is_active 
                   FROM teachers t JOIN users u ON t.user_id = u.id 
                   WHERE t.user_id = $1`
  }
};

module.exports = {
  pool,
  query,
  getClient,
  transaction,
  testConnection,
  closePool,
  queries
};