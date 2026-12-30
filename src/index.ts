import express from 'express';
import { config } from './config';
import { logger } from './logger';
import { notes } from './notes';
import { uploads } from './uploads';

const app = express();

// Log every request once its response has been sent
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    if (config.logLevel === 'debug' || config.logLevel === 'info') {
      logger.info('request', {
        method: req.method,
        path: req.originalUrl,
        status: res.statusCode,
        durationMs: Date.now() - start,
      });
    }
  });
  next();
});

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use('/notes', notes);
app.use('/uploads', uploads);

app.listen(config.port, () => console.log(`API listening on port ${config.port}`));
