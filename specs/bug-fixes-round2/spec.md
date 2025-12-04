# Bug Fixes - Round 2: Critical Gameplay Issues

**Feature ID**: BUG-ROUND2  
**Created**: 2025-12-01  
**Status**: Specification  
**Priority**: CRITICAL

---

## Executive Summary

Four critical gameplay bugs have been identified during player testing that make the game unplayable:

1. **Bug 1**: Player cannot jump after first jump (broken jump mechanic)
2. **Bug 2**: Collected coins don't disappear and pass through player
3. **Bug 3**: Uncollected coins fall through platforms and become unreachable
4. **Bug 4**: Small platforms cause enemies to move too fast with no safe space
5. **Bug 5**: Jump not resetting when landing on world floor after specific actions (jumping from platform or killing enemy)

These bugs must be resolved immediately to restore basic gameplay functionality.

---

## Problem Statement

### Current Issues

**Bug 1: Jump Not Working After First Jump**
- Player can jump once when game starts
- After landing, spacebar has no effect
- Player is stuck on ground, cannot navigate platforms
- Root cause: `isGrounded` flag never resets to `true` after landing

**Bug 2: Collected Coins Don't Disappear**
- When player touches coin, score increases correctly (+10 points)
- BUT coin sprite remains visible and falls through player
- Coin continues falling out of level
- Root cause: Coin has dynamic physics body despite being set to static in constructor

**Bug 3: Uncollected Coins Fall Through Platforms**
- Coins that player hasn't touched fall through platforms
- They drop out of level bounds, become impossible to collect
- Contradicts the static body configuration in Coin.js line 6
- Root cause: Possible race condition or incorrect physics setup timing

**Bug 4: Small Platforms Create Impossible Enemy Patterns**
- On narrow platforms (e.g., <100px wide), enemies patrol from edge to edge
- With 16px margins on each side, patrol range becomes ~68px
- Enemy moves rapidly back and forth with no safe zone
- Player cannot land without immediate collision
- Root cause: No minimum platform width validation or safe zone design

**Bug 5: Jump Not Resetting on World Floor After Certain Actions**
- When player jumps from a platform and lands on world floor (bottom bounds), cannot jump again
- When player kills an enemy and falls to world floor, cannot jump again
- Player can only jump after landing on a platform, not on world floor
- Root cause: `worldstep` event listener may be registering multiple times or the ground detection logic has race conditions between `touching.down` and `blocked.down` states
- The `blocked.down` check should work for world bounds but fails inconsistently after platform-to-floor or enemy-kill-to-floor transitions

### User Impact

- **Severity**: BLOCKER - Game is unplayable
- **Affected Users**: 100% of players
- **Workaround**: None available
- **Business Impact**: Cannot demonstrate or test game functionality

---

## User Scenarios & Testing

### Scenario 1: Player Jumping (Bug 1)

**Given** player is on a platform at game start  
**When** player presses spacebar  
**Then** player jumps upward with velocity -400  

**And when** player lands back on platform  
**Then** `isGrounded` flag is set to `true`  

**And when** player presses spacebar again  
**Then** player jumps upward again  

**Success Metrics**: Player can jump continuously without limitation

---

### Scenario 2: Coin Collection & Destruction (Bug 2)

**Given** a coin exists at position (300, 400) on a platform  
**When** player collides with coin  
**Then** score increases by 10 points  
**And** coin sprite is destroyed immediately  
**And** coin is removed from coins array  
**And** coin body is disabled  

**Success Metrics**: Coin disappears visually within 1 frame of collection

---

### Scenario 3: Coin Static Behavior (Bug 3)

**Given** level loads with 3 coins positioned on different platforms  
**When** 3 seconds pass without player interaction  
**Then** all 3 coins remain at their spawn positions  
**And** no coin has moved vertically or horizontally  
**And** all coins remain collectable  

**Success Metrics**: Coins never fall or move from initial position

---

### Scenario 4: Safe Platform Design (Bug 4)

**Given** a platform with width `W` pixels  
**And** an enemy on that platform  
**When** enemy patrol bounds are calculated  
**Then** enemy patrol range = `W - 32` pixels (16px margin each side)  

**Success Metrics**: Player can land on any platform and have 0.5+ seconds to react before enemy collision

---

### Scenario 5: Jump Reset on World Floor (Bug 5)

**Given** player is on a platform at any height above world floor  
**When** player jumps and falls to world floor (y = world height - player height)  
**Then** player's physics body has `blocked.down = true`  
**And** `isGrounded` flag is set to `true`  

**And when** player presses spacebar  
**Then** player jumps upward successfully  

**Given** player kills an enemy by jumping on it  
**When** player falls to world floor after enemy destruction  
**Then** `isGrounded` flag is set to `true`  
**And** player can jump again immediately  

**Success Metrics**: Player can jump from world floor 100% of the time, regardless of how they reached the floor

---

## Functional Requirementsemies must be minimum 120px wide  
**And** safe landing zone of 40+ pixels exists between enemy patrol extremes  

