import { mkdir } from 'node:fs/promises';
import { unstable_dev } from 'wrangler';

// Wrangler validates the static assets directory even when Astro serves the pages.
await mkdir('web/dist', { recursive: true });
const worker = await unstable_dev('crates/portfolio-worker/build/index.js', {
  config: 'wrangler.jsonc',
  local: true,
  port: 0,
  experimental: { watch: false, disableExperimentalWarning: true },
});
if (process.connected) {
  process.once('disconnect', () => worker.stop());
  process.send(worker.port);
} else {
  await worker.stop();
}
