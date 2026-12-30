import express from 'express';
import { config } from './config';
import { pool } from './db';
import { logger } from './logger';
import { notes } from './notes';
import { uploads } from './uploads';

const app = express();

// Log every request once its response has been sent
app.use((req, res, next) => {
  const start = Date.now();
  const path = req.path;
  res.on('finish', () => {
    const fields = {
      method: req.method,
      path,
      status: res.statusCode,
      durationMs: Date.now() - start,
    };
    if (path === '/health') {
      logger.debug('request', fields);
    } else {
      logger.info('request', fields);
    }
  });
  next();
});

app.get('/health', async (_req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ status: 'ok' });
  } catch {
    res.status(503).json({ status: 'unavailable' });
  }
});

app.use('/notes', notes);
app.use('/uploads', uploads);

const server = app.listen(config.port, () => {
  logger.info('API listening', { port: config.port });
});

process.on('SIGTERM', () => {
  logger.info('SIGTERM received, shutting down');
  server.close(async () => {
    await pool.end();
    logger.info('Shutdown complete');
    process.exit(0);
  });
});