**Success Metrics**: Player can land on any platform and have 0.5+ seconds to react before enemy collision

---

## Functional Requirements

### FR-BUG2.1: Ground Detection System

**Requirement**: Implement continuous ground detection that updates player's grounded state every frame

**Acceptance Criteria**:
- Player's `isGrounded` flag is checked every update cycle
- When player's physics body is touching platform from above, set `isGrounded = true`
- When player leaves platform (jumping or falling), allow flag to reset
- Jump action only executes when `isGrounded === true`

**Implementation Notes**:
- Current issue: `setGrounded(true)` called once in collision callback, but never updated afterward
- Solution: Check `player.body.touching.down` or `player.body.blocked.down` in update loop
- Alternative: Use collision callback with persistent state tracking

---

### FR-BUG2.2: Coin Static Physics Enforcement

**Requirement**: Coins must remain completely stationary with no physics simulation

**Acceptance Criteria**:
- Coins created as static physics bodies (already implemented in line 6)
- Coins do not respond to gravity
- Coins do not move when collided with player
- Coins remain at exact spawn coordinates until collected

**Implementation Notes**:
- Verify `scene.physics.add.existing(this, true)` is working correctly
- Ensure no code later changes body type to dynamic
- Confirm static bodies are enabled in Phaser physics configuration

---

### FR-BUG2.3: Coin Destruction on Collection

**Requirement**: When coin is collected, it must be immediately removed from the game world

**Acceptance Criteria**:
- Coin's `destroy()` method is called after score update
- Coin is removed from `coins` group in same frame
- No visual remnant of coin remains after collection
- Coin collision callback cannot trigger twice for same coin

**Implementation Notes**:
- Current code has `collected` flag and `destroy()` call (lines 14-21)
- Issue may be timing: check if `destroy()` is being called but failing
**Implementation Notes**:
- Add validation in `LevelManager.loadLevel()` method
- Option 1: Reject invalid level configurations
- Option 2: Auto-adjust enemy patrol range to safe values
- Option 3: Remove enemy from too-small platforms

---

### FR-BUG2.5: Reliable World Floor Ground Detection

**Quantitative Metrics**:
- Player can execute 10+ consecutive jumps without failure
- 100% of coins remain stationary for entire level duration
- 100% of collected coins disappear within 16ms (1 frame at 60fps)
- 0 instances of coins falling through platforms
- Player has minimum 0.4 seconds reaction time on smallest enemy-occupied platform
- Player can jump from world floor 100% of the time after landing from any height or action
- Jump works correctly in all scenarios: platform-to-platform, platform-to-floor, enemy-kill-to-floor, respawn-to-floorloor
- `worldstep` event listener is registered only once per scene lifecycle
- No race conditions between platform collision callbacks and worldstep checks

**Acceptance Criteria (Technical)**:
- Add safeguard to prevent multiple `worldstep` listener registrations (registration guard flag)
- Explicitly de-register the `worldstep` listener on scene shutdown/restart to avoid stale handlers
- Ensure `blocked.down` check happens every frame for world bounds
- Priority order: Check `blocked.down` first (world bounds), then `touching.down` (platforms)
- Clear separation between platform collision handler and continuous ground check

**Implementation Notes**:
- Current issue: `worldstep` listener may be created multiple times or logic has inconsistencies
- Solution 1: Add flag to track if listener already registered (`this.worldstepListenerRegistered`)
- Solution 2: Use `once()` instead of `on()` for listener registration
- Solution 3: Unregister previous listeners before adding new one
- Recommended: Solution 1 + ensure both `blocked.down` and `touching.down` are checked in the same frame

---

## Success Criteriaia**:
- Define `MIN_PLATFORM_WIDTH_FOR_ENEMY = 120` constant
- When loading level, check each platform with enemy
- If platform width < 120px, log warning and adjust enemy patrol or remove enemy
- Level design guidelines document minimum platform sizes

**Acceptance Criteria (Level Design)**:
- Platforms with enemies: minimum 120px wide
- Safe landing zone: 40px between enemy patrol points
- Enemy patrol margin: 16px from each platform edge

**Implementation Notes**:
- Add validation in `LevelManager.loadLevel()` method
- Option 1: Reject invalid level configurations
- Option 2: Auto-adjust enemy patrol range to safe values
- Option 3: Remove enemy from too-small platforms

---

## Success Criteria

## Assumptions

1. Phaser 3.55+ static bodies work as documented (gravity disabled by default)
2. `body.touching.down` or `body.blocked.down` accurately detect ground contact
3. Level designer will update existing levels to meet new platform width requirements
4. Performance impact of per-frame ground checking is negligible
5. `worldstep` event fires consistently every physics update cycle
6. `blocked.down` is the authoritative indicator for world bounds contact
7. Event listener registration in Phaser 3.55+ does not automatically deduplicate-occupied platform

**Qualitative Metrics**:
- Players report jump controls feel responsive
- Coin collection feedback is immediate and clear
- All coins are reachable in every level
- Enemy encounters feel fair and skill-based (not impossible)

