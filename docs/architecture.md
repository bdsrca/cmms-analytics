# Architecture

The analytics layer sits between CMMS operational data and the reporting UI.

## UI Layer

The UI contains report search, a quick runner, module groups, recent exports, dashboard widgets,
and dashboard selection controls.

Users do not need to know the underlying table or route names. They select a report, filter it,
and choose a format.

## API Layer

The API receives report keys, filters, format options, and tenant context. It validates that the
requested report exists and that the requested output format is supported.

The API does not return raw database rows directly to every widget. It delegates loading and
formatting to report services.

## Report Registry

The registry describes available reports:

- report key
- module
- display name
- supported formats
- default filters
- response shape

This keeps report discovery and quick runner behavior consistent.

## Query Services

Query services load work-order, inventory, equipment, PM, and audit data. Tenant context is
applied before data is queried.

## Response Shaper

The response shaper turns records into UI-ready structures: KPI cards, chart series, grouped
tables, totals, and export rows.

## Export Path

Export requests can return a file response or an export job reference. The documentation keeps
that boundary visible so larger exports can move to background processing later.
