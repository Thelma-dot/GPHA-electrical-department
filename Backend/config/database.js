const { Pool } = require("pg");
require("dotenv").config();

let pool;

function createPool() {
  if (pool) return pool;

  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is required for Supabase Postgres connection");
  }

  pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: process.env.DB_SSL === "false" ? false : { rejectUnauthorized: false },
  });

  return pool;
}

function toPostgresPlaceholders(sql) {
  let index = 0;
  return sql.replace(/\?/g, () => {
    index += 1;
    return `$${index}`;
  });
}

async function query(sql, params = []) {
  const db = createPool();
  const text = toPostgresPlaceholders(sql);
  return db.query(text, params);
}

async function run(sql, params = []) {
  const result = await query(sql, params);
  return {
    changes: result.rowCount || 0,
    rows: result.rows,
  };
}

async function get(sql, params = []) {
  const result = await query(sql, params);
  return result.rows[0] || null;
}

async function all(sql, params = []) {
  const result = await query(sql, params);
  return result.rows;
}

async function initializeDatabase() {
  const db = createPool();
  await db.query("SELECT 1");
  console.log("✅ Connected to Supabase Postgres");
}

async function closeDatabase() {
  if (pool) {
    await pool.end();
    pool = null;
  }
}

module.exports = {
  initializeDatabase,
  closeDatabase,
  run,
  get,
  all,
  query,
};
