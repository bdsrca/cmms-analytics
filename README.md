# Tenant-Aware CMMS Analytics, Reports, and Export API

This repository documents a public-safe CMMS analytics and reporting layer for maintenance
operations.

The feature covers dashboard widgets, a report library, quick report execution, export routes,
API-shaped report responses, dashboard selections, and report-oriented operational summaries.
It is written as a technical document, not as a product pitch.

No private product branding, customer data, production URLs, credentials, tenant IDs, private
emails, or real operational records are included.

![CMMS analytics and reporting architecture](assets/analytics-architecture.svg)

## Overview

The analytics layer gives maintenance teams a structured way to review operational data without
opening every underlying work order, asset, inventory item, or preventive maintenance record.

The main surfaces are:

- Dashboard widgets for high-level maintenance health
- Report library grouped by module
- Quick runner for common reports and export formats
- Search and filters for report discovery
- API routes that return dashboard-ready datasets
- Export paths for PDF or spreadsheet-style outputs
- Dashboard selections that control which widgets appear for a tenant or user

The system belongs to a multi-tenant CMMS. Maintenance admins, planners, supervisors, and
operations leads use it to review backlog, work-order flow, inventory risk, equipment status,
PM scheduling, and report history.

## Background

CMMS reporting often spans several modules at once. A supervisor may need open work orders by
building, overdue PMs, inventory below minimum, equipment downtime, and recent export history in
one view.

The reporting layer has to keep those views consistent:

- Reports need tenant and role context.
- Dashboard widgets need predictable response shapes.
- Exports need a stable request path.
- Report discovery needs searchable metadata.
- Large datasets should be summarized before they are shown in the UI.
- Public documentation should avoid raw operational records and private identifiers.

## How It Works

The user can reach reporting from the CMMS reports page or from a dashboard widget.

For a quick report, the user selects a report such as `Open Work Orders by Building`, chooses an
output format, and runs the report. The UI sends a tenant-scoped request to the report API. The
API validates the report key, applies module filters, loads the data, shapes the response, and
returns rows, totals, chart data, or an export job reference.

For dashboard widgets, the system reads the current dashboard selection, loads the required
widget definitions, queries the data sources, and returns card-ready metrics such as counts,
rates, aging buckets, trend points, and exception lists.

For report search, the report library uses metadata such as report name, module, tags, and
supported formats. The search result opens the matching report or routes the request into the
quick runner.

## System Architecture

```mermaid
flowchart TD
    A[Reports UI] --> B[Report Search and Quick Runner]
    A --> C[Dashboard Widgets]
    B --> D[Report API]
    C --> D
    D --> E[Report Registry]
    D --> F[Query Services]
    F --> G[(Work Orders)]
    F --> H[(Inventory)]
    F --> I[(Equipment)]
    F --> J[(PM Records)]
    F --> K[(Audit and Export History)]
    D --> L[Response Shaper]
    L --> M[Charts, Tables, KPIs, Export Jobs]
```

The main components are:

- **Reports UI:** Report library, quick runner, search, shortcuts, dashboard selections, and
  export controls.
- **Report API:** Validates the report key, tenant context, filters, format, and requested
  module.
- **Report registry:** Stores report metadata such as module, label, supported formats, and
  default parameters.
- **Query services:** Load data from work orders, inventory, equipment, PM, and audit history.
- **Response shaper:** Converts raw records into KPI cards, chart series, grouped tables, and
  export-ready rows.
- **Export path:** Returns a file response or an export job reference depending on report size
  and format.

## Data Flow

```mermaid
flowchart LR
    A[User Selects Report] --> B[Report Key and Filters]
    B --> C[Tenant and Role Context]
    C --> D[Report Registry Lookup]
    D --> E[Query Service]
    E --> F[Module Data]
    F --> G[Aggregation and Formatting]
    G --> H{Output Format}
    H -->|Dashboard| I[Cards, Charts, Tables]
    H -->|Excel or CSV| J[Export Rows]
    H -->|PDF| K[Printable Report]
    I --> L[Reports UI]
    J --> M[Export History]
    K --> M
```

