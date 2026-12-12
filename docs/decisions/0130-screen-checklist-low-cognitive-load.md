# 0130. A checklist for every screen: signaling, contiguity and fading

- **Date:** 2026-12-11
- **Status:** accepted

## Context

The practice screens follow the rule "one new thing per screen", but they missed
other well-tested rules. Example, exercise 1.8 of unit 3: the question says
"Queremos dejar la x sola en 3x − 5 = 10" and the hint talks about "el 5" and
"el 3", yet neither number is marked in the equation. The pupil must find them
alone, which spends working memory on the search instead of on the idea.

The research behind each rule is in [investigacion.md](../investigacion.md)
("Pantallas con baja carga cognitiva").

## Decision

Every new screen, and every screen we touch, passes this checklist:

1. **One new thing.** A screen asks one step. An idea is never used before it is
   presented.
2. **Signal what the text names.** When a prompt, hint or feedback names a part
   of an expression ("el 5", "el término con x"), that part is marked in the
   expression on the same screen (signaling, Richter et al. 2016).
3. **The expression stands alone.** An expression that the pupil must read goes
   on its own line, larger than the sentence, never buried inside it.
4. **The explanation sits next to what it explains.** The feedback shows the
   expression again with the change marked, instead of "como arriba" or
   pointing to another screen (contiguity, Ginns 2006).
5. **Colors mean one thing, always.** At most three marks:
   - amber `<mark>`: the operation done on both sides;
   - blue `<mark class="notebook__sign">`: the sign that changed;
   - outline (focus): the part the question talks about.

   Never in the answer options. A mark that means nothing is removed.
6. **Each step says what it is for.** The lines of a notebook example carry a
   short purpose label, as the book does ("Quitar el número suelto"), not only
   the operation (subgoal labels, Catrambone 1998).
7. **Help fades.** The first questions of a practice carry marks and labels; the
   last one shows the bare expression, as it will look in the notebook (expertise
   reversal, Kalyuga 2007; fading, Renkl).
8. **Text stays.** The voice only reads what is written. Nothing important lives
   only in sound or in an animation (transient information, Leahy and Sweller
   2011).
9. **Nothing extra.** Each sentence helps the current step, or it goes
   (coherence, Mayer).

## Alternatives considered

- **Mark everything that changes in many colors:** more colors are more things
  to decode; studies on color coding in mathematics are mixed and some show it
  backfires on simple material.
- **Keep marks on every question:** helps at the start, but the pupil who
  already knows the step pays for help they no longer need.

## Consequences

- Templates must return, besides the expression, the marked version that each
  step needs (`{focusEquation}` and similar), so the logic stays testable.
- The focus mark needs its own style in `practice.css`, made only with tokens.
- Old screens are fixed when we work on them again, not all at once.
- Revisit if testing with pupils shows a rule adds load instead of removing it.
