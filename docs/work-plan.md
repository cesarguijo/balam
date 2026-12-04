# Work plan: redesign in Figma, one piece at a time

The Figma designs no longer match the code, so we redesign in Figma first and
then bring each piece to the code. We build the plan as we go: add a row when
we start a new piece.

## Flow for each piece

1. **Design it in Figma** with variables only (no loose colors or sizes).
2. **Export the tokens**: `tokens/balam.tokens.json` → `npm run tokens`.
3. **Pure logic and its test**, only if the piece needs logic.
4. **Code the component** and check it at 320 px.

## Pieces

| #   | Piece                                  | Done when                                                                                          |
| --- | -------------------------------------- | -------------------------------------------------------------------------------------------------- |
| 1   | ✅ **Header**                          | The Figma header and the code header match.                                                        |
| 2   | ✅ **Saved on the phone notice**       | The unsent notice says "guardado en el celular", in Figma and in the code.                         |
| 3   | ✅ **Group tabs**                      | Figma shows one tab per group, not the bottom sheet. The code already does this.                   |
| 4   | ✅ **Review: step-by-step text**       | The example button says "Ver paso a paso", as in Figma.                                            |
| 5   | ✅ **Review: class without exercises** | Figma shows the per-row marks (○ ✓ ✗) and "Guardar", as the code does, not the "Revisada" buttons. |

Mark a piece with ✅ when it is done. The next piece is the first one without it.
