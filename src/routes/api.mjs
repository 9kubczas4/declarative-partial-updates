import { Router } from 'express';
import { loadAllCards } from '../data/cards.mjs';

export function createApiRouter() {
  const router = Router();

  router.get('/cards', async (_req, res) => {
    res.json(await loadAllCards());
  });

  return router;
}
