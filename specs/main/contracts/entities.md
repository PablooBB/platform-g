# Entity Contracts

Formal API specifications for game entities: Player, Coin, and Enemy.

## Player Entity

### Class: `Player extends Phaser.Physics.Arcade.Sprite`

**Location**: `js/entities/Player.js`

### Constructor

```javascript
constructor(scene: Scene, x: number, y: number)
```

**Parameters**:
- `scene`: Phaser Scene context
- `x`: Initial X position (typically 100)
- `y`: Initial Y position (typically 480)

**Initialization**:
- Sets position to (x, y)
- Initializes lives to 2
- Initializes score to 0
- Sets isGrounded to false
- Sets isInvulnerable to false
- Enables physics (arcade)

### Properties

| Property | Type | Range | Mutable | Purpose |
|----------|------|-------|---------|---------|
| `x` | number | 0-800 | Yes | Horizontal position |
| `y` | number | 0-600 | Yes | Vertical position |
| `lives` | number | 0-2 | Yes | Health counter |
| `score` | number | 0-999 | Yes | Accumulated points |
| `isGrounded` | boolean | - | Yes | Standing on platform? |
| `isInvulnerable` | boolean | - | Yes | In invulnerability frame? |
| `body.velocity.x` | number | -200 to 200 | Yes | Horizontal velocity |
| `body.velocity.y` | number | -400 to 600 | Yes | Vertical velocity |
| `alpha` | number | 0.5-1.0 | Yes | Opacity (visual feedback) |
| `initialX` | number | 100 | No | Spawn X position |
| `initialY` | number | 480 | No | Spawn Y position |

### Methods

#### `jump(): void`

**Purpose**: Make player jump

**Preconditions**:
- `isGrounded === true`
- `lives > 0`

**Effect**:
- Sets `body.velocity.y = -400`
- Does nothing if not grounded (prevents mid-air jump)

**Postcondition**: Player moving upward with velocity -400 px/s

**Example**:
```javascript
player.jump();  // Player jumps if grounded
```

#### `takeDamage(): void`

**Purpose**: Inflict damage on player

**Effect**:
- Decrements `lives` by 1
- Sets `isInvulnerable = true`
- Sets `alpha = 0.5` (visual feedback)
- Schedules `isInvulnerable = false` after 1000ms
- Schedules `alpha = 1.0` after 1000ms

**Side Effects**:
- Triggers timer event (internal)
- Player becomes semi-transparent

**Postcondition**: 
- Lives reduced by 1 (unless already 0)
- Player invulnerable for exactly 1000ms
- No further damage taken during invulnerability

**Example**:
```javascript
player.takeDamage();  // Player loses 1 life
// After 1000ms: isInvulnerable becomes false
```

#### `respawn(): void`

**Purpose**: Reset player to spawn position

**Effect**:
- Resets position to `(initialX, initialY)` = (100, 480)
- Resets velocity to (0, 0)
- Sets `isGrounded = false`
- Does NOT reset lives or score

**Postcondition**: Player at spawn position, zero velocity, ready to play

**Example**:
```javascript
if (player.y > 600) {
  player.respawn();  // Player fell off world
}
```

#### `setGrounded(isGrounded: boolean): void`

**Purpose**: Update grounding state (called by CollisionManager)

**Parameters**:
- `isGrounded`: true if standing on platform, false otherwise

**Effect**:
- Updates internal `isGrounded` state
- No other side effects

**Postcondition**: `isGrounded` reflects current platform contact

**Example**:
```javascript
player.setGrounded(true);   // Player standing on platform
player.setGrounded(false);  // Player in air
```

---

## Coin Entity

### Class: `Coin extends Phaser.Physics.Arcade.Sprite`

**Location**: `js/entities/Coin.js`

### Constructor

```javascript
constructor(scene: Scene, x: number, y: number)
```

**Parameters**:
- `scene`: Phaser Scene context
- `x`: X position on platform
- `y`: Y position on platform

