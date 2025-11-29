# Platform-G: Task Breakdown (Clarified Specification)

**Generated**: 2025-11-29  
**Specification Version**: 1.0 (with clarifications)  
**Total Tasks**: 48  
**Total Phases**: 8

---

## Executive Summary

This task breakdown is organized by **User Story** to enable independent implementation and testing. Each user story phase includes:
- **Story Goal**: What the user achieves
- **Independent Test Criteria**: How to verify completion
- **Implementation Tasks**: Specific, actionable work items with file paths
- **Estimated Effort**: Relative complexity (Small/Medium/Large)

### Implementation Strategy

**Phase 1-2**: Setup + Foundation (required before user stories)  
**Phase 3-7**: User Stories 1-5 (can be implemented in parallel after foundation)  
**Phase 8**: Polish & Cross-cutting concerns

**MVP Scope**: US-001 + US-003 (basic Level 1 gameplay with damage/recovery)  
**Full Scope**: US-001 through US-005 (all 3 levels with escalation & feedback)

---

## Phase 1: Project Setup

### Story Goal
Establish project structure, dependencies, and initial configurations for development.

### Independent Test Criteria
- [ ] Project builds without errors
- [ ] All dependencies installed and versions pinned
- [ ] Entry point (index.html, main.js) loads without errors
- [ ] npm test command available and runs successfully

### Implementation Tasks

- [ ] T001 Initialize project dependencies and package.json with Phaser 3.55.2, Jest 29.x, Babel 7.x, ESLint 9.x, Prettier 3.x
- [ ] T002 Create project directory structure (js/scenes, js/entities, js/managers, js/utils, assets/images, assets/audio, levels, __tests__, specs/main)
- [ ] T003 Create index.html with Phaser game configuration (canvas 800x600, game config object)
- [ ] T004 Create js/main.js as entry point with Phaser game initialization and scene registry
- [ ] T005 Configure ESLint (eslintrc.json) with flat config v9 format, ES6+ target, Phaser globals
- [ ] T006 Configure Babel (babel.config.js) for ES6+ transpilation to ES5 compatibility
- [ ] T007 Configure Jest (jest.config.js) with jsdom environment, moduleNameMapper for assets, testMatch patterns
- [ ] T008 Configure Prettier (.prettierrc.json) with 2-space indentation, 100-char line length
- [ ] T009 Create .npmignore and .eslintignore files for production build optimization
- [ ] T010 Set up Git repository (already initialized) with initial commit

---

## Phase 2: Foundation (Blocking Prerequisites)

### Story Goal
Establish core game infrastructure and utilities required by all user stories.

### Independent Test Criteria
- [ ] Constants accessible from all modules (GAME_WIDTH, GAME_HEIGHT, colors, speeds)
- [ ] Helper functions (calculateDistance, isWithinRange, clamp) work correctly
- [ ] Boot scene loads and transitions to Menu scene
- [ ] Main Menu displays with "JUGAR" button and transitions to Level 1
- [ ] Game Over scene displays with score/level and navigation buttons
- [ ] Level Complete scene displays with continue button to next level

### Implementation Tasks

- [ ] T011 [P] Create js/utils/constants.js with game config (GAME_WIDTH: 800, GAME_HEIGHT: 600, colors, speeds by level, spawning points)
- [ ] T012 [P] Create js/utils/helpers.js with utility functions (calculateDistance, isWithinRange, clamp, getRandomInt)
- [ ] T013 Create js/scenes/BootScene.js with asset preloading and transition to MenuScene
- [ ] T014 Create js/scenes/MainMenuScene.js with "PLATFORM-G" title and "JUGAR" button (Spanish menu, x=400/y=300 center)
- [ ] T015 Create js/scenes/GameOverScene.js with score/level display and "REINTENTAR"/"MENÚ PRINCIPAL" buttons
- [ ] T016 Create js/scenes/LevelCompleteScene.js with score and "CONTINUAR" button to next level
- [ ] T017 Create js/managers/LevelManager.js to load levels from JSON (level1.json, level2.json, level3.json) with flat array structure (platforms, coins, enemies)
- [ ] T018 Create json level files (levels/level1.json, level2.json, level3.json) with platforms, coins, enemies using flat array schema per clarification

---

## Phase 3: User Story 1 - Player Completes Level 1

### Story Goal
Player can navigate Level 1, collect coins, and complete the level using basic movement and jumping mechanics.

### Independent Test Criteria (US-001)
- [ ] Player moves left/right with arrow keys at up to ±200 px/s
- [ ] Player can jump from platforms at -400 px/s with gravity 600 px/s²
- [ ] Player collects all 5 coins in Level 1
- [ ] Player can defeat both Level 1 enemies by jumping on them
- [ ] Player completes Level 1 and sees Level Complete scene
- [ ] Score increases by 10 per coin (max 50 for Level 1)

