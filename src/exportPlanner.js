function planExport({ format = 'xlsx', estimatedRows = 0, guards = {}, entitlement = 'standard' } = {}) {
  const exportMaxRows = Number(guards.exportMaxRows || 5000);
  const normalizedFormat = normalizeFormat(format);

  if (!['xlsx', 'pdf', 'csv'].includes(normalizedFormat)) {
    return { mode: 'blocked', code: 'FORMAT_NOT_ALLOWED' };
  }

  if (normalizedFormat === 'pdf' && entitlement === 'basic') {
    return { mode: 'blocked', code: 'PDF_REQUIRES_EXPORT_ENTITLEMENT' };
  }

  if (estimatedRows > exportMaxRows) {
    return { mode: 'queued', code: 'LARGE_EXPORT', maxRows: exportMaxRows, estimatedRows };
  }

  return { mode: 'immediate', format: normalizedFormat, estimatedRows };
}

function normalizeFormat(format) {
  const f = String(format || '').toLowerCase();
  if (f === 'excel') return 'xlsx';
  return f || 'xlsx';
}

function safeFilename(reportTitle, format, date = '2026-05-15') {
  const cleaned = String(reportTitle || 'report')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'report';
  return `${cleaned}-${date}.${normalizeFormat(format)}`;
}

module.exports = { planExport, safeFilename, normalizeFormat };
