# 0019. Today's task and a guide for the parent

- **Date:** 2026-11-30
- **Status:** proposed

## Context

Students do not have their own app. The parent sits with the child at home
and asks two things: "What homework is due today?" and "How do I help?".
Many parents do not remember how to solve the exercise.

We looked at a learning path (one circle per class, as in language-learning
apps). It answers "what do I do next?" for a learner, but here the parent is
the user. A path of 115 classes (7th grade) is long to scroll on a basic
phone, and its buttons ask the parent to choose where to go.

Progress is counted by class (ADR 0018).

## Decision

The family app shows, per child, only **today's task**: the section title from
the lesson catalog and the book pages. Below it, one button, "Help with the
homework", opens a **guide**. Overall progress ("Class 12 of 115" and a bar)
stays small at the bottom.

The guide is a short sequence, one screen at a time:

1. A worked example the parent reads first.
2. Two or three questions the parent asks the child, with answer options.
3. The parent taps what the child answered. Each wrong option explains the
   typical mistake behind it, about the task, never about the child.

We start with the guides for one unit (7th grade, unit 1) and test them with
two or three families. Classes without a guide do not show the button.

## Alternatives considered

- **Full learning path:** too long for 115 classes and built for a learner who
  chooses, not for a parent who helps.
- **Two buttons ("Practice" and "Guide"):** the parent would not know the
  difference. One button means no choice to make.
- **Progress summary only:** tells the parent whether the child is on track,
  but not what to do today or how to help.

## Consequences

- The screen reuses data the catalog already has (section titles and pages).
- The main cost is content: a worked example and questions for each class.
  Starting with one unit keeps that cost small until families confirm it helps.
- The catalog needs a shape for guides (example, questions, options and the
  explanation for each wrong option). That is the next decision.
- Revisit if families ask to see past or future tasks, or if guides are
  rarely opened.
