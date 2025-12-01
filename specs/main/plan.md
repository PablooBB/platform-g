# Platform-G: Implementation Plan

**Feature**: Platform-G - 2D Platformer: Coin Collector  
**Branch**: `main` (single repository)  
**Date**: 2025-11-29  
**Specification**: `specs/main/spec.md`  
**Status**: Implementation Complete (Post-Analysis Phase)

---

## Summary

Platform-G is a web-based 2D platformer featuring a player character navigating three difficulty-escalating levels while collecting coins and avoiding/defeating enemies. The game delivers core platformer mechanics (movement, jumping, gravity) with collision-based interactions (coin collection, enemy patrol/defeat). Implemented in Phaser 3.55.2 with Jest testing framework, achieving 99 passing tests and 67.66% code coverage.

**Approach**: Modular entity-component architecture (Player, Coin, Enemy entities; InputManager, CollisionManager, LevelManager, AudioManager, ParticleEffectsManager orchestrators) following SOLID principles, KISS philosophy, and test-first development. **RF-051 Validation**: All coins and enemies must initialize exclusively on solid platforms (validated at level load time to prevent invalid spawn positions).

---

## Technical Context

**Language/Version**: JavaScript (ES6+), Node.js 18+  
**Primary Dependencies**: Phaser 3.55.2 (game engine), Jest 29.x (testing), Babel 7.x (transpilation), ESLint 9.x (linting)  
**Storage**: LocalStorage-ready (not implemented; YAGNI)  
**Testing**: Jest with jsdom environment, Phaser mocks, 99 tests across 11 suites, 67.66% code coverage  
**Target Platform**: Web browser (HTML5 Canvas), desktop-focused (no mobile currently)  
**Project Type**: Single web application (SPA)  
**Performance Goals**: 60 FPS stable, <50MB memory, <5s load time  
**Constraints**: Canvas 800x600 fixed; keyboard-only controls; 3 levels maximum  
**Scale/Scope**: 8-12 minute gameplay per session, 29 source files, 3 entity types, 5 manager types, 7 scene types

---

## Constitution Check

**GATE: PASSED** ✅

All 5 constitution principles validated:

1. ✅ **SOLID**: Separate classes per entity (Player.js, Enemy.js, Coin.js); managers isolate concerns (InputManager, CollisionManager, LevelManager); dependency injection via Phaser scene context
2. ✅ **KISS**: Direct Phaser physics usage (no custom engine); simple configuration-driven level design; straightforward naming (playerVelocity, enemySpeed, coinValue)
3. ✅ **YAGNI**: 3 levels only (not scalable; exactly what needed); no persistence, multiplayer, mobile, or advanced graphics; Phaser CDN used directly (no additional abstractions)
4. ✅ **Test-First Development**: 69 tests define 15+ functional requirements; Red-Green-Refactor cycle followed; tests pass before feature marked complete
5. ✅ **Simplicidad y Mantenibilidad**: Organized in scenes/, entities/, managers/, utils/; functions <30 lines; class files <200 lines; descriptive naming throughout; comments on complex collision logic

**Code Quality Standards Met**:
- ESLint: 0 errors, 0 warnings ✅
- Test coverage: 67.66% overall (target: 60%+) ✅
- Memory: ~25-30MB at runtime (target: <50MB) ✅
- Performance: 60 FPS stable (target: 60 FPS) ✅

---

## Project Structure

### Documentation Deliverables

```text
specs/main/
├── spec.md              # Formal requirements (59 RF + 4 RNF + 5 US + 8 EC) - RF-051 added for entity validation
├── plan.md              # This file - technical decisions & architecture
├── data-model.md        # Entity specifications (Player, Coin, Enemy, Level configs)
├── quickstart.md        # Installation, running, game mechanics guide
├── tasks-clarified.md   # 67 tasks across 8 phases (all complete)
└── contracts/
    ├── README.md        # Contract documentation overview
    └── entities.md      # Formal API specifications (Player, Coin, Enemy)
```

### Source Code Structure

