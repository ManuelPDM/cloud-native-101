import { appendFileSync } from 'node:fs';

const logFile = '/tmp/api.log';

type Fields = Record<string, unknown>;

function format(message: string, fields?: Fields): string {
  if (message === 'request' && fields) {
    return `${fields.method} ${fields.path} ${fields.status} ${fields.durationMs}ms`;
  }
  const extra = fields ? ` ${JSON.stringify(fields)}` : '';
  return `${message}${extra}`;
}

function write(level: string, message: string, fields?: Fields) {
  const line = `${new Date().toISOString()} ${level} ${format(message, fields)}\n`;
  appendFileSync(logFile, line);
}

export const logger = {
  info: (message: string, fields?: Fields) => write('INFO', message, fields),
  warn: (message: string, fields?: Fields) => write('WARN', message, fields),
  error: (message: string, fields?: Fields) => write('ERROR', message, fields),
};