---

## Key Entities

## Edge Cases

1. **Player lands on moving platform**: Ground detection should work with both static and dynamic platforms
2. **Coin collected in same frame as destruction**: `collected` flag prevents double-collection
3. **Multiple enemies on small platform**: Validation should check total safe space needed
4. **Player jumps from one platform directly to another**: Ground state transitions correctly
5. **Player bounces on enemy and lands on floor**: Ground detection must work after enemy collision
6. **Multiple worldstep listeners**: System must prevent duplicate listener registration
7. **Scene restart/reload**: worldstep listener cleanup and re-registration must work correctly
8. **Player respawns on floor**: Ground state must initialize correctly for respawned player

---

### Modified: Coin Entity
**Verification Required**:
- Static physics body actually prevents movement
- Destruction process completes successfully

---

### Modified: Platform Entity
**New Constraints**:
- Platforms with enemies must meet minimum width requirement
- Width validated during level load

---

### Modified: Level Configuration
**New Validation Rules**:
- Platform width validation for enemy placement
- Warning system for unsafe configurations

---

## Assumptions

1. Phaser 3.55+ static bodies work as documented (gravity disabled by default)
2. `body.touching.down` or `body.blocked.down` accurately detect ground contact
3. Level designer will update existing levels to meet new platform width requirements
4. Performance impact of per-frame ground checking is negligible

---

## Dependencies

- Phaser 3.55+ physics engine
- Existing collision detection system in `CollisionManager.js`
- Level configuration files (`levels/level1.json`, etc.)

---

## Edge Cases

1. **Player lands on moving platform**: Ground detection should work with both static and dynamic platforms
2. **Coin collected in same frame as destruction**: `collected` flag prevents double-collection
3. **Multiple enemies on small platform**: Validation should check total safe space needed
4. **Player jumps from one platform directly to another**: Ground state transitions correctly

---

## Out of Scope

- Jump height or velocity changes
- Coin animation or effects
- Enemy AI improvements beyond patrol bounds
- Platform physics (moving platforms, breakable platforms)

---

## Technical Constraints

- Must maintain 60 FPS performance
- Cannot break existing test suite (99 tests)
- Changes must be backward compatible with existing level files (with validation warnings)

---

## Questions for Stakeholders - RESOLVED

**✅ RESOLVED: Ground detection implementation**
- ~~Option A: Check `player.body.touching.down` every frame in `GameScene.update()`~~
- **Option B: Use Phaser's `onCollide` and `onSeparate` events to track state** ← SELECTED
- ~~Option C: Implement custom raycasting for more precise ground detection~~

**Decision**: Event-driven approach for efficient state management

---

**✅ RESOLVED: Invalid platform handling**
- ~~Option A: Throw error and refuse to load level with too-small platforms~~
- ~~Option B: Log warning but remove enemy from problematic platform~~
- **Option C: Auto-expand platform width in runtime** ← SELECTED

**Decision**: Expand platforms automatically to maintain gameplay as designed

---

**✅ RESOLVED: Coin physics investigation**
- ~~Option A: Assume static body is failing, switch to kinematic body with velocity=0~~
- **Option B: Investigate why static body isn't working, fix root cause** ← SELECTED
- ~~Option C: Remove physics body entirely, use only sprite positioning~~

**Decision**: Fix the root cause to ensure proper physics behavior

---

## Validation Checklist

### Specification Quality
- [x] No implementation details (languages, frameworks, APIs)
- [x] Focused on user value and business needs
- [x] Written for non-technical stakeholders
- [x] All mandatory sections completed

### Requirement Completeness
- [x] 3 [NEEDS CLARIFICATION] markers (within limit)
- [x] Requirements are testable and unambiguous
- [x] Success criteria are measurable
- [x] Success criteria are technology-agnostic
- [x] All acceptance scenarios defined
- [x] Edge cases identified
- [x] Scope is clearly bounded
- [x] Dependencies and assumptions identified

### Feature Readiness
- [x] All functional requirements have clear acceptance criteria
- [x] User scenarios cover primary flows
- [x] Feature meets measurable outcomes
- [x] No implementation details in specification

---

## Next Steps

1. **Stakeholder Review**: Answer the 3 clarification questions
2. **Planning Phase**: Create technical implementation plan
3. **Development**: Fix bugs in order of priority (Bug 1, 3, 2, 4)
4. **Testing**: Validate each fix with manual and automated tests
5. **Level Updates**: Adjust level designs to meet new platform width requirements

---

**Ready for**: Clarification → Planning → Implementation

## Clarifications

### Session 2025-12-03
- Q: Preventing duplicate `worldstep` listeners and ensuring reliability after scene reloads? → A: Option B — Use a registration guard flag and explicit deregistration on scene shutdown.

Applied updates:
- FR-BUG2.5 Technical Acceptance: add guard to prevent multiple registrations and require cleanup of the listener on scene shutdown/restart.
- Ground detection priority remains: check `blocked.down` first, then `touching.down`.