```text
platform-g/
├── index.html                   # Game container, Phaser CDN link
├── css/
│   └── style.css               # UI styling (HUD, menu buttons)
├── js/
│   ├── main.js                 # Entry point (Phaser config, scene init)
│   ├── scenes/                 # Game scenes (5 total)
│   │   ├── BootScene.js        # Asset loading, startup
│   │   ├── MainMenuScene.js    # "JUGAR" button entry point
│   │   ├── GameScene.js        # Primary gameplay orchestrator
│   │   ├── GameOverScene.js    # Loss screen
│   │   └── LevelCompleteScene.js # Level progression screen
│   ├── entities/               # Entity classes (3 total)
│   │   ├── Player.js           # Player sprite, movement, health
│   │   ├── Coin.js             # Coin sprite, collection logic
│   │   └── Enemy.js            # Enemy sprite, patrol behavior
│   ├── managers/               # Orchestrator/service classes (5 total)
│   │   ├── InputManager.js     # Keyboard input processing
│   │   ├── CollisionManager.js # Collision detection & resolution
│   │   ├── LevelManager.js     # Level config & loading
│   │   ├── AudioManager.js     # Sound effects control
│   │   └── ParticleEffectsManager.js # Visual effects (flash, shake, particles)
│   └── utils/                  # Utilities (2 files)
│       ├── constants.js        # Game config (speeds, sizes, colors)
│       └── helpers.js          # Helper functions (placeholder)
├── __tests__/                  # Jest test suites (10 files, 69 tests)
│   ├── Player.test.js
│   ├── Coin.test.js
│   ├── Enemy.test.js
│   ├── InputManager.test.js
│   ├── LevelManager.test.js
│   ├── MainMenuScene.test.js
│   ├── GameOverScene.test.js
│   ├── LevelCompleteScene.test.js
│   ├── AudioManager.test.js
│   └── ParticleEffectsManager.test.js
├── package.json                # Dependencies, scripts
├── jest.config.js              # Jest configuration
├── jest.setup.js               # Jest setup (Phaser mocks)
├── eslint.config.js            # ESLint configuration (flat config v9)
├── .prettierrc.json            # Prettier formatting config
├── .babelrc                    # Babel transpilation config
├── .gitignore                  # Git exclusions
├── .npmignore                  # npm publishing exclusions
├── .eslintignore               # ESLint file exclusions
└── README.md                   # Project overview
```

**Structure Decision**: Single web application (SPA) with modular entity-component architecture. Scenes manage game state transitions; entities encapsulate game objects; managers provide cross-cutting services. Minimizes coupling, maximizes testability.

---

## Core Components Architecture

### 1. Phaser Configuration (main.js)

Physics: arcade, gravity=600, world bounds enabled  
Scenes: BootScene → MainMenuScene → GameScene ↔ GameOverScene / LevelCompleteScene  
Canvas: 800x600, 60 FPS target  
Rendering: Canvas 2D (no WebGL overhead)

Design: Phaser's default scene manager handles state machine. No custom state management needed (KISS).

---

### 2. Entity Initialization Validation (RF-051)

**Requirement**: All coins and enemies must initialize exclusively on solid platforms; never in mid-air or empty space.

**Implementation Strategy**:
- **Validation Point**: LevelManager.loadLevel() at level load time (before scene starts)
- **Coin Validation**: For each coin in level config, verify Y-position aligns with platform top surface
- **Enemy Validation**: For each enemy in level config, verify Y-position aligns with platform top surface
- **Error Handling**: If invalid position detected:
  - Log error message with entity type, position, and level number
  - Prevent level from starting; display error screen
  - Provide remediation: Level designer must review and fix level JSON config

**Platform Detection**:
- Compare entity spawn position (x, y) against platform collision rectangles
- Match criteria: Entity Y ≤ Platform bottom (platform.y + platform.height) AND Entity Y ≥ Platform top (platform.y - entity_height)
- Horizontal bounds: Platform.x ≤ Entity.x ≤ Platform.x + Platform.width

**Rationale**: Prevents runtime fallthrough and level design errors; ensures consistent player experience; catches bugs early (at level load vs. mid-gameplay).

---

### 3. Entity Classes

**Player** (entities/Player.js)
- Attributes: Position (100,480), 32x32px, Lives 0-2, Score ≥0, Physics (±200 x, gravity y)
- Methods: jump(), takeDamage(), respawn(), setGrounded()

**Coin** (entities/Coin.js)
- Attributes: Position (per-level), 16x16px, Value 10pts, Static physics, isCollected state
- Methods: collect()

**Enemy** (entities/Enemy.js)
- Attributes: Position (per-level), 32x32px, Patrol ±80px, Speed 100+(level*20) px/s
- Methods: update(), setLevel(), getSpeed()

---

### 4. Manager Classes

**InputManager**: Keyboard input → player velocity  
**CollisionManager**: Detect & resolve collisions (player-platform, coin-player, enemy-player)  
**LevelManager**: Load level configs, spawn entities, **validate entity positions per RF-051**  
**AudioManager**: Sound effects on events (graceful fail if audio missing)  
**ParticleEffectsManager**: Visual effects (flash, shake, particles) via Phaser tweens

---

## Complexity Tracking

**No violations**: All decisions align with SOLID, KISS, YAGNI principles.

| Aspect | Decision | Rationale |
|--------|----------|-----------|
| Single repository | One repo for all | Simpler (KISS) |
| Phaser npm | Bundled in project | Better testing |
| 3 levels only | Not scalable | YAGNI; exactly needed |
| No persistence | Single session | YAGNI |
| Arcade physics | No custom engine | KISS; sufficient |
