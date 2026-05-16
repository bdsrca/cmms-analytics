# Dashboard Widgets

Dashboard widgets are small report consumers. They need stable payloads, not raw database rows.

![Dashboard widget response model](../assets/dashboard-widget-response-model.svg)

## Good widget payloads

A good widget payload contains:

- a short title
- primary metrics
- trend or distribution data
- exception rows
- threshold badges
- context links

## Examples

### Work order backlog

Shows open, overdue, urgent, aging buckets, and top buildings.

### Inventory risk

Shows parts below minimum, zero-stock parts, and estimated reorder exposure.

### Equipment health

Shows critical assets, open work by asset, repeat work, and degraded status.

## Design rule

The widget should not invent its own math. If the dashboard and export disagree, users lose trust quickly.
