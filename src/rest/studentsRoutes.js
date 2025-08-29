
import { Router } from 'express';
import { getStudents, addStudent } from '../dao/students.js';

const router = Router();

// GET /api/students?program=AI
router.get('/', async (req, res) => {
  try {
    const filter = {};
    if (req.query.program) filter.program = req.query.program;
    const data = await getStudents(filter);
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch students' });
  }
});

// POST /api/students
router.post('/', async (req, res) => {
  try {
    const { name, program } = req.body || {};
    if (!name || !program) {
      return res.status(400).json({ error: 'name and program are required' });
    }
    const created = await addStudent({ name, program });
    res.status(201).json(created);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to add student' });
  }
});

export default router;
