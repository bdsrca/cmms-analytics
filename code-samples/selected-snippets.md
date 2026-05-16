# Selected Snippets

These snippets are the same public-safe examples used by the runnable code in `src/`.

## Report lookup

```js
const { getReportDefinition } = require('./src/reportCatalog');
const report = getReportDefinition('workOrders.overdue');
```

## Prompt routing

```js
const { routeReportPrompt } = require('./src/reportRouter');
const routed = routeReportPrompt('overdue work orders as PDF');
```

## Export planning

```js
const { planExport } = require('./src/exportPlanner');
const plan = planExport({ format: 'xlsx', estimatedRows: 6000 });
```

## Dashboard payload

```js
const { dashboardPayload } = require('./src/analyticsEngine');
const payload = dashboardPayload();
```
