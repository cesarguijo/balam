# 0052. Warm-ups before an exercise

- **Date:** 2026-12-07
- **Status:** accepted

## Context

Many 7.º students fail rational numbers because of division, not because of the new idea: some do not know why 12 ÷ 3 = 4. Thinking about both at once is too much (Sweller). In class, the teacher asks "what number times 3 gives 12?", and that helps.

## Decision

1. **An exercise can have a `warmUp`:** a few short questions asked before it, to everyone. They are written once, in `public/js/lessons/warm-ups.js`, for any lesson to use.
2. **The first one is division as a missing factor:** "what number times 3 gives 12?", then 12 ÷ 3, then the fraction 12/3, which says that its bar means dividing, all with the same numbers. After a mistake, dots in rows show why.
3. **The exercise uses the same question:** 8/4 is 8 ÷ 4, an integer because 4 × 2 = 8; 3/4 is not, because no integer times 4 gives 3. No decimals needed.
4. It starts only in class 5 (exercise 1.9). To fix, it appears only if 1.9 is wrong.

## Alternatives considered

- **Only for students who fail:** the app would have to find out who, and for the others it takes seconds.
- **Also simplifying fractions:** later, once division is firm.

## Consequences

- Class 5 goes from 6 to 9 questions. Check with families if it feels long.
- Warm-ups do not change the grade or the progress: the practice saves nothing.
