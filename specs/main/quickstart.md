# Quickstart Guide: Platform-G

Get up and running with Platform-G in 5 minutes.

## Prerequisites

- Node.js 18+ and npm
- A modern web browser (Chrome, Firefox, Safari, or Edge)
- Git (for cloning/version control)

## Installation

### 1. Clone or Download Repository

```bash
cd platform-g
```

### 2. Install Dependencies

```bash
npm install
```

This installs:
- Phaser 3.55.2 (game engine, via npm)
- Jest 29.x (testing framework)
- Babel 7.x (ES6 transpilation)
- ESLint 9.x (code linting)
- Prettier 3.x (code formatting)
- http-server (dev server)

## Quick Start

### Running the Game

```bash
npm run dev
```

Then open your browser to:
```
http://localhost:8080
```

You should see:
1. **Main Menu** with "JUGAR" (Play) button
2. Click to enter **Level 1**
3. Use controls to play (see Controls below)

### Game Controls

| Control | Action |
|---------|--------|
| ← / → Arrow Keys | Move left/right |
| SPACE | Jump |
| Mouse | Click buttons in menus |

### Objective

1. Collect all **gold coins** on each level
2. Avoid or jump on **blue enemies**
3. Complete all 3 levels
4. Game over if you lose all lives (shown in top-left)

## Development Workflow

### Running Tests

**Run all tests**:
```bash
npm test
```

**Watch mode** (re-run on file changes):
```bash
npm run test:watch
```

**With coverage report**:
```bash
npm test -- --coverage
```

**Expected output**:
```
Test Suites: 10 passed, 10 total
Tests:       69 passed, 69 total
Coverage:    63.17%
```

### Linting & Formatting

**Check code quality**:
```bash
npm run lint
```

**Auto-fix issues**:
```bash
npm run lint:fix
```

**Format code**:
```bash
npm run format
```

**Expected output**: `0 errors, 0 warnings`

## Project Structure

```
platform-g/
├── js/
│   ├── scenes/           # Game scenes (menus, gameplay)
│   ├── entities/         # Player, Coin, Enemy classes
│   ├── managers/         # Input, Collision, Level, Audio, Effects
│   ├── utils/            # Constants and helpers
│   └── main.js           # Entry point
├── __tests__/            # Test files (69 tests total)
├── css/
│   └── style.css         # UI styling
├── index.html            # Game container
├── package.json          # Dependencies and scripts
└── specs/main/           # Documentation (plan, data-model, etc.)
```

## Game Mechanics

### Player

- **Movement**: 200 px/s max speed
- **Jump**: -400 px/s initial velocity (press SPACE)
- **Lives**: Start with 2 lives
- **Invulnerability**: 1 second after taking damage (half transparent)
- **Score**: +10 points per coin

### Coins

- **Location**: Placed on platforms
- **Collection**: Walk over coin to collect
- **Goal**: Collect all coins to complete level

### Enemies

- **Behavior**: Patrol left-right in a 160px range
- **Damage**: Deal 1 damage if you touch them from the side
- **Defeat**: Jump on them from above to eliminate
- **Speed**: Increases with level:
  - Level 1: 100 px/s
  - Level 2: 120 px/s
  - Level 3: 140 px/s

### Platforms

- **Static**: Cannot move
- **Grounding**: Stand on platforms to enable jumping
- **Design**: Each level has unique platform layout

## Levels

### Level 1: Introduction
- 5 platforms, 5 coins, 2 enemies
- Difficulty: Easy
- Time to complete: ~2-3 minutes

### Level 2: Intermediate
- 7 platforms, 8 coins, 3 enemies
- Difficulty: Medium
- Requires: Precise jumping, enemy avoidance
- Time to complete: ~3-4 minutes

### Level 3: Advanced
- 8 platforms, 10 coins, 4 enemies
- Difficulty: Hard
- Fast-moving enemies (140 px/s)
- Time to complete: ~4-5 minutes

## UI Elements

### HUD (Heads-Up Display)

Displayed in top bar during gameplay:

```
Vidas: 2          Score: 30         Level: 1
[Lives]           [Points]          [Current Level]
```

### Menus

- **Main Menu**: "JUGAR" to start
- **Level Complete**: Shows when all coins collected
  - Click "CONTINUAR" to proceed
- **Game Over**: Shows when lives reach 0
  - "REINTENTAR": Restart level
  - "MENÚ PRINCIPAL": Return to main menu

## Common Issues & Fixes

### "Module not found" error

```bash
npm install
npm install --save-dev jest @babel/core @babel/preset-env babel-jest
```

### Tests not running

```bash
npm run test -- --no-coverage
```

### Game not appearing

1. Check browser console (F12) for errors
2. Ensure http-server is running: `npm run dev`
3. Verify port 8080 is accessible

### Performance issues (low FPS)

- Close other browser tabs
- Disable browser extensions
- Try a different browser
- Check browser hardware acceleration (Settings → Advanced)

## Code Examples

### Adding a New Level

Edit `js/managers/LevelManager.js`:

```javascript
levelConfigs: {
  // ... existing levels
  4: {
    platformLayout: [
      { x: 0, y: 560, width: 800, height: 40 },  // Ground
      // Add more platforms...
    ],
    coinLocations: [
      { x: 100, y: 500 },
      // Add more coin positions...
    ],
    enemyLocations: [
      { x: 400, y: 515 },
      // Add more enemy positions...
    ]
  }
}
```

### Tuning Game Constants

Edit `js/utils/constants.js`:

```javascript
PLAYER_SPEED = 250          // Increase player speed
PLAYER_JUMP_VELOCITY = -500 // Jump higher
GRAVITY = 700               // Fall faster
ENEMY_BASE_SPEED = 120      // Faster enemies
```

### Adding Sound Effects

**AudioManager** is ready for audio files. Create `assets/sounds/` directory and reference:

```javascript
audioManager.playSoundEffect('coin')      // Coin collection
audioManager.playSoundEffect('damage')    // Player hit
audioManager.playSoundEffect('enemy')     // Enemy defeated
```

(Requires actual audio files in `assets/sounds/`)

## Next Steps

1. **Play the game**: `npm run dev` and complete all 3 levels
2. **Run tests**: `npm test` to verify everything works
3. **Explore code**: Check `js/entities/` and `js/managers/` to understand architecture
4. **Make changes**: Try modifying constants or level configs
5. **Read documentation**: See `specs/main/` for design docs

## Resources

- **Game Engine**: [Phaser Documentation](https://photonengine.com/en-US/Phaser)
- **Testing**: [Jest Documentation](https://jestjs.io/)
- **JavaScript**: [MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

## Support

- **Tests Failing**: Check `npm test` output for specific errors
- **Linting Errors**: Run `npm run lint` to see code quality issues
- **Game Issues**: Check browser console (F12 → Console tab)
- **Git Help**: See `.git/` for commit history

## Summary

| Command | Purpose |
|---------|---------|
| `npm install` | Setup dependencies |
| `npm run dev` | Start game (http://localhost:8080) |
| `npm test` | Run all 69 tests |
| `npm run lint` | Check code quality |
| `npm run format` | Auto-format code |

**Happy gaming!** 🎮
