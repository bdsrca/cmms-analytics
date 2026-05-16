# Source Code Map

The code samples are small by design. They show the reporting behavior without exposing private implementation details.

| File | Purpose |
| --- | --- |
| `src/reportCatalog.js` | Looks up, searches, and groups report definitions. |
| `src/filterNormalizer.js` | Normalizes dates, text search, status filters, and row limits. |
| `src/queryPlanner.js` | Builds safe query plans for known report ids. |
| `src/reportRouter.js` | Maps natural-language prompts to known reports and formats. |
| `src/analyticsEngine.js` | Produces sample backlog, inventory, equipment, and dashboard metrics. |
| `src/exportPlanner.js` | Chooses immediate, queued, or blocked export outcomes. |
| `src/alertThresholds.js` | Creates operational badges from report numbers. |
| `src/runtimeGuards.js` | Normalizes guard settings and presets. |
| `src/demo.js` | Prints a sample report package. |
| `tests/run-tests.js` | Verifies the main behaviors. |

Run:

```bash
npm test
npm run demo
```
