# Design Decisions

## Registry-Based Reports

Reports are described through a registry.

The alternative is direct route wiring for each report button. The registry approach keeps
labels, modules, supported formats, and defaults together.

## Shaped Responses

The API returns shaped responses for cards, charts, tables, and exports.

The alternative is to return raw rows and let every widget aggregate independently. Shaped
responses keep dashboard totals and exported totals easier to compare.

## Tenant Context Before Data Loading

Tenant context is applied before report queries run.

The alternative is filtering after aggregation. That can produce mixed counts or incorrect
totals.

## Export Planning

The export path is separated from the query path.

The alternative is a synchronous export for every request. Separating export planning leaves room
for queued exports when reports become large.
