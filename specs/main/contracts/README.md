# Platform-G Game API Contracts

This directory contains the formal API specifications for Platform-G game interfaces.

## Files

- `entities.md` - Entity class contracts (Player, Coin, Enemy)
- `managers.md` - Manager class contracts (Input, Collision, Level, Audio, Particles)
- `events.md` - Event emission contracts (game state changes)
- `scenes.md` - Scene lifecycle contracts

## Overview

All game functionality is exposed through well-defined interfaces:

### Entity Contracts
- `Player`: Movement, jumping, damage, respawn
- `Coin`: Collection, value
- `Enemy`: Patrol, speed scaling

### Manager Contracts
- `InputManager`: Keyboard input → Player commands
- `CollisionManager`: Physics detection → Game state
- `LevelManager`: Level configuration → Entity creation
- `AudioManager`: Events → Sound playback
- `ParticleEffectsManager`: Events → Visual effects

### Event Contracts
- `coinCollected`: Fired when coin collected
- `playerDamaged`: Fired when player takes damage
- `levelComplete`: Fired when all coins collected
- `gameOver`: Fired when lives reach 0

### Scene Contracts
- `create()`: Initialization
- `update()`: Per-frame game loop
- `shutdown()`: Cleanup on scene end

## Reference

See individual `.md` files for detailed API specifications with:
- Method signatures
- Parameter types and validation
- Return values
- Side effects
- Error handling

All contracts are tested by Jest test suites in `__tests__/`.
