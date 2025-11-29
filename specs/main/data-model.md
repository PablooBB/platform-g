# Data Model: Platform-G Game Entities

**Project**: Platform-G - 2D Platformer  
**Version**: 1.0  
**Date**: 2025-11-29

## Entity Overview

Platform-G uses a simple entity-component model based on Phaser's physics and graphics systems. All entities are game objects with position, velocity, and visual representation.

---

## 1. Player Entity

### Attributes

| Attribute | Type | Range | Notes |
|-----------|------|-------|-------|
| `x` | number | 0-800 | Horizontal position (canvas pixels) |
| `y` | number | 0-600 | Vertical position (canvas pixels) |
| `body.velocity.x` | number | -200 to +200 | Horizontal velocity (px/s) |
| `body.velocity.y` | number | -400 to +600 | Vertical velocity (px/s, negative = up) |
| `lives` | integer | 0-2 | Player health counter |
| `score` | integer | 0-999 | Points accumulated |
| `isGrounded` | boolean | true/false | True if standing on platform |
| `isInvulnerable` | boolean | true/false | True during 1000ms invulnerability frame |
| `alpha` | number | 0.5-1.0 | Opacity (0.5 when invulnerable) |

### Properties

```javascript
class Player extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x, y) {
    // Position: (100, 480) - spawn on first platform
    // Size: 32x32 pixels
    // Physics: collides with world bounds, arcade physics
  }
}
```

### Methods

| Method | Parameters | Returns | Effect |
|--------|-----------|---------|--------|
| `jump()` | none | void | Sets `velocity.y = -400`, only if `isGrounded === true` |
| `takeDamage()` | none | void | Decrements `lives`, sets `isInvulnerable = true` for 1000ms, `alpha = 0.5` |
| `respawn()` | none | void | Resets position to (100, 480), removes invulnerability |
| `setGrounded(bool)` | boolean | void | Updates `isGrounded` state |

### Validation Rules

- Lives cannot go below 0
- Lives cannot exceed 2 (initial value)
- Score only increases (never decreases)
- Player cannot jump if not grounded
- Invulnerability duration: exactly 1000ms
- Player cannot move faster than ±200 px/s horizontally

### State Transitions

```
Idle (grounded)
  ├─ Input left/right → Moving (grounded)
  ├─ Input space → Jumping (airborne)
  └─ Collision with enemy → Damaged (if not invulnerable)

Moving (grounded)
  ├─ No input → Idle
  ├─ Input space → Jumping
  └─ Leave platform → Falling

Jumping (airborne)
  ├─ Land on platform → Idle/Moving
  ├─ Fall off world → Respawning
  └─ Collision with enemy → Damaged

Invulnerable (any state)
  └─ After 1000ms → Normal state
```

---

## 2. Coin Entity

### Attributes

| Attribute | Type | Range | Notes |
|-----------|------|-------|-------|
| `x` | number | 0-800 | Horizontal position |
| `y` | number | 0-600 | Vertical position |
| `isCollected` | boolean | true/false | Destroyed when true |
| `value` | integer | 10 | Points awarded on collection |

### Properties

```javascript
class Coin extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x, y) {
    // Size: 16x16 pixels
    // Physics: static (no velocity)
    // Visual: gold/yellow color
  }
}
```

### Methods

| Method | Parameters | Returns | Effect |
|--------|-----------|---------|--------|
| `collect()` | none | boolean | Sets `isCollected = true`, calls `destroy()`, returns true |
| `isCollected()` | none | boolean | Returns current `isCollected` state |

### Validation Rules

- Only one coin per unique position
- Value is always 10 points
- Cannot be collected twice
- Only destroyed after collection

### Lifecycle

```
Placed on level
  ├─ Waiting for player contact (can exist indefinitely)
  └─ Player touches coin → Collected → Destroyed

Level completion condition: All coins collected
```

---

## 3. Enemy Entity

### Attributes

| Attribute | Type | Range | Notes |
|-----------|------|-------|-------|
| `x` | number | 0-800 | Horizontal position |
| `y` | number | 0-600 | Vertical position |
| `body.velocity.x` | number | -speed to +speed | Horizontal velocity (px/s) |
| `body.velocity.y` | number | 0 (on platform) | Vertical velocity |
| `spawnX` | number | 0-800 | Original spawn position (for patrol) |
| `spawnY` | number | 0-600 | Original spawn position |
| `direction` | number | -1 or +1 | Movement direction (+1 = right, -1 = left) |
| `level` | integer | 1-3 | Current level (affects speed) |

### Properties

```javascript
class Enemy extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x, y) {
    // Size: 32x32 pixels
    // Physics: arcade physics with velocity
    // Visual: blue color
    // Behavior: patrol with bounce
  }
}
```

### Methods

| Method | Parameters | Returns | Effect |
|--------|-----------|---------|--------|
| `update()` | none | void | Updates position based on patrol logic; bounces at ±80px from spawn |
| `setLevel(levelNum)` | integer 1-3 | void | Updates `level`, affects speed via manager |
| `getSpeed()` | none | number | Returns calculated speed for current level |

### Speed Calculation

```
speed = BASE_SPEED + (LEVEL * INCREMENT)
      = 100 + (level * 20)
      
Level 1: 100 px/s
Level 2: 120 px/s
Level 3: 140 px/s
```

