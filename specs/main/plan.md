# Implementation Plan: Platform-G (Main Feature)

**Branch**: `feature/platform-g-main` | **Date**: 2025-11-29 | **Spec**: `specs/main/spec.md`
**Input**: Clarified feature specification from `/specs/main/spec.md`

## Summary

Deliver a 2D platformer (3 levels) with player movement/jump, coins, enemies, HUD, audio/effects. Implement using Phaser 3.55.2 with Arcade physics. Enforce TDD and coverage gates for critical logic.

## Technical Context

**Language/Version**: JavaScript (ES6+), Node.js 18+  
**Primary Dependencies**: Phaser 3.55.2, Jest 29.x, ESLint 9.x, Prettier 3.x  
**Storage**: N/A (JSON level files only)  
**Testing**: Jest + jsdom  
**Target Platform**: Web (HTML5 Canvas)  
**Project Type**: Single-page web game  
**Performance Goals**: ≥60 FPS; startup memory <50MB; sustained memory <50MB at 2 and 5 minutes  
**Constraints**: Canvas 800x600; Arcade physics; no global mutable state outside `utils/constants.js`  
**Scale/Scope**: 3 levels; ~99 tests; assets PNG/MP3/WAV

## Constitution Check

Gates (must pass):
- Test-First Development: tests precede implementation per tasks (Phase 3–7)
- Coverage: ≥80% for critical modules (CollisionManager ≥85%, Player ≥80%, LevelManager ≥80%, scoring ≥80%)
- Simplicity/Maintainability: module boundaries respected; functions ≤30 lines; classes ≤200 lines
- Quality: ESLint clean; ≥60 FPS; accessibility (keyboard controls; WCAG AA contrast)

## Project Structure

### Documentation

```text
specs/main/
├── plan.md
├── data-model.md
├── quickstart.md
├── contracts/
└── tasks.md
```

### Source Code

```text
js/
├── entities/
│   ├── Player.js
│   ├── Coin.js
│   └── Enemy.js
├── managers/
│   ├── InputManager.js
│   ├── CollisionManager.js
│   ├── LevelManager.js
│   ├── AudioManager.js
│   └── ParticleEffectsManager.js
├── scenes/
│   ├── BootScene.js
│   ├── MainMenuScene.js
│   ├── GameScene.js
│   ├── GameOverScene.js
│   └── LevelCompleteScene.js
└── utils/
    ├── constants.js
    └── helpers.js

levels/
assets/
__tests__/
```

**Structure Decision**: Web single-project with entities/managers/scenes/utils per clarified architecture.

## Phases

- Phase 1–2: Setup/Foundation (sequential)
- Phase 3–7: User Stories US-001..US-005 (parallel after Phase 2)
- Phase 8: Polish & gates (performance, lint, coverage, docs)

## Testing and Gates

- TDD: Each implementation task has a preceding test task (see `specs/main/tasks.md`)
- Coverage gate: run `jest --coverage`; enforce thresholds per constitution
- Performance gate: confirm ≥60 FPS under normal gameplay and ≤500ms effects
- Accessibility gate: keyboard controls; text contrast WCAG AA

## Risks & Mitigations

- Physics edge cases: prioritize `blocked.down` before `touching.down` to avoid race conditions (documented in spec)
- Small platforms: validate/auto-expand to ensure safe zones; patrol margins 16px each side
- Audio availability: degrade gracefully if assets missing; no crashes

## Handoff

Build with `npm run build` (if applicable); run tests with `npm test`; lint with `npm run lint`; start dev with `npm start`.
