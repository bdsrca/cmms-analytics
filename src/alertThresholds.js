const defaultThresholds = {
  overdueWarnPct: 25,
  overdueCriticalPct: 40,
  urgentWarnPct: 20,
  repeatWarnCount: 5,
  mttrWarnHours: 48,
  mttrCriticalHours: 72,
  fix24WarnBelowPct: 60,
};

function assessBacklogHealth(summary, thresholds = defaultThresholds) {
  const open = Math.max(1, summary.open || 0);
  const overduePct = Math.round(((summary.overdue || 0) / open) * 100);
  const urgentPct = Math.round(((summary.urgent || 0) / open) * 100);

  const badges = [];
  if (overduePct >= thresholds.overdueCriticalPct) badges.push({ level: 'critical', label: 'Overdue backlog critical', value: overduePct });
  else if (overduePct >= thresholds.overdueWarnPct) badges.push({ level: 'warning', label: 'Overdue backlog warning', value: overduePct });

  if (urgentPct >= thresholds.urgentWarnPct) badges.push({ level: 'warning', label: 'Urgent backlog elevated', value: urgentPct });

  if (badges.length === 0) badges.push({ level: 'ok', label: 'Backlog within threshold', value: overduePct });
  return badges;
}

module.exports = { defaultThresholds, assessBacklogHealth };
