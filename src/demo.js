const { routeReportPrompt } = require('./reportRouter');
const { dashboardPayload, backlogSummary } = require('./analyticsEngine');
const { assessBacklogHealth } = require('./alertThresholds');
const { planExport, safeFilename } = require('./exportPlanner');

function runDemo() {
  const routed = routeReportPrompt('Overdue work orders as PDF');
  const dashboard = dashboardPayload();
  const health = assessBacklogHealth(backlogSummary());
  const exportPlan = planExport({ format: routed.format, estimatedRows: 120, entitlement: 'pro' });

  const packageOut = {
    routedReport: routed.reportId,
    outputFormat: routed.format,
    explanation: routed.explanation,
    exportPlan,
    fileName: safeFilename(routed.plan?.title || 'report', routed.format),
    dashboardCards: dashboard.cards,
    backlogBadges: health,
  };

  console.log(JSON.stringify(packageOut, null, 2));
}

if (require.main === module) runDemo();
module.exports = { runDemo };
