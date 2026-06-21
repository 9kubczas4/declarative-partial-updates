import express from 'express';
import { createApiRouter } from './routes/api.mjs';
import { createPageRouter } from './routes/pages.mjs';

export function createShowcaseServer() {
  const app = express();

  app.use(express.static('public'));
  app.use('/api', createApiRouter());
  app.use(createPageRouter());

  return app;
}
