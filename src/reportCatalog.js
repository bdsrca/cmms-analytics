const catalog = require('../data/report-catalog.json');

function getReportDefinition(reportId) {
  const report = catalog.find((item) => item.id === reportId);
  if (!report) {
    const err = new Error(`Unknown report id: ${reportId}`);
    err.code = 'REPORT_NOT_FOUND';
    throw err;
  }
  return report;
}

function listReports({ module, query } = {}) {
  const q = String(query || '').trim().toLowerCase();
  return catalog.filter((report) => {
    if (module && report.module !== module) return false;
    if (!q) return true;
    return [report.id, report.title, report.module, ...(report.tags || [])]
      .join(' ')
      .toLowerCase()
      .includes(q);
  });
}

function groupReportsByModule(reports = catalog) {
  return reports.reduce((acc, report) => {
    acc[report.module] = acc[report.module] || [];
    acc[report.module].push(report);
    return acc;
  }, {});
}

module.exports = { catalog, getReportDefinition, listReports, groupReportsByModule };
