const bcrypt = require('bcryptjs');
const pool = require('./config/db');

async function run() {
  try {
    const hash = await bcrypt.hash('password', 10);
    await pool.execute('UPDATE users SET password_hash = ?', [hash]);
    console.log('✅ All seeded users updated to password: "password"');
  } catch (err) {
    console.error('Error updating passwords:', err.message);
  } finally {
    process.exit(0);
  }
}

run();
