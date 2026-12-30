import express from 'express';
import settings from './config.json';
import { logger } from './logger';
import { notes } from './notes';
import { setupSchema } from './schema';
import { uploads } from './uploads';

const app = express();

// Log every request once its response has been sent
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    if (settings.logLevel === 'debug' || settings.logLevel === 'info') {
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

setupSchema().then(() => {
  app.listen(settings.port, () => console.log(`API listening on port ${settings.port}`));
});
