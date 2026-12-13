# Docs screenshots

Playwright scripts that take the screenshots used in the docs from the hosted modeler
(https://low-code-modeler.lavinia-stiliadou.workers.dev). The images are written to
`site/static/docs/[version]/assets/img/<section>/`.

Requires Node.js and an installed Microsoft Edge (no browser download needed). Browser and
target are configured in `lib.cjs` and can be overridden with environment variables:

| Variable          | Default                    | Purpose                                              |
| ----------------- | -------------------------- | ---------------------------------------------------- |
| `MODELER_URL`     | hosted modeler (see above) | Modeler to screenshot, e.g. `http://localhost:4242`  |
| `BROWSER_CHANNEL` | `msedge`                   | Use another installed browser, e.g. `chrome`         |
| `BROWSER_PATH`    | –                          | Explicit path to a Chromium-based browser executable |

```bash
cd scripts/screenshots
npm install
node tut-first.cjs      # e.g. re-take the "Your First Quantum Model" screenshots
```

| Prefix      | Pages                                                         |
| ----------- | ------------------------------------------------------------- |
| `tut-`      | Tutorials (`tut-common.cjs` holds shared helpers)             |
| `tx-`       | Transformation & Execution, OpenQASM import/export (`tx-common.cjs`, test files in `fixtures/`) |
| `feat-`     | AI features, collaboration, test flows, keyboard shortcuts    |
| `audit-`    | Palette, canvas, Math Mode                                    |
| `cs-`       | Control structures, Configuration dialog, Test Flows button (`cs-common.cjs`). Needs a modeler with the new control structure layout, started with `VITE_ENABLE_NODE_TESTING=true` (e.g. `MODELER_URL=http://localhost:4242`) |
| `verify*`   | Checks of the built docs site (expects `npx astro preview --root site --port 9012`) |

Files named `*-probe*`, `*-dbg*` and `explore*` are exploration scripts that were used to find selectors; they don't write docs images.
