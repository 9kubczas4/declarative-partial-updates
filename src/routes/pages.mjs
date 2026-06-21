import { Router } from 'express';
import { cardOrder, loadCard } from '../data/cards.mjs';
import {
  renderDpuPatch,
  renderDpuSkeletonGrid,
  renderSkeletonGrid,
} from '../rendering/cards.mjs';
import {
  fillTemplate,
  readPage,
  splitTemplate,
} from '../rendering/templates.mjs';

const dpuStreamMarker = '<!-- DPU_STREAM -->';

export function createPageRouter() {
  const router = Router();

  router.get('/', (_req, res) => {
    res.redirect('/dpu');
  });

  router.get('/normal', async (_req, res) => {
    const page = await readPage('normal.html');
    res.type('html').send(
      fillTemplate(page, { skeletonGrid: renderSkeletonGrid() }),
    );
  });

  router.get('/dpu', async (_req, res) => {
    res.set({
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
      'X-Accel-Buffering': 'no',
    });

    const dpuPage = fillTemplate(
      await readPage('dpu.html'),
      { dpuSkeletonGrid: renderDpuSkeletonGrid() },
    );
    const [pageStart, pageEnd] = splitTemplate(dpuPage, dpuStreamMarker);

    res.write(pageStart);

    const patchJobs = cardOrder.map(async (name) => {
      const card = await loadCard(name);
      res.write(renderDpuPatch(card));
    });

    await Promise.allSettled(patchJobs);
    res.end(pageEnd);
  });

  return router;
}