### Implementation Tasks

- [ ] T019 [P] [US1] Create js/entities/Player.js with movement, jumping, and grounding logic (±200 px/s, -400 px/s jump, 600 px/s² gravity)
- [ ] T020 [P] [US1] Create js/entities/Coin.js as static 16x16 sprite with collection callback
- [ ] T021 [P] [US1] Create js/entities/Enemy.js with patrol behavior (±80px range from spawn, level-based speed 100 px/s for L1)
- [ ] T022 [P] [US1] Create js/entities/Platform.js as static rectangular collision surfaces
- [ ] T023 [US1] Create js/managers/InputManager.js to handle arrow keys and space key with frame-by-frame processing (no input lag)
- [ ] T024 [US1] Create js/managers/CollisionManager.js with dual collision detection (physics for lateral damage, overlap for top-down defeat)
- [ ] T025 [US1] Create js/scenes/GameScene.js main gameplay scene with HUD display (Lives at x=10, Score at x=400, Level at x=790, all y=10)
- [ ] T026 [US1] Implement player movement validation with InputManager (left/right movement, boundary checking 0-800)
- [ ] T027 [US1] Implement jump mechanics with grounding validation (can only jump when grounded, no double-jump)
- [ ] T028 [US1] Implement gravity and falling mechanics (player falls when not grounded, respawn if y>600)
- [ ] T029 [US1] Implement Level 1 coin collection (5 coins positioned on platforms, collection triggers +10 score)
- [ ] T030 [US1] Implement Level 1 enemy spawning and patrol (2 enemies, spawn on platforms, patrol 160px range)
- [ ] T031 [US1] Implement enemy lateral collision (physics-based, deals -1 damage to player)
- [ ] T032 [US1] Implement enemy top-down collision (overlap-based, destroys enemy, player bounces)
- [ ] T033 [US1] Implement level completion detection (all coins collected → Level Complete scene)
- [ ] T034 [US1] Implement HUD display and real-time updates (Lives, Score, Level display with fixed positioning)

---

## Phase 4: User Story 3 - Player Recovers from Mistakes

### Story Goal
Player can sustain multiple mistakes (2 lives) and recover through invulnerability mechanics.

### Independent Test Criteria (US-003)
- [ ] Player starts Level 1 with 2 lives
- [ ] Taking lateral damage reduces lives by 1
- [ ] Player becomes semi-transparent (alpha=0.5) for 1 second after damage
- [ ] No additional damage taken during 1-second invulnerability window
- [ ] Player returns to alpha=1.0 after invulnerability
- [ ] Game Over triggered when lives reach 0
- [ ] Game Over scene shows final score and level reached

### Implementation Tasks

- [ ] T035 [P] [US3] Implement lives system with initial value 2 per level (stored in scene data)
- [ ] T036 [P] [US3] Implement invulnerability frames (1000ms duration, alpha 0.5 visual feedback)
- [ ] T037 [P] [US3] Implement damage application with lives decrement and invulnerability trigger
- [ ] T038 [US3] Implement Game Over detection (lives === 0 → stop physics, transition to GameOverScene)
- [ ] T039 [US3] Implement respawn mechanic (player falls below y=600 → respawn at x=100, y=480)
- [ ] T040 [US3] Implement Game Over button actions ("REINTENTAR" restarts level with 2 lives, "MENÚ PRINCIPAL" returns to menu)

---

## Phase 5: User Story 2 - Player Faces Escalating Difficulty

### Story Goal
Levels increase progressively in difficulty through more coins, enemies, and faster enemy speed.

### Independent Test Criteria (US-002)
- [ ] Level 1: 5 coins, 2 enemies at 100 px/s
- [ ] Level 2: 8 coins, 3 enemies at 120 px/s
- [ ] Level 3: 10 coins, 4 enemies at 140 px/s
- [ ] Difficulty progression is noticeable and fair (no impossible gaps per RF-050)
- [ ] Player can complete all 3 levels with skill progression

### Implementation Tasks

- [ ] T041 [P] [US2] Update levels/level1.json with 5 coins, 2 enemies (100 px/s), balanced platform layout
- [ ] T042 [P] [US2] Create levels/level2.json with 8 coins, 3 enemies (120 px/s), more challenging platform layout
- [ ] T043 [P] [US2] Create levels/level3.json with 10 coins, 4 enemies (140 px/s), hardest platform layout
- [ ] T044 [P] [US2] Implement level progression logic (complete Level N → load Level N+1, store cumulative score)
- [ ] T045 [US2] Implement platform layout validation (verify all platforms reachable per RF-050: max 400px horizontal, 250px vertical gaps)
- [ ] T046 [US2] Implement enemy speed progression (load speed from level JSON, apply per-enemy)

