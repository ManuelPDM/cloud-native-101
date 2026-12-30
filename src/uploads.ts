import express, { Router } from 'express';
import { randomUUID } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

// Uploaded files are saved in the uploads folder, next to the API's code.
const uploadDir = path.join(process.cwd(), 'uploads');
const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

export const uploads = Router();

uploads.post('/', express.raw({ type: '*/*', limit: '5mb' }), async (req, res) => {
  await mkdir(uploadDir, { recursive: true });
  const id = randomUUID();
  await writeFile(path.join(uploadDir, id), req.body);
  await writeFile(
    path.join(uploadDir, `${id}.type`),
    req.get('content-type') ?? 'application/octet-stream',
  );
  res.status(201).json({ id });
});

uploads.get('/:id', async (req, res) => {
  const { id } = req.params;
  if (!uuidPattern.test(id)) {
    res.sendStatus(404);
    return;
  }
  try {
    const data = await readFile(path.join(uploadDir, id));
    const type = await readFile(path.join(uploadDir, `${id}.type`), 'utf8');
    res.type(type).send(data);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
      res.sendStatus(404);
      return;
    }
    throw error;
  }
});
