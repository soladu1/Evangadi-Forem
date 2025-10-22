const mysql = require('mysql2/promise');
require('dotenv').config({ quiet: true }); // quiet removes dotenv logs

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

(async () => {
  try {
    const connection = await pool.getConnection();
    console.log(`✅ Database connected successfully!`);
    console.log(`👤 Connected as user: ${process.env.DB_USER}`);
    console.log(`🗄️  Database name: ${process.env.DB_NAME}`);
    console.log(`🌐 Host: ${process.env.DB_HOST}`);
    connection.release();
  } catch (err) {
    console.error('❌ Database connection failed:', err.message);
  }
})();

module.exports = pool;
