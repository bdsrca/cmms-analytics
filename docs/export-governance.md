# Export Governance

Exports need more control than on-screen previews.

![Export governance](../assets/export-governance.svg)

## Why exports are special

Exports can leave the application. They can be emailed, downloaded, forwarded, or stored outside the CMMS. That makes audit and scope important.

## Controls

A production export path should include:

- tenant and role checks
- report id validation
- format allowlist
- row caps
- entitlement checks for advanced export types
- safe filename generation
- recent export history
- audit log

## Immediate vs queued

Small exports can return immediately. Large exports should return a job reference so the system can process them safely.

The sample code demonstrates this with `src/exportPlanner.js`.
