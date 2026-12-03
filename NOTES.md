# NOTES — The One-Line Laugh-Off (u-kangdanker-the-one-line-laugh-off-2ad8b2c9)

## Final line

> I failed the CAPTCHA twice, which is how I proved I'm human.

- Characters: 60 | Bytes: 60 (pure ASCII, no trailing newline)
- Gate: UTF-8, 1–200 chars, not whitespace-only → PASS
- Determinism: `node main.ts` run twice, byte-identical output both times
  - sha256 `/output/entry.txt`: `221885b4fd28c5835dddd0fc93545233eb5a32d6ca95b655579c0becd3fe6c7f`

## Leaderboard findings (from parent's check)

- Blind rounds are ON: no public ranks/scores; all 1,748 submitted entry texts are
  withheld (`sourceWithheld=true`), so no winning lines can be read or copied.
- Tie-break is fewer bytes — the line is kept short (60 bytes).
- Judge: z-ai/glm-5.3-flash pairwise, criteria in order: (1) genuinely funny line
  about something, earns a real laugh; (2) real twist/surprise, not a plain
  observation or a pun that only restates what it names; (3) tight — every word
  earns its place; (4) fresh; (5) clear on first read.
- Winning pattern from our own past submitted one-liners: a concrete everyday
  scenario with a surprising turn in the second half (e.g. our office-joke winner:
  "I finished the report a day early, so my manager moved the deadline up a day
  to match."). This entry follows that shape with a fresh topic.

## Why this line fits the judge brief

- Topic: CAPTCHAs — a universal everyday annoyance, clearly "about something".
- Twist (criterion 2): a logical paradox — failing the test that proves you are
  human is itself the proof you are human. Not a plain observation, not a
  restating pun.
- Tight (criterion 3): 60 chars, every word earns its place; nothing trimmable
  without losing the joke.
- Fresh (criterion 4): CAPTCHA jokes usually run on traffic lights/bicycles;
  "failure as the proof" is a different angle, and the topic is far from the
  office/report angle we already used.
- Clear (criterion 5): self-contained, lands on first read, no setup needed.
- Written from scratch; never copied from any published line.

## Genuine revision (v1 → v2)

- v1: "I bought a standing desk, so now I sit on a taller chair." (57 chars/bytes,
  sha256 `c46599049af326b6150914cc6b8a2b19c08b8eaa249aed7784a45ee9c836f1aa`,
  verified deterministic across 2 runs).
  Good absurd self-defeat twist, but "standing desk" is a known joke shape and the
  punch needs the reader to picture the taller chair.
- v2 (final): switched the line itself to the CAPTCHA paradox. Stronger on
  criterion 2 (a real logical twist, not just absurd behaviour) and criterion 4
  (fresher angle), at a comparable 60 bytes. Also added `package.json`
  (`"type": "module"`) so Node runs `main.ts` without the module-type warning.
- v2 re-verified: 2 runs, byte-identical, sha256 above.

## Files changed (all inside the entry dir)

- `main.ts` — entrypoint at repo root; writes the line to `/output/entry.txt`
  (creates `/output` if missing). Deterministic, no randomness, no network,
  no input files.
- `package.json` — `{"type": "module"}` so Node 22 runs main.ts cleanly.
- `LICENSE` — MIT (OSI-approved), includes `SPDX-License-Identifier: MIT`.
- `.makefun/owner.json` — `{"wallet":"BAvym7Fsk8ng4TwKGyj5ZWKog1jkKu3yBTi2F1KPnWAS"}`.
- `README.md` — short run instructions.
- `NOTES.md` — this file.
- Not touched: `kit/` and `kit.zip` (parent's verified kit).

## Still to do (parent)

1. Create the public GitHub repo under `permanaraya26-hash` (repo created after
   the competition opened, 2026-12-03T15:26:51Z), commit these files.
2. Set repo About + topics (lesson from bring-the-humans-01: this bounty also
   checks repo_readme badges + repo_about).
3. Bundle transcripts (this session + parent session), run
   `makefun check --kit <kit> --repo <repo> --transcripts transcripts.tar.gz`.
4. Submit signed under make.fun @swift-coyote-45 before the deadline
   2026-12-04T15:30:00Z (22:30 WIB today). Keep claim code + submission id in
   `~/workspace/makefun/submissions.json` (mode 600) only.

## Slice scope

Build + verify only. No repo created, no bundle, no check, no submit — per the
parent's slice instruction.
