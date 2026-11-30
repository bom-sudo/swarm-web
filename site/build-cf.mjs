import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(root, '..');
const publicDir = path.join(root, 'public');
const workerSrc = path.join(root, 'worker', 'index.js');

// Keep site/public/swarm-web.js synced with the built library bundle
fs.copyFileSync(
  path.join(repoRoot, 'dist', 'swarm-web.js'),
  path.join(publicDir, 'swarm-web.js')
);

const outV0 = path.join(root, '.cloudflare', 'output', 'v0');
const defaultWorkerDir = path.join(outV0, 'workers', 'default');
const bundleDir = path.join(defaultWorkerDir, 'bundle');
const assetsDir = path.join(defaultWorkerDir, 'assets');

fs.rmSync(outV0, { recursive: true, force: true });
fs.mkdirSync(bundleDir, { recursive: true });
fs.mkdirSync(assetsDir, { recursive: true });

fs.writeFileSync(
  path.join(outV0, 'config.json'),
  JSON.stringify({ buildContext: { isPreview: false } }, null, 2)
);

fs.writeFileSync(
  path.join(defaultWorkerDir, 'worker.config.json'),
  JSON.stringify(
    {
      name: 'swarm',
      compatibilityDate: '2026-11-30',
      workersDev: true,
      observability: {
        enabled: true,
        logs: { enabled: true },
        traces: { enabled: true },
      },
      assets: {
        htmlHandling: 'auto-trailing-slash',
        notFoundHandling: 'none',
        runWorkerFirst: true,
      },
      env: {
        ASSETS: { type: 'assets' },
      },
      manifest: {
        type: 'complete',
        mainModule: 'index.js',
        modules: {
          'index.js': { type: 'esm' },
        },
      },
    },
    null,
    2
  )
);

fs.copyFileSync(workerSrc, path.join(bundleDir, 'index.js'));
fs.cpSync(publicDir, assetsDir, { recursive: true });

console.log('Built Cloudflare output at', outV0);
