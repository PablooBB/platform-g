# Tasks: Bug Fixes Round 2 - Critical Gameplay Issues

**Input**: `specs/bug-fixes-round2/spec.md`, `specs/bug-fixes-round2/plan.md`
**Prerequisites**: plan.md ✅, spec.md ✅

## Format: `[ID] [P?] [Story] Description`

- [P]: Can run in parallel (different files, no dependencies)
- [Story]: US1–US5 mapped to bugs 1–5
- Paths are absolute to repo root: `d:\SDD Projects\platform-g\...`

---

## Phase 1: Setup

- [x] T001 Ensure dev environment ready per plan.md
- [x] T002 Configure ESLint/Prettier per `eslint.config.js`
- [x] T003 Verify Jest setup with `jest.config.js` and `jest.setup.js`

## Phase 2: Foundational

- [x] T004 [P] Add defensive checks for physics world in `d:\SDD Projects\platform-g\js\managers\CollisionManager.js`
- [x] T005 [P] Confirm static groups usage for platforms in `d:\SDD Projects\platform-g\js\scenes\GameScene.js`

---

## Phase 3: User Stories (Bugs)

### US1: Ground Detection (Bug 1)
- Goal: Continuous grounded state enables repeated jumps
- Independent Test: Jump, land, jump again works on platforms

- [x] T006 [US1] Add platform collider setGrounded on contact in `d:\SDD Projects\platform-g\js\managers\CollisionManager.js`
- [x] T007 [P] [US1] Register `worldstep` listener to check `touching.down` in `d:\SDD Projects\platform-g\js\managers\CollisionManager.js`
- [x] T008 [US1] Update tests to reflect grounded behavior in `d:\SDD Projects\platform-g\__tests__\CollisionManager.test.js`

### US2: Coin Destruction (Bug 2)
- Goal: Coin disappears immediately upon collection
- Independent Test: Collect coin → removed same frame

- [x] T009 [P] [US2] Verify `destroy()` removes coin sprite and physics in `d:\SDD Projects\platform-g\js\entities\Coin.js`
- [x] T010 [US2] Validate CollisionManager coin collision prevents double-collect in `d:\SDD Projects\platform-g\js\managers\CollisionManager.js`

### US3: Coin Static Physics (Bug 3)
- Goal: Coins remain stationary until collected
- Independent Test: Wait 10s → coins do not move

- [x] T011 [P] [US3] Replace `group.create()` with `new Coin()` in `d:\SDD Projects\platform-g\js\managers\LevelManager.js`
- [x] T012 [P] [US3] Remove unused import comment at file top in `d:\SDD Projects\platform-g\js\managers\LevelManager.js`
- [x] T013 [US3] Update tests to expect `group.add(new Coin)` in `d:\SDD Projects\platform-g\__tests__\LevelManager.test.js`

### US4: Platform Safety (Bug 4)
- Goal: Platforms with enemies have minimum safe width
- Independent Test: Player lands with 0.5s reaction time

- [x] T014 [P] [US4] Add `MIN_PLATFORM_WIDTH_FOR_ENEMY = 120` and auto-expand logic in `d:\SDD Projects\platform-g\js\managers\LevelManager.js`
- [x] T015 [P] [US4] Use `expandedScaleX` in enemy bounds calc at `d:\SDD Projects\platform-g\js\managers\LevelManager.js`
- [x] T016 [US4] Regenerate level configs to comply (Levels 1–3) in `d:\SDD Projects\platform-g\js\managers\LevelManager.js`

### US5: World Floor Jump Reset (Bug 5)
- Goal: Jump resets reliably on world bounds after platform-to-floor or enemy-kill-to-floor
- Independent Test: Both transitions allow immediate jump

- [x] T017 [P] [US5] Add single-registration guard for `worldstep` in `d:\SDD Projects\platform-g\js\managers\CollisionManager.js`
- [x] T018 [P] [US5] Prioritize `blocked.down` over `touching.down` in `d:\SDD Projects\platform-g\js\managers\CollisionManager.js`
- [x] T019 [US5] Manual QA steps documented in `d:\SDD Projects\platform-g\README.md`

---

## Final Phase: Polish & Cross-Cutting

- [x] T020 [P] Update `README.md` with consolidated bug fixes and level rules
- [x] T021 [P] Run full test suite `npm test` and record pass count
- [x] T022 [P] Run linter `npm run lint` and confirm 0 errors
- [x] T023 [P] Validate RF-051.1 spacing logs in browser console

---

## Dependencies (Story Completion Order)

- US1 → US5 (US5 depends on grounded system existing)
- US3 → US2 (coin instantiation enables reliable destruction)
- US4 independent of US1–US3; required before level regeneration (US4 → Level redesign task T016)

---

## Parallel Execution Examples

- After T006/T011 investigations:
  - [P] T007 (worldstep), [P] T011 (Coin ctor), [P] T012 (cleanup)
- After US4 baseline (T014–T015):
  - [P] T016 level regen for each level can be split per file
- Cross-cutting validations:
  - [P] T021 tests, [P] T022 lint, [P] T023 spacing validation

---

## Implementation Strategy (MVP First)

- MVP: US1 + US3
  - Guarantees core jump loop and coin stability
- Next: US2 + US4
  - Visual correctness and safety on platforms
- Final: US5 + Polish
  - Edge-case reliability on world floor

---

## Status & Notes

- This checklist is immediately executable; each task names exact file paths.
- Current repo state already implements most tasks; use as verification and for future regressions.

