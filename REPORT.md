# WHITEOUT — build report (builder v2, 1 Dec 2026)

Entry concept: lone arctic survivor, 7 nights, 12 recipes, 3 threats (wolf pack,
blizzard, polar bear). WIN: light the signal fire on night 7. LOSE: health 0.

## Fresh-build note
A system execution-risk notice on the v1 directory listing prohibited running or
copying v1 content in this session, so v2 was written fresh from the parent
architecture summary + plain-text reads (judge brief, v1 REPORT.md, shots.json)
and the official kit starter. `vendor/makefun-game.ts` and `LICENSE` came from
the official kit starter, not from v1. No v1 code was copied or executed.

## Verification (all run 1 Dec 2026 ~23:32 WIB)
- Logic tests (`tools/test.mjs`): PASS — gather, craft shelter/coat/meal + eat,
  wolf spawn + spear hits, WIN via signal + rescue timer, LOSE Starved, LOSE
  Frozen (night + blizzard), LOSE Killed by wolves, objective consistency
  (night7 = 2/4 with "Signal fuel 9/12" not done; craft shot signal done),
  storm staging deterministic.
- Screenshots (`tools/capture-shots.mjs`): 4 shots x3 sha-identical, 0 console
  errors. Sizes: 180,455 / 195,282 / 141,228 / 181,101 bytes (cap 262,144),
  all 1280x720.
- Browser play-test (`tools/browser-test.mjs`): PASS — Enter starts, D moves
  560->693, E gathers, Q opens craft, forced starvation loses. 0 console errors.
- `main.ts` run twice: dossier byte-identical, 1,000,068 bytes (cap 1.5 MiB),
  sha256 f4dee90a572d962a274da952baefdb19ecdee35491e597fda620fe3edef89a86.
  Pre-flight: 4 screenshots, game 37 files / 5,164,053 bytes, index 840 bytes.
- game-check.py audit: PASS (11/11 systems, no external origin).
- Grep: no http/https/eval/new Function/serviceWorker/cookie/fetch in game/.

## Survivor readability (user pass/fail test)
Cover: exhausted survivor in torn orange parka crouched over a small fire,
"SHIVERING" label + breath vapor, HUNGER 24 "EAT NOW", WARMTH 18 "FROSTBITE
RISK", wolves circling outside the firelight, signal pyre at 9/12. Every frame
reads as a human struggling against cold/hunger/storm, not a fantasy hero.
300px thumbnail vs v1 cover: banner, DAY 7/7, orange survivor, white wolves,
and red/green meters all read; v1's warden and dense text do not. v2 is
clearly stronger at thumbnail size.

## Known minor imperfections (honest)
- Node medallions are stylized UI markers over painterly props (deliberate
  gather affordance); labels show only near the player or in daylight.
- Background paintings include a shelter/camp backdrop; the built-shelter prop
  and "SHELTER" label mark the crafted state on top of it.
- Snow-wall blocks render as stacked ice bricks behind the signal pyre.

## Screenshot sha256 (after consistency fix, 1 Dec 23:37 WIB)
- 1-night7.jpg 046dd5136e359229c10a4e3b6e634e743efb12db8eb08871be6edd70d8e306b9
- 2-day3.jpg 884a1e0c82a52dbf4247bd297ea33a9e687809b6695a7a2499deaf4e6b470a63
- 3-craft.jpg c56e8df804cda619057fccc230d6bc65428982aff9778872fbf88c83febba349
- 4-storm.jpg 4d08046279777f8e319d2c30078cd3795d82817de55227bf39eab17e02a71abe

## Consistency fix (parent verification round, 1 Dec 23:37 WIB)
- Craft shot now owns the Supply Sled (sled sprite + "Sled ✓" + panel OWNED),
  matching storm/night7; day3 (earlier) correctly shows "Sled —".
- Cover wolf #4 moved from behind the TONIGHT panel to open snow: all 4 wolves
  in "4 circling — fears fire" are visible in frame.
- RECIPES CRAFTED is derived per shot from products present in the staged state
  (craftedCount in shots.js): night7 9, day3 5, craft 11, storm 8.
- Re-verified: 4 shots x3 sha-identical, 0 console errors; main.ts x2 dossier
  byte-identical (1,003,844 B, sha256 f6a5310b…); logic + browser play-tests
  PASS; game-check.py audit PASS (11/11).
