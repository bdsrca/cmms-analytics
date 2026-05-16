# Code Examples

These snippets are public-safe examples of the reporting behavior described in the README. They
are intentionally shortened and sanitized.

## Snippet 1: Report Registry Lookup

### What this does

Looks up a report definition by key before any query runs.

### Code

```ts
type ReportDefinition = {
  key: string;
  module: "workOrders" | "inventory" | "equipment" | "admin";
  label: string;
  formats: Array<"dashboard" | "table" | "excel" | "pdf">;
};

export function getReportDefinition(
  key: string,
  registry: ReportDefinition[]
) {
  const report = registry.find((item) => item.key === key);

  if (!report) {
    throw new Error("REPORT_NOT_FOUND");
  }

  return report;
}
```

### Notes

The registry keeps report labels, modules, and supported formats in one place. If lookup fails,
the request stops before a query can run.

## Snippet 2: Filter Normalization

### What this does

Converts user-provided filters into a predictable shape for query services.

### Code

```ts
export function normalizeReportFilters(input: {
  dateFrom?: string;
  dateTo?: string;
  status?: string[];
  buildingId?: string;
}) {
  return {
    dateFrom: input.dateFrom ?? startOfCurrentMonth(),
    dateTo: input.dateTo ?? today(),
    status: input.status?.filter(Boolean) ?? [],
    buildingId: input.buildingId || null,
  };
}
```

### Notes

Normalization keeps UI defaults and API defaults aligned. If this step is skipped, widgets and
exports can run with different assumptions.

## Snippet 3: Dashboard Widget Response

### What this does

Shapes raw aggregate values into a payload that a dashboard card can render directly.

### Code

```ts
export function buildBacklogWidget(input: {
  openCount: number;
  overdueCount: number;
  agingBuckets: Array<{ label: string; count: number }>;
}) {
  return {
    title: "Work Order Backlog",
    metrics: [
      { label: "Open", value: input.openCount },
      { label: "Overdue", value: input.overdueCount },
    ],
    chart: {
      type: "bar",
      series: input.agingBuckets,
    },
  };
}
```

### Notes

The UI receives labels, values, and chart data without duplicating report aggregation logic.

## Snippet 4: Export Planning

### What this does

Chooses whether a report can be returned immediately or should be represented as an export job.

### Code

```ts
export function planReportExport(input: {
  format: "excel" | "pdf";
  estimatedRows: number;
}) {
  if (input.estimatedRows > 5000) {
    return {
      mode: "queued",
      reason: "large_report",
    };
  }

  return {
    mode: "immediate",
    format: input.format,
  };
}
```

### Notes

Small reports can return immediately. Larger reports have a clear path for background execution
without changing the report request shape.

## Snippet 5: Report Search

### What this does

Searches report metadata without scanning operational records.

### Code

```ts
export function searchReports(input: {
  query: string;
  reports: ReportDefinition[];
}) {
  const q = input.query.trim().toLowerCase();
  if (!q) return input.reports;

  return input.reports.filter((report) =>
    [report.key, report.label, report.module]
      .join(" ")
      .toLowerCase()
      .includes(q)
  );
}
```

### Notes

Search stays fast and predictable because it uses report metadata. Operational data is loaded
only after the user selects a report.
