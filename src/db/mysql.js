
import mysql from 'mysql2/promise';

let pool;
export async function createMySqlPool() {
  if (pool) return pool;
  pool = await mysql.createPool({
    host: process.env.MYSQL_HOST || '127.0.0.1',
    port: Number(process.env.MYSQL_PORT || 3306),
    user: process.env.MYSQL_USER || 'root',
    password: process.env.MYSQL_PASSWORD || '',
    database: process.env.MYSQL_DATABASE || 'college',
    connectionLimit: 10
  });
  console.log('MySQL pool created');
  return pool;
}

export function getPool() { return pool; }