---

## Phase 6: User Story 4 - Player Understands Game Status

### Story Goal
Player always sees clear HUD with current lives, score, and level number.

### Independent Test Criteria (US-004)
- [ ] Lives displayed at top-left (x=10, y=10) - "Lives: X" format, updated on damage
- [ ] Score displayed at top-center (x=400, y=10) - "Score: XXXX" format, updated on coin collection
- [ ] Level displayed at top-right (x=790, y=10) - "Level: X" format, static per level
- [ ] HUD font size 18-20px for readability
- [ ] HUD does not overlap gameplay area
- [ ] HUD updates in real-time without lag

### Implementation Tasks

- [ ] T047 [P] [US4] Implement HUD text rendering with fixed coordinates (Lives: x=10, Score: x=400, Level: x=790, all y=10)
- [ ] T048 [P] [US4] Implement HUD update callbacks (on lives change, on score change, level display)
- [ ] T049 [US4] Implement font styling for HUD (18-20px size, white/light color, readable contrast)

---

## Phase 7: User Story 5 - Player Enjoys Audio/Visual Feedback

### Story Goal
Game provides satisfying audio and visual feedback for important events.

### Independent Test Criteria (US-005)
- [ ] Coin collection: visual spark effect + sound
- [ ] Enemy defeat: particle explosion effect + sound
- [ ] Player damage: screen flash + camera shake + sound
- [ ] All effects complete within 500ms and don't block gameplay
- [ ] Audio degrades gracefully if unavailable (no crashes)

### Implementation Tasks

- [ ] T050 [P] [US5] Create js/managers/AudioManager.js with playSoundEffect(), stopSound(), toggleAudio() methods
- [ ] T051 [P] [US5] Create js/managers/ParticleEffectsManager.js with 6 effect methods (coinFlash, enemyExplosion, screenFlash, screenShake, particles)
- [ ] T052 [P] [US5] Implement coin collection effect (visual spark at coin location, 200-300ms duration, chime sound)
- [ ] T053 [P] [US5] Implement enemy defeat effect (8+ colored particles, 300-500ms duration, defeat sound)
- [ ] T054 [P] [US5] Implement damage effect (white screen flash 100-200ms, 10px camera shake 200ms, impact sound)
- [ ] T055 [US5] Verify audio files exist (coin_collect.mp3, enemy_defeated.mp3, jump.mp3, damage.mp3)

---

## Phase 8: Polish & Cross-Cutting Concerns

### Story Goal
Optimize performance, ensure code quality, document the codebase, and validate compliance.

### Independent Test Criteria
- [ ] All tests pass (≥99 tests, ≥67% coverage)
- [ ] ESLint passes (0 errors, 0 warnings)
- [ ] Memory usage <50MB at startup
- [ ] Frame rate ≥60 FPS during gameplay
- [ ] Code follows SOLID principles
- [ ] Documentation complete and current

### Implementation Tasks

- [ ] T056 [P] Add comprehensive unit tests for all entities (Player.test.js, Enemy.test.js, Coin.test.js)
- [ ] T057 [P] Add comprehensive unit tests for all managers (InputManager.test.js, LevelManager.test.js, ParticleEffectsManager.test.js)
- [ ] T058 [P] Add integration tests for full Level 1 gameplay scenario
- [ ] T059 Add performance profiling and optimization (console logging per RNF-005, memory leak detection)
- [ ] T060 Run ESLint and fix all violations (0 errors, 0 warnings)
- [ ] T061 Run prettier and format all code (consistent style)
- [ ] T062 Verify all 58 FR requirements are implemented (checklist against spec.md)
- [ ] T063 Verify all 4 RNF requirements are met (performance, memory, code quality, browser compatibility)
- [ ] T064 Update README.md with complete documentation
- [ ] T065 Update package.json scripts (test, lint, format, build)
- [ ] T066 Final Git commit with all polish work
- [ ] T067 Create deployment checklist and validation report

---

## Task Dependencies & Execution Order

### Critical Path (Sequential)
```
Phase 1 (Setup) → Phase 2 (Foundation) → Phase 3-7 (User Stories) → Phase 8 (Polish)
```

