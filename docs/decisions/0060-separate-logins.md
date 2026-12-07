# 0060. Each app has its own login

- **Date:** 2026-12-07
- **Status:** accepted

## Context

The site's address asked "family or teacher?" and each login had an arrow back to it. Families are most users and had one extra step.

## Decision

1. Each app is entered by its own address: `/families/`, `/teachers/` and `/admin/`. No login links to another.
2. `/` opens the families' app. The chooser page is removed.
3. The three logins look the same: logo, form and who to ask for a new password. Teachers and admin also say whose app it is.

## Alternatives considered

- **Keep the chooser:** teachers find their app without knowing its address, but every family passes through it.

## Consequences

Teachers and admins must open or install their own address.
