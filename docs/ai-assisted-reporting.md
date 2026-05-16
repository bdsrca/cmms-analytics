# Plain-Language Report Routing

The assisted report router is a convenience layer. It is not a free-form analytics engine.

![Plain-language report routing](../assets/plain-language-report-routing.svg)

## What it does

It accepts prompts such as:

- `overdue work orders as PDF`
- `inventory below min in Excel`
- `open work orders by building`
- `critical equipment report`

Then it returns:

- matched report id
- selected format
- safe query plan
- explanation
- fallback reason if no match is found

## What it should not do

It should not bypass permissions, create arbitrary SQL, or expose raw tables. If a user cannot run a report manually, the assisted path should not run it either.

## Why this is useful

Many users know the business question but not the exact report name. The router lets them ask naturally while keeping execution inside a controlled system.
