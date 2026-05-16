# Architecture

The analytics layer is built around a single report spine. Every surface uses the same basic path:

1. Identify the tenant and user.
2. Check permission for the requested report.
3. Normalize filters and limits.
4. Look up the report in the registry.
5. Build a query plan.
6. Run the scoped query.
7. Shape the result for the requested output.
8. Write audit context.

![Architecture](../assets/analytics-architecture.svg)

## Why this structure works

It prevents each page from becoming its own reporting system. The dashboard, report page, export route, and assisted report router all use shared definitions and shared guardrails.

## Main components

### Report registry

The registry stores the public identity of each report: id, title, module, tags, and supported output formats.

### Query planner

The planner translates a report id into a controlled query plan. It does not accept arbitrary field names from users.

### Response shaper

The shaper turns raw rows into cards, charts, tables, totals, and export rows.

### Export planner

The export planner decides whether a request should be immediate, queued, or blocked.

### Audit trail

Every meaningful run should leave a supportable record: actor, report id, filters, format, row count, duration, status, and request id.
