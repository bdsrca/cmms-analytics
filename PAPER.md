# Case Study: Building a CMMS Analytics Layer Operators Can Use

## 1. The problem

Maintenance teams do not need another wall of tables. They need clear answers:

- Which buildings have the most open work?
- Which work orders are overdue?
- Which parts are below minimum stock?
- Which assets are creating repeat work?
- Which reports should be exported for the weekly review?

A CMMS already stores this data, but the data is spread across work orders, assets, inventory, preventive maintenance, user activity, and audit logs. The analytics layer has to join those areas without turning the product into a heavy BI system.

The design in this repository keeps the reporting layer close to maintenance operations. It is not a generic dashboard builder. It is a report workspace for a CMMS/EAM product.

## 2. Product surface

The reporting workspace is built around four jobs.

First, users need to find a report. The report library groups reports by module and supports search by name, report id, module, and tags.

Second, users need to run common reports fast. The quick runner lets a supervisor select a report such as `Open Work Orders by Building`, choose a format, and open or export it immediately.

Third, users may not know the exact report name. The plain-language router handles requests such as `overdue work orders as PDF` or `inventory below min in Excel`. It maps the request to a known report and a governed output format.

Fourth, admins need control. Runtime guards, alert thresholds, export limits, and adaptive dashboard load settings keep the reporting layer useful under real usage.

![Report workspace anatomy](assets/report-workspace-anatomy.svg)

## 3. Architecture

The architecture has one reporting spine. Manual reports, quick-run reports, dashboard widgets, exports, and assisted report routing all meet at the same core services.

The important pieces are:

- `Report registry`: the list of supported report definitions.
- `Filter normalizer`: date, status, building, search, and limit normalization.
- `Permission gate`: tenant and role checks before data access.
- `Query planner`: the controlled plan for each report.
- `Response shaper`: card, chart, table, and export-ready payloads.
- `Export planner`: immediate, queued, or blocked export decisions.
- `Audit writer`: status, row count, duration, actor, and request id.

![Report runner flow](assets/report-runner-flow.svg)

## 4. Report registry

A registry keeps the reporting surface understandable. Instead of wiring every button directly to a route, each report has a stable definition.

A report definition includes:

- id
- title
- module
- supported formats
- tags
- default filters or limits

The result is simple: search, grouping, quick runner defaults, and assisted routing can all use the same metadata.

See `data/report-catalog.json` and `src/reportCatalog.js`.

## 5. Dashboard widgets

Dashboard widgets should not aggregate raw records in the browser. The API should return a shaped payload:

- cards with labels and values
- chart series
- exception rows
- threshold badges
- drilldown links

This keeps dashboard totals consistent with preview tables and exports. It also makes it easier to test whether a dashboard and a report agree.

![Dashboard widget response model](assets/dashboard-widget-response-model.svg)

## 6. Plain-language routing

The assisted report router is intentionally conservative. It does not run arbitrary SQL or arbitrary database filters. It does three small jobs:

1. Detect the requested format.
2. Match the prompt to a known report.
3. Build and validate a safe query plan.

If the prompt does not match a known report, it returns a controlled `NO_MATCH` response. This is a better product experience than pretending the system understood the request.

![Plain-language report routing](assets/plain-language-report-routing.svg)

## 7. Exports

Exports are more sensitive than on-screen previews. They can move data out of the application, get attached to emails, or land in shared folders. That is why exports need a policy layer.

The export planner decides whether to:

- return the file immediately
- create a queued export job
- block the export because of format, entitlement, or size

The export path also needs safe filenames, audit records, recent export history, and clear errors.

![Export governance](assets/export-governance.svg)

## 8. Runtime guards

Runtime guards are small settings with a large effect. They keep the reporting layer predictable:

- preview default rows
- preview max rows
- assisted preview rows
- export max rows
- query timeout
- preset mode

This gives operators enough data to make decisions without letting a single report overload the tenant.

![Runtime guard settings](assets/runtime-guards-settings.svg)

## 9. Alert thresholds

Thresholds turn reports into action cues. For example, a backlog report can show a warning when overdue work passes 25 percent and a critical badge at 40 percent.

The badge should not hide the numbers. It should point the user to the right report and the right drilldown.

![Report alert thresholds](assets/report-alert-thresholds.svg)

## 10. Adaptive load

Dashboards are often opened by many users at the same time. A good dashboard should not fail just because several supervisors open the same widgets after a shift change.

Adaptive load is a simple approach:

- sample expensive widgets under high load
- dedupe repeated dashboard reads
- keep cached results for a short window
- keep business rules unchanged

![Adaptive dashboard load](assets/adaptive-dashboard-load.svg)

## 11. A realistic workflow

A supervisor opens the reports page before the weekly maintenance meeting.

They search for `overdue`, run `Overdue Work Orders`, and preview the first rows. They notice the worst building has several urgent items, so they run `Open Work Orders by Building` as a PDF. They also export `Inventory Below Minimum` as a spreadsheet for the storeroom lead.

The system records the report id, format, row count, duration, and request id. The export appears in recent history. If a report is too large, it is queued or blocked with a clear reason.

This is the kind of workflow the repository is designed to showcase.

## 12. Tradeoffs

The design is not trying to replace BI tools. A BI platform is better for deep exploration, multi-year financial analysis, or cross-system modeling.

This layer is for operational decisions inside a CMMS:

- fast enough for daily use
- scoped by tenant and role
- consistent across dashboard, preview, and export
- clear enough for supervisors and admins
- bounded enough for production use

## 13. What I would improve next

- Saved report presets per user and per tenant.
- More visual comparison between preview totals and exported totals.
- Long-running export queue with download notifications.
- Per-report permission rules for sensitive admin exports.
- Golden tests that compare report results across preview, run, and export paths.
- Better report usage analytics to find unused or confusing reports.