## Feature Breakdown

- **Report library:** Groups reports by module so users can browse work-order, inventory,
  equipment, and admin reports without remembering internal report IDs.
- **Quick runner:** Lets users choose a common report and output format without opening a
  separate configuration screen.
- **Report search:** Filters report definitions by name, module, ID, or tags.
- **Dashboard widgets:** Show operational metrics such as backlog, overdue work, inventory
  risk, downtime, completion rate, and aging buckets.
- **Dashboard selections:** Store which widgets or dashboards should appear for a workspace.
- **Export history:** Keeps recent exports visible outside the primary task area.
- **API-shaped responses:** Return stable objects for cards, charts, tables, totals, and export
  jobs.
- **Tenant-aware filtering:** Applies tenant context before report data is loaded.

## Code Walkthrough

The selected snippets are in
[code-samples/selected-snippets.md](code-samples/selected-snippets.md). They use sanitized
TypeScript examples for report registry lookup, filter normalization, widget response shaping,
export planning, and report search.

## Screenshots / Visuals

### Reports Library

![Reports library and quick runner](assets/reports-library.svg)

The report library view shows search, shortcuts, quick runner controls, module groups, and
recent exports in one reporting workspace.

### Dashboard Widgets

![Analytics dashboard widgets](assets/dashboard-widgets.svg)

The dashboard view shows how KPI cards, exception lists, charts, and tables can share the same
tenant-scoped report response model.

### Dashboard Selection

![Dashboard selection modal](assets/dashboard-selection.svg)

Dashboard selection lets admins or users choose which analytics widgets appear without changing
the report API.

See [screenshots/README.md](screenshots/README.md) for guidance on adding sanitized product
screenshots later.

## Design Decisions

### Report Registry

Reports are described in a registry instead of being hard-coded into each UI card.

The alternative is to bind every report button directly to a route. A registry keeps labels,
modules, supported formats, and default parameters in one place.

### Response Shapes for UI Components

The API returns shaped data for cards, charts, tables, and exports.

The alternative is to return raw records and let every component aggregate data differently.
Centralized shaping keeps widgets consistent and makes exports easier to compare with the UI.

### Tenant Context Before Querying

Tenant and role context are applied before report data is loaded.

The alternative is to filter after aggregation, which risks mixed counts, leaked rows, or
incorrect totals.

### Export Planning

The export path can return rows directly or create an export job reference.

The alternative is to make every export synchronous. A planned export path gives larger reports
a safer place to add background execution later.

## Known Limitations and Next Steps

- Add saved filter presets for frequently used reports.
- Add long-running export jobs for very large reports.
- Add per-report access rules for sensitive admin or audit reports.
- Add query performance budgets for heavy dashboard widgets.
- Add clearer empty states for reports with no matching records.
- Add automated checks that compare dashboard totals with exported totals.

## Repository Structure

```text
.
|- README.md
|- docs/
|  |- architecture.md
|  |- implementation.md
|  |- design-decisions.md
|  |- data-flow.md
|  `- future-improvements.md
|- diagrams/
|  |- architecture.mmd
|  |- data-flow.mmd
|  `- sequence-flow.mmd
|- assets/
|  |- analytics-architecture.svg
|  |- reports-library.svg
|  |- dashboard-widgets.svg
|  |- dashboard-selection.svg
|  `- README.md
|- screenshots/
|  `- README.md
|- code-samples/
|  |- README.md
|  `- selected-snippets.md
|- CHANGELOG.md
|- LICENSE
`- .gitignore
```

## Security and Privacy Notes

This repository is public-safe by design.

- Private product branding is not used.
- No customer names, tenant IDs, production URLs, credentials, private emails, or real work
  records are included.
- Report examples use generic labels such as `tenant_demo`, `report_key`, and `sample_filter`.
- Screenshots should be reviewed before publication and should not show real names, emails,
  work-order numbers, asset identifiers, or production data.
- Code samples are representative and sanitized.

## License

MIT. See [LICENSE](LICENSE).
