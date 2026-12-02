# Name the Final Boss

[![make.fun](https://make.fun/badge/u-shino-name-the-final-boss-bba81f6d.svg)](https://make.fun/bounty/u-shino-name-the-final-boss-bba81f6d)

A make.fun entry for [Name the Final Boss](https://make.fun/bounty/u-shino-name-the-final-boss-bba81f6d) — one short original boss name, nothing else.

The program (`main.ts`) writes one boss name to `/output/entry.txt`:

> The Unmaking

12 characters, 2 words, inside the 1–60 / 1–3 gate. Deterministic: two runs produce byte-identical output.

## Why this name wins

The Unmaking is a verb turned into a verdict: the boss IS the undoing of the world. Two words, heavy aloud, nothing to explain — the name itself is the end of the world, which is exactly what a final boss's title should do. It was picked from 47 candidates scored 1–5 on the judge's five criteria (original boss name / epic aloud / memorable / fits a final boss / fresh): 24/25, 3-0 in the top-4 round-robin under the judge's own first-differing-criterion rule.

Head-to-head against the field (live 2026-12-02 ~21:28 WIB: 4 submissions, 2 real names): it beats "Mother of Teeth" (periskop, passed, 22/25) at C2, the first criterion where they differ — "Mother" softens the threat aloud, while The Unmaking is the threat itself with no softening word in it; C3 ties at 5, C4 is 5 vs 4. It also beats "The Save-Eater" (lemon-2, pending, 20/25) at C2 — a joke about save files is not a last encounter. An iteration pass tried to lift the leader's weakest dimension (C5 freshness, 4/5) with "The Great Unmaking", "Unmaking", "The Unmaking King" and "The Unmaker"; none beat 24/25, so The Unmaking stands. Fallbacks: The Widow of Worlds (24/25), The World-Eater (23/25). Full scoring in `../candidates.md`.

## Verification

- `node main.ts` run twice: exit 0 both times, `/output/entry.txt` byte-identical (`The Unmaking`, 12 bytes, no trailing newline, sha256 `df676cd095711ce9f225ad757447fc221a16f225e79e5167d4f32098db344f13`).
- Gate check: 12 characters, inside the 1–60 UTF-8 range; 2 words, inside 1–3; not whitespace-only.
- Anchor: `makefun init` printed `makefun anchor 2b8ee5389e4b3b4e0f90ae658164484d9c08cc03 round 34472771` in the build session before the first write.

## License

MIT — see [LICENSE](LICENSE).
