# 0085. Three numbers, two at a time

- **Date:** 2026-12-09
- **Status:** accepted

## Context

Exercise 3.5 multiplies three numbers: (-2) × (-5) × (+4). The answers in the
book are +40, -24, -90 and +60. The book teaches it with the commutative and
associative properties. The child already knows how to multiply two numbers
(3.1 to 3.4), so the new load should be only "do it in two steps".

## Decision

A new template, `chain`, with random numbers like the others. Each case gives
the three **signs**; the app gives the **sizes** (three different numbers from
2 to 6, so the product is at most 120). The lesson keeps control of the
order, and a retry brings a new problem with the same shape. The numbers of
the book are not repeated by design, and almost never by chance.

Six questions, in three templates:

1. First step of (-) × (-) × (+): the marked pair. It must be right.
2. Second step. The prompt starts over from the beginning, as in the notebook:
   "Ya tenemos que: (a) × (b) × (c) = (first result) × (c)", with the first
   result marked.
3. First step of (+) × (-) × (+). It must be right.
4. Its second step.
5. The whole product, with a hint ("do it in two steps").
6. Mixed in (interleaving, Rohrer): a times 1 inside (`one: true`).

Questions 1–2 and 3–4 share their sizes (`sameNumbers`), so the second step
continues the first. Less help little by little: first the pair is marked,
then only the previous result, then a hint, then nothing.

**The notebook grows one line per step** and is shown once answered: after
step 1 two lines, after the others three:

```
(-2) × (-5) × (+4)
= (+10) × (+4)
= +40
```

The code writes the lines, so they are right for any numbers. Only what
changes is marked: the pair, then its result.

The wrong options are the real mistakes: the opposite sign and adding instead
of multiplying.

## Alternatives considered

- **Fixed numbers in the lesson file:** it is not a template. A retry would
  repeat the same question, and the child could answer from memory.
- **Counting the negative signs:** a trick that works, but the child would not
  see why. It can come later, once the two steps are solid.
- **Teaching the properties by name:** the names are not needed to calculate.

## Consequences

Class 4 of lesson 3 is done. The template needs no drawing and no new screen:
it reuses the question with options and the notebook box.
