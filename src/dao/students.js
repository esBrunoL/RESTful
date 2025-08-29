
import { Student } from '../models/student.mongo.js';
import { createMySqlPool, getPool } from '../db/mysql.js';

function dbKind() { return (process.env.DB || 'Mongo').toLowerCase(); }

export async function getStudents(filter = {}) {
  const kind = dbKind();
  if (kind === 'mysql') {
    await createMySqlPool();
    const pool = getPool();
    let sql = 'SELECT id, name, program FROM students';
    const params = [];
    if (filter.program) {
      sql += ' WHERE program = ?';
      params.push(filter.program);
    }
    const [rows] = await pool.execute(sql, params);
    return rows.map(r => ({ id: String(r.id), name: r.name, program: r.program }));
  }
  // default Mongo
  const q = {};
  if (filter.program) q.program = filter.program;
  const docs = await Student.find(q).lean();
  return docs.map(d => ({ id: String(d._id), name: d.name, program: d.program }));
}

export async function addStudent({ name, program }) {
  const kind = dbKind();
  if (kind === 'mysql') {
    await createMySqlPool();
    const pool = getPool();
    const [result] = await pool.execute('INSERT INTO students (name, program) VALUES (?, ?)', [name, program]);
    const id = result.insertId;
    return { id: String(id), name, program };
  }
  // default Mongo
  const doc = await Student.create({ name, program });
  return { id: String(doc._id), name: doc.name, program: doc.program };
}
