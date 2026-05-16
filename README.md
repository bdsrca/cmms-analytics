# Tenant-Aware CMMS Analytics, Reports, and Export API

This repository is a public-safe technical showcase for a modern CMMS/EAM analytics layer. It documents how a maintenance platform can turn work orders, inventory, equipment, PM schedules, and audit logs into reports that operators can actually use.

The focus is practical: report discovery, quick execution, dashboard widgets, export governance, alert thresholds, runtime guards, and a small plain-language report router. No private product branding, customer data, production URLs, credentials, tenant IDs, personal emails, or real operational records are included.

![CMMS analytics architecture](assets/analytics-architecture.svg)

## What this project shows

A CMMS usually stores plenty of data. The hard part is getting the right summary to the right person without forcing them to dig through every work order.

This project explains and demonstrates a reporting layer with these surfaces:

| Surface | What it does |
| --- | --- |
| Report library | Groups reports by module: work orders, inventory, equipment, PM, and admin. |
| Quick runner | Runs common reports from one compact control. |
| Plain-language router | Turns prompts such as "overdue work orders as PDF" into a known report and format. |
| Dashboard widgets | Shows KPI cards, charts, exception lists, and operational links. |
| Exports | Plans PDF, Excel, or CSV output with row caps and audit context. |
| Runtime guards | Keeps previews, exports, and assisted queries bounded. |
| Alert thresholds | Turns report numbers into clear warning and critical states. |
| Adaptive load | Reduces dashboard pressure under heavy usage without changing business rules. |

## Screenshots and visuals

The screenshots below are sanitized mockups based on the reporting workflow. They do not show private tenants, users, emails, work orders, or production data.

### Reports workspace

![Reports workspace](screenshots/reports-workspace.png)

The reports page combines search, a quick runner, plain-language report routing, module groups, and recent export history. The page is meant for supervisors who want a report quickly, not for users who want to configure a BI tool.

### Analytics settings

![Analytics settings](screenshots/analytics-settings.png)

Settings are not just toggles. They control alert thresholds, preview sizes, export row caps, query timeout, and adaptive dashboard behavior.

### Page helper

![Report helper panel](screenshots/report-helper-panel.png)

The helper explains the current page and can route simple report requests, but it does not bypass role checks or report guardrails.

## Core diagrams

| Diagram | Purpose |
| --- | --- |
| [Architecture](assets/analytics-architecture.svg) | Shows the reporting spine from UI to data domains and outputs. |
| [Report workspace anatomy](assets/report-workspace-anatomy.svg) | Breaks down the reporting page surface. |
| [Report runner flow](assets/report-runner-flow.svg) | Explains preview, run, and export execution. |
| [Plain-language report routing](assets/plain-language-report-routing.svg) | Shows how assisted routing stays inside governed report plans. |
| [Export governance](assets/export-governance.svg) | Shows access, runtime, output, and audit controls for exports. |
| [Runtime guard settings](assets/runtime-guards-settings.svg) | Maps settings to thresholds, row caps, and adaptive load. |
| [Dashboard widget response model](assets/dashboard-widget-response-model.svg) | Shows how shaped payloads feed cards, charts, and tables. |
| [Report alert thresholds](assets/report-alert-thresholds.svg) | Shows warning and critical thresholds for operational reports. |
| [Adaptive dashboard load](assets/adaptive-dashboard-load.svg) | Shows graceful degradation during heavy dashboard traffic. |
| [Use-case matrix](assets/use-case-matrix.svg) | Helps decide what to build first and what needs tighter control. |
| [Data model map](assets/data-model-map.svg) | Connects work orders, inventory, equipment, PM, and audit logs. |
| [Analytics lifecycle](assets/analytics-lifecycle.svg) | Shows how metrics, investigation, exports, sharing, and tuning connect. |

## Design principles

### 1. Use a report registry, not scattered buttons

Each report has a stable id, module, label, formats, and tags. The UI can search and group reports without knowing how each query is implemented.

### 2. Apply tenant and role context before aggregation

The safe path is: check tenant access, check report permission, apply scope, then run the query. Filtering after aggregation can create wrong totals or accidental leakage.

### 3. Return shaped responses

Dashboard widgets should receive card-ready and chart-ready payloads. The UI should not re-compute business metrics differently on every page.

### 4. Treat exports as controlled operations

Exports can move data out of the app. They need format rules, row limits, entitlement checks, safe filenames, recent history, and audit records.

### 5. Keep assisted reporting inside the same path

A natural-language report request should only select a known report, output format, and safe query plan. It should not become a free-form database query.

## Try the code samples

The code in `src/` is small, public-safe, and runnable. It demonstrates the core behavior without depending on a private app or database.

```bash
npm test
npm run demo
```

The demo prints a report package for a request such as `Overdue work orders as PDF`, including the matched report, output format, export plan, dashboard cards, and threshold badges.

## Repository structure

```text
.
|- README.md
|- PAPER.md
|- docs/
|  |- architecture.md
|  |- report-library.md
|  |- dashboard-widgets.md
|  |- ai-assisted-reporting.md
|  |- export-governance.md
|  |- runtime-guards.md
|  |- portfolio-notes.md
|  `- source-code-map.md
|- assets/
|  `- *.svg
|- screenshots/
|  `- *.png
|- data/
|  |- report-catalog.json
|  `- sample-maintenance-data.json
|- src/
|  |- reportCatalog.js
|  |- filterNormalizer.js
|  |- queryPlanner.js
|  |- reportRouter.js
|  |- analyticsEngine.js
|  |- exportPlanner.js
|  |- alertThresholds.js
|  |- runtimeGuards.js
|  `- demo.js
|- tests/
|  `- run-tests.js
|- package.json
|- CHANGELOG.md
|- LICENSE
`- .gitignore
```

## Portfolio summary

> Built a tenant-aware CMMS analytics and reporting layer with report discovery, quick execution, dashboard widgets, export planning, runtime guardrails, threshold-based operational alerts, and plain-language report routing. The design keeps reports scoped by tenant and permission, returns stable card/chart/table payloads, and treats exports as audited operations instead of simple file downloads.

## Public-safety note

This repository is safe to publish. It uses generic labels, synthetic sample data, sanitized screenshots, and representative code. It does not contain private branding, customer data, real work orders, production URLs, private emails, cookies, environment variables, credentials, API keys, or database dumps.
