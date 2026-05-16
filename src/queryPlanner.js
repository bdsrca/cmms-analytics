const { getReportDefinition } = require('./reportCatalog');
const { normalizeReportFilters } = require('./filterNormalizer');

function buildQueryPlan(reportId, filters = {}) {
  const report = getReportDefinition(reportId);
  const safeFilters = normalizeReportFilters(filters);

  const base = {
    reportId: report.id,
    title: report.title,
    module: report.module,
    filters: safeFilters,
    limit: safeFilters.limit,
    sort: [{ field: 'createdAt', direction: 'desc' }],
  };

  if (report.id === 'workOrders.overdue') {
    return { ...base, entity: 'workOrder', where: [{ field: 'status', op: 'not', value: 'closed' }, { field: 'dueDate', op: 'lt', value: 'today' }], sort: [{ field: 'dueDate', direction: 'asc' }] };
  }
  if (report.id === 'workOrders.openByBuilding') {
    return { ...base, entity: 'workOrder', where: [{ field: 'status', op: 'not', value: 'closed' }], groupBy: ['building'], sort: [{ field: 'dueDate', direction: 'asc' }] };
  }
  if (report.id.startsWith('inventory.')) {
    return { ...base, entity: 'inventoryPart', where: inventoryWhere(report.id), sort: [{ field: 'sku', direction: 'asc' }] };
  }
  if (report.id.startsWith('equipment.')) {
    return { ...base, entity: 'equipment', where: [], sort: [{ field: 'criticality', direction: 'desc' }] };
  }

  return { ...base, entity: report.module, where: [] };
}

function inventoryWhere(reportId) {
  if (reportId === 'inventory.zeroStock') return [{ field: 'qty', op: 'eq', value: 0 }];
  if (reportId === 'inventory.reorder' || reportId === 'inventory.belowMin') return [{ field: 'qty', op: 'lteField', value: 'minQty' }];
  return [];
}

function validateQueryPlan(plan) {
  const allowedEntities = new Set(['workOrder', 'inventoryPart', 'equipment', 'pm', 'admin', 'workOrders', 'inventory']);
  if (!allowedEntities.has(plan.entity)) {
    return { ok: false, error: 'ENTITY_NOT_ALLOWED' };
  }
  if (!Number.isFinite(plan.limit) || plan.limit < 1 || plan.limit > 50000) {
    return { ok: false, error: 'LIMIT_OUT_OF_RANGE' };
  }
  return { ok: true };
}

module.exports = { buildQueryPlan, validateQueryPlan };