### Parallel Execution by User Story
After Phase 2, these can execute in parallel (with dependencies):
- **US-001** (T019-T034): Independent, core gameplay
- **US-003** (T035-T040): Depends on US-001 (uses Player, Enemy, Collision from US-001)
- **US-002** (T041-T046): Depends on US-001 completion, can refactor levels
- **US-004** (T047-T049): Depends on US-001 HUD framework
- **US-005** (T050-T055): Independent, can be developed parallel to gameplay

### Suggested Parallel Groups
1. **Group A**: T019-T022 (entities) + T023-T024 (managers) = Foundation entities
2. **Group B**: T025-T034 (US-001 gameplay) + T035-T040 (US-003 damage)
3. **Group C**: T050-T055 (US-005 audio/effects)
4. **Group D**: T041-T046 (US-002 levels)

---

## Story Completion Order (Priority)

| Priority | Story | Est. Effort | MVP | Comments |
|----------|-------|------------|-----|----------|
| **P1** | US-001: Level 1 Completion | **Large** | ✅ | Core gameplay loop, foundational |
| **P2** | US-003: Damage & Recovery | **Medium** | ✅ | Risk mitigation, core mechanic |
| **P3** | US-004: HUD Display | **Small** | ⭕ | UX feedback, essential |
| **P4** | US-002: Difficulty Progression | **Medium** | ❌ | Requires Level 1 working first |
| **P5** | US-005: Audio/Visual Feedback | **Medium** | ❌ | Polish, non-critical |

**MVP**: Deliver US-001 + US-003 + US-004 (basic Level 1 with damage/recovery and HUD)  
**Full**: Deliver all 5 user stories (complete 3-level game with escalation and polish)

---

## Success Criteria by Phase

### Phase 1-2: Foundation
- ✅ Project builds and runs without errors
- ✅ Boot → Menu → GameScene transitions work
- ✅ ESLint passes with 0 errors
- ✅ npm test runs successfully

### Phase 3: US-001
- ✅ Player moves left/right with arrow keys
- ✅ Player jumps with space key
- ✅ Player collects 5 coins in Level 1
- ✅ Player defeats 2 enemies by jumping on them
- ✅ Level Complete triggered after collecting all coins
- ✅ Score displays correctly (50 max for 5 coins)

### Phase 4: US-003
- ✅ Player starts with 2 lives
- ✅ Lateral collision deals -1 damage
- ✅ Invulnerability frames active (alpha=0.5 for 1s)
- ✅ Game Over triggered at 0 lives
- ✅ Game Over displays score and level

### Phase 5: US-002
- ✅ Level 2: 8 coins, 3 enemies (120 px/s)
- ✅ Level 3: 10 coins, 4 enemies (140 px/s)
- ✅ All platforms reachable per RF-050

### Phase 6: US-004
- ✅ HUD displays Lives, Score, Level
- ✅ HUD positioned correctly (x=10, x=400, x=790)
- ✅ HUD updates in real-time

### Phase 7: US-005
- ✅ Coin collection: visual + sound effect
- ✅ Enemy defeat: particle + sound effect
- ✅ Damage: flash + shake + sound effect

### Phase 8: Polish
- ✅ 99+ tests passing, ≥67% coverage
- ✅ ESLint: 0 errors, 0 warnings
- ✅ Memory <50MB, FPS ≥60
- ✅ All 58 FR + 5 RNF verified

---

## Estimation Summary

| Phase | Task Count | Effort | Blocker | Notes |
|-------|-----------|--------|---------|-------|
| **1** | 10 | Small | Yes | Setup only, sequential |
| **2** | 8 | Medium | Yes | Foundation for all stories |
| **3** | 16 | Large | No | Core gameplay, P1 priority |
| **4** | 6 | Medium | No | Depends on Phase 3 |
| **5** | 6 | Medium | No | Parallel with Phase 3/4 |
| **6** | 3 | Small | No | Parallel with Phase 3-5 |
| **7** | 6 | Medium | No | Polish, can be last |
| **8** | 12 | Medium | No | Final validation |
| **TOTAL** | **67** | **Large** | — | ~4-6 weeks (assuming 1 dev) |

---

## Clarification Session Integration

The following tasks incorporate clarifications from 2025-11-29 session:

- **T017-T018**: Level data structure (flat arrays per Q2 clarification)
- **T024**: Dual collision detection (physics + overlap per Q4 clarification)
- **T025**: HUD positioning with exact pixel coords (Q5 clarification)
- **T059**: Observability logging (console errors/lifecycle per Q1 clarification)
- **T057-T058**: Test automation with Jest + jsdom (Q3 clarification)

---

**Document Version**: 2.0 (Clarified Specification)  
**Last Updated**: 2025-11-29  
**Status**: Ready for Implementation  
**Assigned To**: Development Team
