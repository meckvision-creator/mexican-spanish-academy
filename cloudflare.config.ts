import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./src/worker.mjs" with { type: "cf-worker" };

export default defineConfig({
  worker: {
    name: "mexican-spanish-academy",
    entrypoint,
    compatibilityDate: "2026-12-29",
    observability: {
      enabled: true,
      logs: { enabled: true },
      traces: { enabled: true, headSamplingRate: 0.05 },
      issues: { enabled: true },
    },
    assets: {
      runWorkerFirst: ["/api/*"],
      notFoundHandling: "single-page-application",
    },
    env: {
      ASSETS: bindings.assets(),
    },
  },
});
