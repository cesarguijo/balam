# 0050. Families can open earlier classes

- **Date:** 2026-12-07
- **Status:** accepted; point 1 changed by 0058; closed future classes changed by 0069

## Context

The path only opened the current class (ADR 0019: one task at a time). A family that wanted to review an earlier class, for example one waiting for the teacher's review, could not see its exercises or its help.

## Decision

1. **Every class the group has reached opens from the path.** Future classes stay closed.
2. **"Ana terminó esta tarea" appears only on the oldest pending task.** On the others it would save nothing.
3. **Reviewing changes nothing:** not the grade, the progress or what the teacher reviews.
4. **Back returns where the family was:** from the help to the same class, and from there to the path.

The progress summary does not change: it still shows what to do now.

## Alternatives considered

- **Open only reviewed or mastered classes:** the family would still not see a class they just marked as done.
- **Open future classes too:** children would start topics not yet taught.

## Consequences

- More rows can be tapped, but the current one still stands out with its card and "Ana va aquí".
- It costs the same read as opening the current task.
