/**
 * A visitor who leaves while a photo is being optimised must not break that
 * photo for everyone else. Unpatched Next 15.1.12 ties the optimiser's internal
 * read to the visitor's socket: once it closes, that size of the image hangs
 * until the server restarts (patches/next@15.1.12.patch, docs/03-AUDIT.md IMG-1).
 */
import { test, expect } from '@playwright/test';

test('IMG-1: an aborted image request does not hang later requests for the same image', async ({ baseURL }, info) => {
  // Unusual, per-attempt qualities, so no page or earlier attempt has cached them.
  const base = 60 + (info.retry % 3) * 4 + ['sk', 'en', 'mobile'].indexOf(info.project.name);
  const urls = ['chirurgia', 'interne', 'oaim', 'fro'].flatMap((dept) =>
    [828, 1080, 1200].map((w) => `${baseURL}/_next/image?url=%2Fimg%2Fdept-${dept}-1600.webp&w=${w}&q=${base}`));
  const headers = { accept: 'image/avif,image/webp' };

  await Promise.all(urls.map((u, i) => fetch(u, { headers, signal: AbortSignal.timeout(2 + i * 4) }).catch(() => null)));

  const statuses = await Promise.all(urls.map((u) =>
    fetch(u, { headers, signal: AbortSignal.timeout(20_000) }).then((r) => r.status, () => 'hung')));
  expect(statuses).toEqual(urls.map(() => 200));
});