### Validation Rules

- Level must be 1, 2, or 3
- Speed cannot be negative
- Patrol range is ±80px from spawn X
- Direction must be -1 or +1
- Bounce occurs at patrol boundaries

### Behavior: Patrol

```
Initial state: direction = random (-1 or +1)

Each frame:
  x += velocity.x  (velocity = direction * speed)
  
  if x < (spawnX - 80):  // Left boundary
    direction = +1       // Face right
  elif x > (spawnX + 80): // Right boundary
    direction = -1       // Face left

Result: Continuous left-right movement in 160px range
```

### Collision Behavior

**From above (player jumps on enemy)**:
- Enemy: destroyed
- Player: bounce upward (game handles via CollisionManager)
- Score: no change (defeat ≠ score)

**From side (player runs into enemy)**:
- Player: takes 1 damage, invulnerable for 1000ms
- Enemy: continues patrol (unaffected)

---

## 4. Level Configuration

### Data Structure

```javascript
const levelConfigs = {
  1: {
    platformLayout: [
      { x: 0, y: 560, width: 800, height: 40 },   // Ground
      { x: 150, y: 450, width: 150, height: 20 },
      { x: 500, y: 450, width: 150, height: 20 },
      // ... additional platforms
    ],
    coinLocations: [
      { x: 225, y: 400 },
      { x: 575, y: 400 },
      // ... 5 coins total
    ],
    enemyLocations: [
      { x: 300, y: 415 },
      { x: 600, y: 415 },
      // ... 2 enemies total
    ]
  },
  // Levels 2, 3 follow same structure
};
```

### Level Progression Rules

| Level | Platforms | Coins | Enemies | Enemy Speed | Notes |
|-------|-----------|-------|---------|-------------|-------|
| 1 | 5 | 5 | 2 | 100 px/s | Introduction, basic patterns |
| 2 | 7 | 8 | 3 | 120 px/s | Intermediate, more enemies |
| 3 | 8 | 10 | 4 | 140 px/s | Advanced, challenging pace |

### Level Completion

**Win Condition**: All coins collected  
**Loss Condition**: Lives reach 0  
**Time Limit**: None (infinite play allowed)

### Level Transitions

```
Level N complete
  └─ Display LevelCompleteScene (show score, level number)
     └─ Player clicks "Continue"
        └─ Load Level N+1
        └─ Reset player lives (no carryover)
        └─ Reset score (displayed for reference only)

After Level 3
  └─ Display GameOverScene (congratulations, show final score)
  └─ Return to MainMenuScene
```

---

## 5. Relationship Diagram

```
GameScene (orchestrator)
  ├── Player (1:1)
  │   └── Lives, Score, Position, Velocity
  │
  ├── Coins (1:many)
  │   └── Positions, Collection Status
  │
  ├── Enemies (1:many)
  │   └── Positions, Patrol Patterns, Speed
  │
  ├── Platforms (1:many, static)
  │   └── Positions, Dimensions
  │
  └── Managers (cross-cutting concerns)
      ├── InputManager → Player (commands)
      ├── CollisionManager → Player + Coins + Enemies (detection)
      ├── LevelManager → Platforms + Coins + Enemies (configuration)
      ├── AudioManager → Events (sound triggers)
      └── ParticleEffectsManager → Collisions (visual effects)
```

---

## 6. Type Definitions

```javascript
// Phaser-based, no TypeScript, but conceptual:

type Player = Phaser.Physics.Arcade.Sprite & {
  lives: number,
  score: number,
  isGrounded: boolean,
  isInvulnerable: boolean,
  jump(): void,
  takeDamage(): void,
  respawn(): void,
  setGrounded(bool): void
}

type Coin = Phaser.Physics.Arcade.Sprite & {
  isCollected: boolean,
  value: number,
  collect(): boolean,
  isCollected(): boolean
}

type Enemy = Phaser.Physics.Arcade.Sprite & {
  spawnX: number,
  spawnY: number,
  direction: number,
  level: number,
  update(): void,
  setLevel(number): void,
  getSpeed(): number
}

type Level = {
  platformLayout: Array<{x, y, width, height}>,
  coinLocations: Array<{x, y}>,
  enemyLocations: Array<{x, y}>
}
```

---

## 7. Invariants (Always True)

1. **Player lives**: `0 <= player.lives <= 2`
2. **Player score**: `player.score >= 0` (monotonically increasing)
3. **Coin count**: `coins.count <= totalCoinsPerLevel` (1-15)
4. **Enemy speed**: `speed = 100 + (level * 20)` where `level ∈ [1,3]`
5. **Level number**: `currentLevel ∈ [1,3]`
6. **Collected coins**: `collectedCount <= totalCount`
7. **Invulnerability**: Either `isInvulnerable === false` OR timer is running

---

## 8. Testing Strategy

Each entity is tested independently:

- **Player.test.js**: Movement, jumping, damage, lives, respawn
- **Coin.test.js**: Collection, destruction, value
- **Enemy.test.js**: Patrol, speed calculation, level assignment
- **LevelManager.test.js**: Platform/coin/enemy creation, progression

All interactions tested in **CollisionManager** and **GameScene** integration tests.
