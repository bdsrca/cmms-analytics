const assert = require('assert');
const { getReportDefinition, listReports, groupReportsByModule } = require('../src/reportCatalog');
const { normalizeReportFilters } = require('../src/filterNormalizer');
const { buildQueryPlan, validateQueryPlan } = require('../src/queryPlanner');
const { routeReportPrompt } = require('../src/reportRouter');
const { planExport, safeFilename } = require('../src/exportPlanner');
const { backlogSummary, inventoryRisk, openWorkOrdersByBuilding } = require('../src/analyticsEngine');
const { assessBacklogHealth } = require('../src/alertThresholds');

assert.equal(getReportDefinition('workOrders.overdue').title, 'Overdue Work Orders');
assert.throws(() => getReportDefinition('missing.report'), /Unknown report id/);
assert.ok(listReports({ query: 'overdue' }).some((r) => r.id === 'workOrders.overdue'));
assert.ok(groupReportsByModule().workOrders.length >= 1);

const filters = normalizeReportFilters({ dateFrom: 'bad', limit: 999999, q: ' pump ' });
assert.equal(filters.dateFrom, '2026-05-01');
assert.equal(filters.limit, 5000);
assert.equal(filters.q, 'pump');

const plan = buildQueryPlan('workOrders.openByBuilding', { limit: 50 });
assert.equal(plan.entity, 'workOrder');
assert.equal(validateQueryPlan(plan).ok, true);

const routed = routeReportPrompt('show overdue work orders as pdf');
assert.equal(routed.ok, true);
assert.equal(routed.reportId, 'workOrders.overdue');
assert.equal(routed.format, 'pdf');

assert.equal(planExport({ format: 'pdf', estimatedRows: 100, entitlement: 'basic' }).mode, 'blocked');
assert.equal(planExport({ format: 'xlsx', estimatedRows: 6000, guards: { exportMaxRows: 5000 } }).mode, 'queued');
assert.equal(safeFilename('Open Work Orders by Building', 'excel'), 'open-work-orders-by-building-2026-05-15.xlsx');

const summary = backlogSummary();
assert.equal(summary.open, 4);
assert.ok(summary.overdue >= 2);
assert.ok(inventoryRisk().some((part) => part.sku === 'BELT-CV-02'));
assert.ok(openWorkOrdersByBuilding().some((row) => row.building === 'North Plant'));
assert.ok(assessBacklogHealth(summary).length >= 1);

console.log('All tests passed.');
