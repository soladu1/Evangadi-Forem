const mysql = require('mysql2/promise');
require('dotenv').config({ quiet: true }); // removes dotenv logs

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',   // fallback for local dev
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'evangadi-db',
  port: process.env.DB_PORT || 3306
});

(async () => {
  try {
    const connection = await pool.getConnection();
    console.log('✅ Database connected successfully!');
    console.log(`👤 Connected as user: ${process.env.DB_USER || 'root'}`);
    console.log(`🗄️  Database name: ${process.env.DB_NAME || 'evangadi-db'}`);
    console.log(`🌐 Host: ${process.env.DB_HOST || 'localhost'}`);
    console.log(`🔌 Port: ${process.env.DB_PORT || 3306}`);
    connection.release();
  } catch (err) {
    console.error('❌ Database connection failed:', err.message);
  }
})();

module.exports = pool;