**Initialization**:
- Sets position to (x, y)
- Initializes `isCollected = false`
- Initializes `value = 10`
- Disables physics (coins don't move)

### Properties

| Property | Type | Range | Mutable | Purpose |
|----------|------|-------|---------|---------|
| `x` | number | 0-800 | No | Horizontal position |
| `y` | number | 0-600 | No | Vertical position |
| `isCollected` | boolean | - | Yes | Has player collected? |
| `value` | integer | 10 | No | Points awarded |

### Methods

#### `collect(): boolean`

**Purpose**: Collect coin, remove from game

**Precondition**: `isCollected === false`

**Effect**:
- Sets `isCollected = true`
- Calls `this.destroy()` to remove sprite
- Emits scene event `'coinCollected'` with new score

**Returns**: `true` if successfully collected, implicitly updates game state

**Postcondition**: Coin removed from world, score incremented

**Example**:
```javascript
coin.collect();  // Coin disappears, score +10
```

#### `isCollected(): boolean`

**Purpose**: Check if coin has been collected

**Returns**: Current `isCollected` state

**Side Effects**: None

**Example**:
```javascript
if (coin.isCollected()) {
  // Coin already taken
}
```

---

## Enemy Entity

### Class: `Enemy extends Phaser.Physics.Arcade.Sprite`

**Location**: `js/entities/Enemy.js`

### Constructor

```javascript
constructor(scene: Scene, x: number, y: number)
```

**Parameters**:
- `scene`: Phaser Scene context
- `x`: Starting X position (spawn point)
- `y`: Starting Y position (on platform)

**Initialization**:
- Sets position to (x, y)
- Stores spawn position: `spawnX = x`, `spawnY = y`
- Initializes `direction = random(-1 or +1)`
- Initializes `level = 1` (default)
- Enables physics (arcade)

### Properties

| Property | Type | Range | Mutable | Purpose |
|----------|------|-------|---------|---------|
| `x` | number | 0-800 | Yes | Horizontal position |
| `y` | number | 0-600 | Yes | Vertical position |
| `spawnX` | number | 0-800 | No | Patrol center X |
| `spawnY` | number | 0-600 | No | Spawn Y (platform level) |
| `direction` | number | -1, +1 | Yes | Current facing direction |
| `level` | number | 1-3 | Yes | Current game level |
| `body.velocity.x` | number | -speed to +speed | Yes | Horizontal velocity |
| `body.velocity.y` | number | 0 | No | Vertical velocity (static on platform) |

### Methods

#### `update(): void`

**Purpose**: Update enemy position (patrol behavior)

**Called**: Every frame (60 times per second)

**Effect**:
- Calculates current speed: `speed = 100 + (level * 20)`
- Sets `body.velocity.x = direction * speed`
- Checks patrol boundaries:
  - If `x < (spawnX - 80)`: sets `direction = +1` (bounce right)
  - If `x > (spawnX + 80)`: sets `direction = -1` (bounce left)
- Position updates automatically via physics engine

**Postcondition**: Enemy continues patrol in 160px range around spawn point

**Example**:
```javascript
// In GameScene.update()
enemy.update();  // Called for each enemy every frame
```

#### `setLevel(levelNumber: number): void`

**Purpose**: Set enemy difficulty level

**Parameters**:
- `levelNumber`: 1, 2, or 3

**Validation**:
- Must be integer between 1 and 3

**Effect**:
- Updates `level` property
- Next `update()` call uses new speed calculation

**Postcondition**: Enemy speed adjusted for new level

**Example**:
```javascript
enemy.setLevel(2);  // Enemy now moves at 120 px/s
```

#### `getSpeed(): number`

**Purpose**: Calculate current speed based on level

**Returns**: Speed in px/s

**Calculation**: `speed = 100 + (level * 20)`

**Side Effects**: None

**Example**:
```javascript
const speed = enemy.getSpeed();
console.log(speed);  // Level 1: 100, Level 2: 120, Level 3: 140
```

---

## Contract Validation

All entity contracts are validated by Jest tests:

- `Player.test.js`: 8 tests covering all Player methods
- `Coin.test.js`: 4 tests covering Coin collection
- `Enemy.test.js`: 6 tests covering patrol and speed

Run tests with:
```bash
npm test
```

All 69 tests must pass before deployment.
