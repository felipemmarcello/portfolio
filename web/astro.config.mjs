import { defineConfig } from 'astro/config';
import { fork } from 'node:child_process';

// Wrangler resolves the custom Rust build directory from the process working directory.
function connectApi(server) {
  let ready;
  function startApi() {
    const child = fork(new URL('../scripts/local-api.mjs', import.meta.url), {
      cwd: new URL('../', import.meta.url),
      execArgv: [],
      windowsHide: true,
    });
    const stop = () => child.disconnect();
    server.httpServer.once('close', stop);
    return new Promise((resolve, reject) => {
      child.once('message', resolve);
      child.once('exit', () => {
        server.httpServer.off('close', stop);
        ready = undefined;
        reject(new Error('Local Worker stopped. Check the Wrangler build logs.'));
      });
      child.once('error', reject);
    });
  }

  server.middlewares.use(async (req, res, next) => {
    if (!req.url?.startsWith('/api/')) return next();
    try {
      ready ??= startApi();
      const port = await ready;
      const response = await fetch(`http://127.0.0.1:${port}${req.url}`, {
        method: req.method,
        headers: {
          accept: 'application/json',
          'accept-encoding': 'identity',
          ...(req.headers['sec-fetch-site'] && { 'sec-fetch-site': req.headers['sec-fetch-site'] }),
          ...(req.headers.origin && { origin: req.headers.origin }),
        },
      });
      res.writeHead(response.status, Object.fromEntries(response.headers));
      res.end(Buffer.from(await response.arrayBuffer()));
    } catch (error) {
      next(error);
    }
  });
}

export default defineConfig({
  output: 'static',
  trailingSlash: 'never',
  compressHTML: true,
  prefetch: {
    prefetchAll: false,
    defaultStrategy: 'hover',
  },
  build: {
    format: 'directory',
  },
  i18n: {
    locales: ['pt-br', 'en'],
    defaultLocale: 'pt-br',
    routing: {
      prefixDefaultLocale: false,
    },
  },
  vite: {
    plugins: [{
      name: 'portfolio-local-api',
      configureServer: connectApi,
      configurePreviewServer: connectApi,
    }],
    build: {
      assetsInlineLimit: 0,
    },
  },
});
