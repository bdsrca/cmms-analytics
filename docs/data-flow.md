# Data Flow

## Report Request

1. A user selects a report from the library or quick runner.
2. The UI sends the report key, filters, format, and tenant context to the API.
3. The API checks the report registry.
4. Filters are normalized.
5. The query service loads module data.
6. The response shaper creates cards, chart series, tables, totals, or export rows.
7. The UI renders the output or stores the export reference in recent exports.

## Dashboard Widget Request

1. The dashboard reads the selected widget set.
2. Each widget maps to a report definition or analytics query.
3. The API loads the required data with tenant context.
4. The response shaper returns a widget-ready payload.
5. The UI renders the widget without recalculating the business logic.

## Mermaid Source

See [../diagrams/data-flow.mmd](../diagrams/data-flow.mmd).
