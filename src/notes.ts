import express, { Router } from 'express';
import { pool } from './db';
import { validateNote } from './validate';

export const notes = Router();

notes.get('/', async (_req, res) => {
  const { rows } = await pool.query(
    'SELECT id, text, created_at FROM notes ORDER BY id',
  );
  res.json(rows);
});

notes.post('/', express.json(), async (req, res) => {
  const result = validateNote(req.body);
  if (!result.ok) {
    res.status(400).json({ error: result.error });
    return;
  }
  const { rows } = await pool.query(
    'INSERT INTO notes (text) VALUES ($1) RETURNING id, text, created_at',
    [result.text],
  );
  res.status(201).json(rows[0]);
});
