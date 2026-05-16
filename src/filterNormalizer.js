function isIsoDate(value) {
  return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value);
}

function normalizeReportFilters(input = {}, now = new Date('2026-05-15T12:00:00Z')) {
  const monthStart = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1));
  const today = now.toISOString().slice(0, 10);
  const defaultFrom = monthStart.toISOString().slice(0, 10);

  const dateFrom = isIsoDate(input.dateFrom) ? input.dateFrom : defaultFrom;
  const dateTo = isIsoDate(input.dateTo) ? input.dateTo : today;
  const q = String(input.q || '').trim();
  const status = Array.isArray(input.status)
    ? input.status.map((s) => String(s).trim()).filter(Boolean)
    : [];

  return {
    dateFrom,
    dateTo,
    q: q || null,
    status,
    building: input.building ? String(input.building).trim() : null,
    limit: Math.max(1, Math.min(Number(input.limit) || 100, 5000)),
  };
}

module.exports = { normalizeReportFilters };
