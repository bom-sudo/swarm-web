export default {
  worker: {
    name: "swarm",
    compatibilityDate: "2026-11-30",
    entrypoint: "./worker/index.js",
    workersDev: true,
    observability: {
      enabled: true,
      logs: { enabled: true },
      traces: { enabled: true },
    },
    assets: {
      htmlHandling: "auto-trailing-slash",
      notFoundHandling: "none",
      runWorkerFirst: true,
    },
    env: {
      ASSETS: { type: "assets" },
    },
  },
};
