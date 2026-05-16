const { buildQueryPlan, validateQueryPlan } = require('./queryPlanner');

function detectFormat(prompt) {
  const p = String(prompt || '').toLowerCase();
  if (p.includes('pdf')) return 'pdf';
  if (p.includes('excel') || p.includes('spreadsheet') || p.includes('xlsx')) return 'xlsx';
  return 'preview';
}

function routeReportPrompt(prompt) {
  const p = String(prompt || '').toLowerCase();
  const format = detectFormat(p);
  let reportId = null;

  if (has(p, ['open by building', 'backlog by building', 'work orders by building'])) reportId = 'workOrders.openByBuilding';
  else if (has(p, ['overdue', 'past due'])) reportId = 'workOrders.overdue';
  else if (has(p, ['mttr', 'repair time'])) reportId = 'workOrders.mttrByBuilding';
  else if (has(p, ['repeat', 'chronic'])) reportId = 'workOrders.repeatOffenders';
  else if (has(p, ['cost driver', 'cost breakdown'])) reportId = 'workOrders.costDrivers';
  else if (has(p, ['below min', 'below minimum', 'needs reorder', 'low stock'])) reportId = 'inventory.belowMin';
  else if (has(p, ['zero stock', 'out of stock'])) reportId = 'inventory.zeroStock';
  else if (has(p, ['critical equipment', 'critical assets'])) reportId = 'equipment.critical';
  else if (has(p, ['open work orders'])) reportId = 'workOrders.open';

  if (!reportId) {
    return { ok: false, reportId: null, format, reason: 'NO_MATCH' };
  }

  const plan = buildQueryPlan(reportId, { limit: format === 'preview' ? 30 : 5000 });
  const validation = validateQueryPlan(plan);
  if (!validation.ok) {
    return { ok: false, reportId, format, reason: validation.error };
  }

  return {
    ok: true,
    reportId,
    format,
    plan,
    explanation: `Matched the request to ${plan.title} and selected ${format.toUpperCase()} output.`,
    matchedBy: 'heuristic',
  };
}

function has(text, keys) {
  return keys.some((key) => text.includes(key));
}

module.exports = { routeReportPrompt, detectFormat };
