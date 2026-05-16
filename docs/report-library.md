# Report Library

The report library is the entry point for operations users. It should answer one question quickly: "Where is the report I need?"

![Report workspace](../assets/report-workspace-anatomy.svg)

## Report grouping

Reports are grouped by module:

- Work Orders
- Inventory
- Equipment
- PM
- Admin

This matches how maintenance teams think. A supervisor looking for backlog reports should not have to scan inventory or audit reports.

## Search

Search should use report metadata, not operational rows. The searchable fields are:

- report id
- title
- module
- tags
- common terms

Operational data should only be queried after the user selects a report.

## Quick runner

The quick runner is for common work:

- Open a report immediately.
- Export to Excel.
- Export to PDF.

It should not require a modal for simple reports.

## Recent exports

Recent exports belong near the reporting workspace, but outside the primary task area. Users should be able to find the file, but the history should not crowd the report picker.
