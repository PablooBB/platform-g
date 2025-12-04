# Platform-G: Feature Specification

**Project**: Platform-G - 2D Platformer: Coin Collector  
**Version**: 1.0  
**Date**: 2025-11-29  
**Status**: Approved for Implementation  
**Target Platform**: Web Browser (HTML5 Canvas, Phaser 3.55+)

---

## Overview

Platform-G is a 2D side-scrolling platformer game where players navigate three increasingly difficult levels collecting coins while avoiding or defeating enemies. The game features a single playable character with movement, jumping, and damage mechanics, progressing through three distinct level maps with escalating difficulty.

**Primary Audience**: Casual players (all ages)  
**Gameplay Duration**: 8-12 minutes per complete playthrough (3 levels)  
**Platform**: Desktop web browsers (Chrome, Firefox, Safari, Edge)

---

## Clarifications

### Session 2025-11-29

- Q: Observability & Debugging Strategy → A: Console logging for errors/lifecycle only (dev-friendly, production-safe)
- Q: Level Data Structure Format → A: Flat arrays structure (`{platforms: [], coins: [], enemies: []}`) - simple and flexible
- Q: Test Automation & Validation Strategy → A: Jest + jsdom for unit/integration tests, manual validation only
- Q: Enemy Collision Detection Method → A: Physics-based collision for lateral damage, overlap detection for top-down defeat (dual detection)
- Q: HUD Visual Positioning & Safe Area Constraints → A: Fixed pixel coordinates with 10px margins (Lives: x=10, Score: x=400, Level: x=790)

---

## Functional Requirements

### RF-001: Player Movement
**Priority**: MUST  
**Description**: Player sprite can move left and right across the game canvas using arrow keys  
**Constraints**:
- Maximum horizontal velocity: ±200 pixels/second
- Acceleration/deceleration must be smooth (no instant speed changes)
- Player must not move beyond canvas boundaries (x: 0-800)
- Movement input should be responsive (frame-by-frame processing)

**Acceptance Criteria**:
- Left arrow key moves player left at up to 200 px/s
- Right arrow key moves player right at up to 200 px/s
- No input stops horizontal movement within 1 frame
- Player does not exit canvas on left or right edges

---

### RF-002: Jump Mechanic
**Priority**: MUST  
**Description**: Player can jump when standing on platforms using SPACE key  
**Constraints**:
- Jump velocity: -400 pixels/second (upward)
- Gravity: 600 pixels/second² (downward acceleration)
- Can only jump when grounded (standing on platform or initial ground)
- Cannot jump mid-air (no double-jump)
- Jump must reach consistent height (~200 pixels from platform)

**Acceptance Criteria**:
- SPACE key triggers jump only when player is grounded
- Jump height is consistent and reaches ~200px above platform
- Player cannot jump while airborne
- Jump combines with gravity for natural arc

---

### RF-003: Gravity & Physics
**Priority**: MUST  
**Description**: Player subject to gravity that pulls toward bottom of screen  
**Constraints**:
- Gravity constant: 600 px/s²
- Applies when player not grounded on platform
- Player accelerates downward until platform collision
- World wrap: Player falls off bottom → respawn

**Acceptance Criteria**:
- Player falls when no platform below
- Falling acceleration is consistent (600 px/s²)
- Player respawns when falling off world (y > 600)

---

### RF-004: Lives System
**Priority**: MUST  
**Description**: Player starts with 2 lives; taking damage reduces lives  
**Constraints**:
- Initial lives: 2
- Minimum lives: 0
- Cannot exceed 2 lives (no recovery items)
- Game over when lives reach 0

**Acceptance Criteria**:
- Player starts each level with 2 lives
- Lives displayed in HUD (top-left corner)
- Taking damage decreases lives by 1
- Game over triggered when lives = 0

---

### RF-005: Invulnerability Frames
**Priority**: MUST  
**Description**: After taking damage, player becomes invulnerable for 1 second  
**Constraints**:
- Invulnerability duration: exactly 1000 milliseconds
- Visual feedback: player becomes semi-transparent (alpha = 0.5)
- No damage taken during invulnerability period
- Timer resets if additional damage taken while invulnerable

**Acceptance Criteria**:
- After damage, player alpha = 0.5 for 1 second
- No additional damage can be taken for 1 second
- After 1 second, player returns to alpha = 1.0
- Visual feedback is clear to player

---

### RF-006: Player Respawn
**Priority**: MUST  
**Description**: Player respawns at initial position when falling off world  
**Constraints**:
- Respawn position: (100, 480) - on first platform
- Lives preserved on respawn
- Score preserved on respawn
- Invulnerability reset on respawn

**Acceptance Criteria**:
- Falling below y=600 triggers respawn
- Player reappears at (100, 480)
- Lives and score unchanged
- Player can immediately move/jump after respawn
 - Invulnerability state is cleared on respawn; player alpha is restored to 1.0
 - Respawn does not grant invulnerability by default (unless explicitly specified by a game rule)
 - Grounding state initializes correctly after respawn: `blocked.down` or `touching.down` evaluated first frame; `isGrounded` reflects true surface contact

---

### RF-007: Coin Entity
**Priority**: MUST  
**Description**: Coins are collectible items placed on platforms  
**Constraints**:
- Coin size: 16x16 pixels
- Coin value: 10 points
- Static (non-moving) objects
- Collision with player = collection
- **Coins MUST be initialized on solid platforms only** (never mid-air or empty space)

**Acceptance Criteria**:
- Coins visible on platforms at specified positions
- Coin is 16x16 pixels, gold/yellow color
- No physics (static objects)
- Coins remain on platform until collected
- Every coin spawn position must be on a valid platform surface
- No coins spawn in mid-air or empty space

---

### RF-008: Coin Collection
**Priority**: MUST  
**Description**: Player collects coins by walking over them; score increases  
**Constraints**:
- Collection is automatic (no input required)
- Collected coin disappears immediately
- Score increases by 10 per coin
- Collection triggers sound effect and visual effect

**Acceptance Criteria**:
- Walking over coin collects it automatically
- Coin disappears after collection
- Score increases by exactly 10
- Collection is counted for level completion

---

### RF-009: Level Completion Condition
**Priority**: MUST  
**Description**: Level completes when all coins are collected  
**Constraints**:
- All coins on level must be collected
- Enemies do not affect completion
- Completion triggers level complete scene
- Score is preserved for level complete display

**Acceptance Criteria**:
- Collecting final coin triggers completion
- Level complete scene displays
- All coins collected = "Level Complete" state
- Progress can continue to next level

---

### RF-010: Enemy Entity
**Priority**: MUST  
**Description**: Enemies are autonomous objects that patrol platforms  
**Constraints**:
- Enemy size: 32x32 pixels
- Enemy color: blue
- Initial position: specified per level
- Physics: arcade physics with velocity

**Acceptance Criteria**:
- Enemies visible at spawn positions
- Enemy sprite is 32x32 pixels, blue color
- Physics body active (can collide)
- Enemies remain on spawned platform

---

### RF-011: Enemy Patrol Behavior
**Priority**: MUST  
**Description**: Enemies patrol left-right within a 160-pixel range  
**Constraints**:
- Patrol range: ±80 pixels from spawn X coordinate
- Patrol speed varies by level (see RF-012)
- Direction changes at patrol boundaries (bounce)
- Movement is continuous and smooth

**Acceptance Criteria**:
- Enemy moves left/right from spawn position
- Patrol range is exactly ±80 pixels horizontally
- Enemy changes direction at boundaries
- Movement is smooth and continuous

---

### RF-012: Enemy Speed Scaling
**Priority**: MUST  
**Description**: Enemy speed increases with level difficulty  
**Constraints**:
- Speed formula: `speed = 100 + (level * 20)`
- Level 1: 100 px/s
- Level 2: 120 px/s
- Level 3: 140 px/s
- Speed is calculated at level load time

**Acceptance Criteria**:
- Level 1 enemies move at 100 px/s
- Level 2 enemies move at 120 px/s
- Level 3 enemies move at 140 px/s
- Speed is consistent within level

---

### RF-013: Enemy Collision - Lateral Damage
**Priority**: MUST  
**Description**: Colliding with enemy from side deals 1 damage to player  
**Constraints**:
- Damage applied only on lateral contact (left/right)
- 1 damage = -1 lives
- Damage triggers invulnerability frames (RF-005)
- Enemy unaffected (continues patrol)
- **Collision Method**: Physics-based collision detection (setCollidesWith in Phaser) for lateral contact detection

**Acceptance Criteria**:
- Touching enemy from side deals exactly 1 damage
- Invulnerability triggered after damage
- Enemy continues patrolling after collision
- Damage is counted in lives system
- Physics collider prevents lateral clipping

---

### RF-014: Enemy Collision - Top Defeat
**Priority**: MUST  
**Description**: Jumping on enemy from above destroys it  
**Constraints**:
- Collision must be from above (player jumping down on enemy)
- Enemy is destroyed immediately
- Player bounces upward automatically
- No score reward for enemy defeat
- **Collision Method**: Overlap detection (on.overlap callback) for top-down defeat detection

**Acceptance Criteria**:
- Jumping on enemy destroys it
- Enemy sprite disappears
- Player bounces upward automatically
- No score/lives change for defeat
- Overlap detected only when player velocity downward

---

### RF-015: Collision Detection Priority
**Priority**: MUST  
**Description**: Multiple collision types are detected with specific priority  
**Constraints**:
- Player-platform collisions (highest priority - grounding)
- Coin-player collisions (collection)
- Enemy-player collisions (damage or defeat)
- Only one collision type per frame per entity pair

**Frame Resolution Order (Deterministic)**:
1. `blocked.down` grounding (world bounds)
2. `touching.down` grounding (platforms)
3. Coin-player overlap (collection)
4. Enemy lateral collision (damage)
5. Enemy top overlap (defeat) — only if player downward velocity > 0 and lateral damage not resolved earlier in the same frame

**Notes**:
- Grounding checks (1–2) resolve before overlaps/collisions.
- Ties are broken by the order above to avoid race conditions.
- FR-BUG2.5 preserves priority: check `blocked.down` first, then `touching.down`.

**Acceptance Criteria**:
- Player cannot fall through platforms
- Coins collect only if player not damaged
- Enemy collisions are consistent and resolved

---

### RF-016: Platform Objects
**Priority**: MUST  
**Description**: Static platforms form the navigable terrain  
**Constraints**:
- Platforms are static (non-moving)
- Player can stand on top of platforms
- Each level has 5-8 platforms
- Ground platform spans full canvas width (800px)

**Acceptance Criteria**:
- Platforms visible and solid
- Player can stand on platforms
- Platforms prevent player falling
- Cannot walk through platforms from below

---

### RF-017: Level 1 Configuration
**Priority**: MUST  
**Description**: Level 1 is the introductory level  
**Constraints**:
- Platform count: 5
- Coin count: 5
- Enemy count: 2
- Enemy speed: 100 px/s
- Design focus: Learning basic mechanics

**Acceptance Criteria**:
- Level 1 has exactly 5 coins
- Level 1 has exactly 2 enemies
- All coins are reachable
- Difficulty is introductory (easy)

---

### RF-018: Level 2 Configuration
**Priority**: MUST  
**Description**: Level 2 introduces intermediate difficulty  
**Constraints**:
- Platform count: 7
- Coin count: 8
- Enemy count: 3
- Enemy speed: 120 px/s
- Design focus: Precision jumping, enemy avoidance

**Acceptance Criteria**:
- Level 2 has exactly 8 coins
- Level 2 has exactly 3 enemies
- All coins are reachable (challenging)
- Difficulty is noticeably harder than Level 1

---

### RF-019: Level 3 Configuration
**Priority**: MUST  
**Description**: Level 3 is the final challenging level  
**Constraints**:
- Platform count: 8
- Coin count: 10
- Enemy count: 4
- Enemy speed: 140 px/s
- Design focus: Maximum challenge, fast-paced gameplay

**Acceptance Criteria**:
- Level 3 has exactly 10 coins
- Level 3 has exactly 4 enemies
- All coins reachable (very challenging)
- Difficulty is maximum; appropriate for endgame

---

### RF-020: Level Progression
**Priority**: MUST  
**Description**: Player progresses through levels sequentially  
**Constraints**:
- Level order: 1 → 2 → 3 → Game Complete
- Cannot skip levels
- Cannot replay completed level in progression
- Progression triggered by coin collection (RF-009)

**Acceptance Criteria**:
- Completing Level 1 loads Level 2
- Completing Level 2 loads Level 3
- Completing Level 3 displays game complete screen
- Cannot progress without collecting all coins

---

### RF-021: Score Tracking
**Priority**: MUST  
**Description**: Player score accumulates from coin collection  
**Constraints**:
- Score starts at 0
- +10 points per coin collected
- Score displayed in HUD
- Score preserved across level transitions
- No score loss mechanism

**Acceptance Criteria**:
- Score starts at 0 for new game
- Score increases by 10 per coin
- Score never decreases
- Score displayed in HUD (top-center)

---

### RF-022: HUD Display
**Priority**: MUST  
**Description**: Heads-up display shows game status  
**Constraints**:
- Display location: top of screen
- Information shown: lives (left), score (center), level (right)
- Updated every frame
- Does not block gameplay area

**Acceptance Criteria**:
- Lives displayed (top-left)
- Score displayed (top-center)
- Level displayed (top-right)
- HUD updates in real-time
- HUD does not obscure gameplay

---

### RF-023: Main Menu Scene
**Priority**: MUST  
**Description**: Main menu allows player to start game  
**Constraints**:
- Title: "PLATFORM-G"
- Button text: "JUGAR" (Play in Spanish)
- Instructions displayed
- Click to start transitions to Level 1

**Acceptance Criteria**:
- Main menu displays on game start
- "JUGAR" button visible
- Clicking button starts game at Level 1
- Menu transitions smoothly to gameplay

---

### RF-024: Game Over Scene
**Priority**: MUST  
**Description**: Game over screen displays when lives reach 0  
**Constraints**:
- Title: "GAME OVER"
- Information: final score, level reached
- Button "REINTENTAR" (Retry): restart current level
- Button "MENÚ PRINCIPAL" (Main Menu): return to main menu

**Acceptance Criteria**:
- Game over scene displays when lives = 0
- Shows final score and level reached
- "Retry" button restarts level with 2 lives
- "Main Menu" returns to main menu

---

### RF-025: Level Complete Scene
**Priority**: MUST  
**Description**: Level complete screen displays when all coins collected  
**Constraints**:
- Title: "NIVEL COMPLETADO" (Level Complete in Spanish)
- Information: level number, accumulated score
- Button "CONTINUAR" (Continue): proceed to next level
- Score preserved for next level display

**Acceptance Criteria**:
- Displays when all coins collected
- Shows current level number and score
- "Continue" button loads next level
- Score preserved and displayed

---

### RF-026: Audio Effects
**Priority**: SHOULD  
**Description**: Sound effects play on game events  
**Constraints**:
- Coin collection: chime sound
- Player damage: impact sound
- Enemy defeated: defeat sound
- Graceful degradation if audio unavailable

**Acceptance Criteria**:
- Sound plays on coin collection
- Sound plays on player damage
- Sound plays on enemy defeat
- No crashes if audio files missing

---

### RF-027: Visual Effects - Coin Collection
**Priority**: SHOULD  
**Description**: Visual feedback on coin collection  
**Constraints**:
- Flash/sparkle effect at coin location
- Yellow/gold color theme
- Duration: 200-500ms
- Does not block other interactions

**Acceptance Criteria**:
- Visual effect displayed on collection
- Effect is clearly visible
- Effect does not interfere with gameplay

---

### RF-028: Visual Effects - Damage
**Priority**: SHOULD  
**Description**: Visual feedback when player takes damage  
**Constraints**:
- Screen flash effect (white overlay)
- Duration: 100-200ms
- Indicates damage was dealt
- Subtle (does not cause visual discomfort)

**Acceptance Criteria**:
- Flash effect displays on damage
- Clearly indicates player was damaged
- Effect does not last too long

---

### RF-029: Visual Effects - Enemy Defeat
**Priority**: SHOULD  
**Description**: Visual feedback when enemy is defeated  
**Constraints**:
- Particle/explosion effect at enemy location
- Multiple colored particles (8+ points)
- Duration: 300-500ms
- Satisfying visual feedback

**Acceptance Criteria**:
- Effect displays when enemy defeated
- Effect is visually distinct
- Effect does not interfere with gameplay

---

### RF-030: Screen Shake Effect
**Priority**: SHOULD  
**Description**: Camera shake on impactful events  
**Constraints**:
- Applied on player damage
- Intensity: 10 pixels
- Duration: 200ms
- Adds tactile feedback

**Acceptance Criteria**:
- Screen shakes on damage
- Shake is noticeable but not disorienting
- Duration is appropriate

---

### RF-031: Button Hover Effects
**Priority**: SHOULD  
**Description**: Menu buttons show hover state  
**Constraints**:
- Visual feedback on mouse hover
- Color change or scale effect
- Smooth transition
- Clear indication of interactivity

**Acceptance Criteria**:
- Buttons respond to hover
- Visual feedback is clear
- Hover effect is smooth

---

### RF-032: Keyboard Controls Only
**Priority**: MUST  
**Description**: Game controlled via keyboard (no mouse in gameplay)  
**Constraints**:
- Arrow keys for movement
- Space for jump
- Mouse clicks for menus only
- No gamepad support required

**Acceptance Criteria**:
- Arrow keys control movement
- Space triggers jump
- Mouse clicks work on menu buttons
- Gameplay is fully keyboard-playable

---

### RF-033: Responsive Input
**Priority**: MUST  
**Description**: Input processing is frame-responsive  
**Constraints**:
- Input checked every frame (60 FPS target)
- No input lag or delay
- Simultaneous key presses handled

**Acceptance Criteria**:
- Movement is responsive to input
- No noticeable input lag
- Can press multiple keys simultaneously

---

### RF-034: Player State Persistence Across Scenes
**Priority**: MUST  
**Description**: Score and level number persist when transitioning scenes  
**Constraints**:
- Score carried forward through levels
- Level number tracked and displayed
- Lives reset to 2 at level start
- State lost on "Main Menu" return

**Acceptance Criteria**:
- Score increases across all levels
- Level number increments correctly
- Lives reset to 2 on new level
- Returning to menu resets score/level

---

### RF-035: Level 1 Asset Placement
**Priority**: MUST  
**Description**: Level 1 has defined platform and object placements  
**Constraints**:
- Ground platform: y=560 (full width)
- Mid-platforms: varies
- Coin positions: strategically placed
- Enemy spawn positions: defined

**Acceptance Criteria**:
- Platforms positioned as designed
- Coins accessible on platforms
- Enemies spawn at designed positions

---

### RF-036: Level 2 Asset Placement
**Priority**: MUST  
**Description**: Level 2 has defined platform and object placements  
**Constraints**:
- Increased platform count (7)
- More coins (8) spread across level
- 3 enemies at varied positions
- Higher difficulty design

**Acceptance Criteria**:
- 7 platforms correctly positioned
- 8 coins placed challengingly
- 3 enemies at spawn positions

---

### RF-037: Level 3 Asset Placement
**Priority**: MUST  
**Description**: Level 3 has defined platform and object placements  
**Constraints**:
- Maximum platform count (8)
- Maximum coins (10)
- 4 enemies at varied positions
- Highest difficulty design

**Acceptance Criteria**:
- 8 platforms correctly positioned
- 10 coins placed very challengingly
- 4 enemies at spawn positions

---

### RF-038: Canvas Resolution
**Priority**: MUST  
**Description**: Game renders at fixed canvas size  
**Constraints**:
- Canvas size: 800x600 pixels
- Aspect ratio: 4:3
- Fixed size (no resizing)
- Centered in browser window

**Acceptance Criteria**:
- Game displays at 800x600
- Rendering is consistent
- No scaling artifacts

---

### RF-039: Frame Rate Target
**Priority**: MUST  
**Description**: Game targets 60 frames per second  
**Constraints**:
- Target FPS: 60
- Minimum acceptable: 50 FPS
- Physics ticks synchronized with frame rate
- No frame skipping (consistent updates)

**Acceptance Criteria**:
- Game maintains ~60 FPS during gameplay
- Performance does not drop below 50 FPS
- Physics updates are consistent

---

### RF-040: Browser Compatibility
**Priority**: MUST  
**Description**: Game works in modern web browsers  
**Constraints**:
- Supported: Chrome, Firefox, Safari, Edge
- Minimum versions: N/A (recent versions only)
- Requires HTML5 Canvas support
- Requires JavaScript ES6+ support

**Acceptance Criteria**:
- Game loads and runs in supported browsers
- No console errors
- All features functional

---

### RF-041: Asset Loading
**Priority**: MUST  
**Description**: Assets (sprites, audio) load at startup  
**Constraints**:
- Boot scene handles asset loading
- Graceful degradation if assets missing
- Loading completes before gameplay
- No asset loading delays during gameplay

**Acceptance Criteria**:
- Assets load successfully
- Game starts after loading
- No mid-gameplay asset delays

---

### RF-042: Memory Management
**Priority**: MUST  
**Description**: Game manages memory efficiently  
**Constraints**:
- Target memory usage: <50MB
- No memory leaks during long play sessions
- Objects properly destroyed when no longer needed
- Physics bodies cleaned up on entity destruction

**Acceptance Criteria**:
- Game uses <50MB RAM at start
- Memory stable during gameplay (no growth)
- No crashes from memory issues

---

### RF-043: Score Formatting
**Priority**: SHOULD  
**Description**: Score displays in readable format  
**Constraints**:
- Format: "Score: XXX" or similar
- Visible font size: 16-24px
- High contrast against background
- Updated in real-time
- **Position**: x=400 (center-top), y=10 with 10px margin from top edge

**Acceptance Criteria**:
- Score displayed clearly at center-top (x=400)
- Format is readable
- Updates as coins collected
- Positioned 10px from top canvas edge

---

### RF-044: Lives Display Format
**Priority**: SHOULD  
**Description**: Lives display is clear and intuitive  
**Constraints**:
- Format: "Lives: X" or icon representation
- Visible font size: 16-24px
- Clear indication of current count
- Shows exact number (no bars/icons needed)
- **Position**: x=10 (top-left), y=10 with 10px margins from edges

**Acceptance Criteria**:
- Lives count clearly displayed at top-left (x=10)
- Easy to understand current state
- Updates when lives change
- Positioned 10px from left and top edges

---

### RF-045: Level Display Format
**Priority**: SHOULD  
**Description**: Current level is clearly displayed  
**Constraints**:
- Format: "Level: X" or similar
- Visible font size: 16-24px
- Shows current level number
- Does not change mid-level
- **Position**: x=790 (top-right), y=10 with 10px margin from edges

**Acceptance Criteria**:
- Current level clearly shown at top-right (x=790)
- Format is readable
- Does not change during gameplay
- Positioned 10px from right and top edges (right-aligned for 800px canvas)

---

### RF-046: Smooth Animation
**Priority**: SHOULD  
**Description**: All animation is smooth and flicker-free  
**Constraints**:
- No visual glitching
- Smooth sprite movement
- No frame drops during normal play
- Physics calculations smooth

**Acceptance Criteria**:
- Movement is smooth
- No visible glitching or flickering
- Gameplay feels responsive

---

### RF-047: Enemy Spawn on Solid Terrain
**Priority**: MUST  
**Description**: Enemies must spawn on platforms and never fall through terrain  
**Constraints**:
- Enemy spawn positions must be on valid platform surfaces
- Enemies cannot spawn in mid-air or on empty space
- Initial enemy placement verified at level load time
- Enemies remain grounded during patrol (no falling)
- **See also RF-051: Entities Must Initialize on Solid Platforms** (consolidated validation)

**Acceptance Criteria**:
- All enemy spawn positions are on platforms (y-coordinate aligned with platform top)
- Enemies do not fall through terrain during patrol
- Physics collider prevents enemies from leaving platforms
- Enemy remains at patrol level (no vertical drift)

---

### RF-048: Enemy Coin Guarding Behavior
**Priority**: MUST  
**Description**: Enemies patrol past coin locations and appear to "guard" coins  
**Constraints**:
- Enemy patrol routes include coin positions
- Enemies pass within visual proximity (±50px) of coins during patrol
- Enemy position doesn't block coin collection (overlap allowed)
- Coins are not removed or affected by enemy presence

**Acceptance Criteria**:
- Enemy patrol routes strategically pass near coin locations
- Player must time jumps/dodges to collect guarded coins
- Coins can be collected despite enemy proximity
- Enemy movement creates dynamic puzzle element

---

### RF-049: World Floor Below Gameplay Area
**Priority**: MUST  
**Description**: An invisible floor exists below the visible play area to catch falling players  
**Constraints**:
- Floor position: y = 650 pixels (50 pixels below canvas bottom at y=600)
- Floor acts as death trigger (respawns player)
- Floor not visible but acts as collision boundary
- Player falling below canvas triggers respawn at level start

**Acceptance Criteria**:
- Player falling below y=600 is caught at y=650 (invisible floor)
- Player respawns immediately when hitting floor
- No visual clipping or render issues
- Death respawns at (100, 480) with lives intact

---

### RF-050: Reachable Platform Distances
**Priority**: MUST  
**Description**: All platforms positioned so player jumps can reach them  
**Constraints**:
- Maximum horizontal distance between platforms: 400 pixels
- Maximum vertical distance (fall): 250 pixels from standing platform
- Jump height: 200 pixels (sufficient to clear obstacles)
- No "impossible" gaps that require skill beyond platformer norms

**Rationale**: Ensures fair difficulty progression; no unexpected unwinnable situations  
**Acceptance Criteria**:
- Every platform reachable via player jump mechanics
- Horizontal gaps: player can clear with horizontal velocity (±200 px/s) + jump
- Vertical gaps: player can descend without falling past level end
- Level 1: easiest jumps (gaps 100-200px)
- Level 2: moderate jumps (gaps 200-300px)
- Level 3: challenging jumps (gaps 300-400px)
- No level requires perfect pixel-precision

---

### RF-051: Entities Must Initialize on Solid Platforms
**Priority**: MUST  
**Description**: Both coins and enemies must be initialized exclusively on solid platforms; never in mid-air or empty space  
**Constraints**:
- Coin spawn validation: Every coin position must be on a platform
- Enemy spawn validation: Every enemy position must be on a platform
- Initialization validation occurs at level load time
- Invalid spawn positions cause initialization to fail with error
- Applies to all three levels (level1, level2, level3)

**Rationale**: Ensures fair gameplay; prevents unexpected entity placement; maintains level design integrity

**Acceptance Criteria**:
- Level loader validates all coin positions are on platforms before level starts
- Level loader validates all enemy positions are on platforms before level starts
- Invalid coin positions prevent level load with error message
- Invalid enemy positions prevent level load with error message
- All coins and enemies in level1, level2, level3 spawn correctly on platforms
- No runtime fallthrough or clipping of coins/enemies

---

### RF-052: Game Pause (Future Feature)
**Priority**: WONT  
**Description**: NOT IMPLEMENTED - No pause functionality required  
**Rationale**: YAGNI principle; basic game does not require pause

---

### RF-053: Save/Load Game State (Future Feature)
**Priority**: WONT  
**Description**: NOT IMPLEMENTED - No persistent save system  
**Rationale**: YAGNI principle; single-session gameplay only

---

### RF-054: Difficulty Settings (Future Feature)
**Priority**: WONT  
**Description**: NOT IMPLEMENTED - Single difficulty only  
**Rationale**: YAGNI principle; balanced design for all players

---

### RF-055: Multiplayer (Future Feature)
**Priority**: WONT  
**Description**: NOT IMPLEMENTED - Single-player only  
**Rationale**: YAGNI principle; multiplayer not required

---

### RF-056: Mobile Support (Future Feature)
**Priority**: WONT  
**Description**: NOT IMPLEMENTED - Desktop only  
**Rationale**: Touch controls not implemented; desktop-focused design

---

### RF-057: Custom Controls Mapping (Future Feature)
**Priority**: WONT  
**Description**: NOT IMPLEMENTED - Fixed keyboard controls  
**Rationale**: YAGNI principle; no remapping needed for basic controls

---

### RF-058: Achievements/Leaderboard (Future Feature)
**Priority**: WONT  
**Description**: NOT IMPLEMENTED - No meta-progression  
**Rationale**: YAGNI principle; basic gameplay only

---

### RF-059: Accessibility Options (Future Feature)
**Priority**: WONT  
**Description**: NOT IMPLEMENTED - Basic accessibility via keyboard only  
**Rationale**: Scope limited; keyboard controls sufficient for accessibility

---

## Non-Functional Requirements

### RNF-001: Performance & Responsiveness

**Requirement**: Game maintains 60 FPS during normal gameplay  
**Metric**: Frame rate ≥60 FPS (measured at stable state after level start)  
**Rationale**: Smooth gameplay, responsive controls  
**Acceptance Criteria**:
- Frame rate consistently ≥60 FPS
- Physics updates synchronized with frame rate
- Input latency <16ms (1 frame at 60 FPS)
- No frame skipping or stuttering

---

### RNF-002: Memory & Resource Usage

**Requirement**: Game uses <50MB RAM and completes in <5 seconds load time  
**Metrics**:
- Memory usage: <50MB at start of gameplay
- Load time: <5 seconds from game start to playable state
- Asset cleanup: No memory leaks after entity destruction

**Rationale**: Playable on modest hardware; reasonable user experience  
**Acceptance Criteria**:
- Startup memory <50MB
- No memory growth during long play sessions
- Level loading <2 seconds per transition
- Asset cleanup on level change

---

### RNF-003: Code Quality & Maintainability

**Requirement**: Code adheres to SOLID principles and JavaScript best practices  
**Metrics**:
- ESLint: 0 errors, 0 warnings
- Test coverage: ≥60% (critical paths ≥80%)
- Function complexity: Max 30 lines per function
- Class complexity: Max 200 lines per class

**Rationale**: Long-term maintainability, ease of future enhancement  
**Acceptance Criteria**:
- All code passes ESLint validation
- Test coverage ≥60% overall
- Critical paths (Player, Collision) ≥80% coverage
- No overly complex functions or classes

---

### RNF-004: Browser Compatibility & Standards

**Requirement**: Game works in modern browsers and uses standard web technologies  
**Metrics**:
- ES6+ JavaScript support required
- HTML5 Canvas required
- Tested browsers: Chrome, Firefox, Safari, Edge (latest 2 versions)

**Rationale**: Broad accessibility, future-proofed technology  
**Acceptance Criteria**:
- Game loads without errors in all supported browsers
- All features functional across browsers
- No browser-specific bugs

---

### RNF-005: Observability & Debugging

**Requirement**: Game implements minimal logging for errors and lifecycle events  
**Metrics**:
- Console logging for critical errors, scene transitions, asset loading
- No verbose debug logging in production build
- Log messages actionable and concise

**Rationale**: Development-friendly debugging without performance overhead; production-safe logging  
**Acceptance Criteria**:
- Errors logged to console (invalid collisions, asset failures)
- Scene transitions logged (BootScene → GameScene, level completion)
- Asset loading events logged (platforms loaded, enemies initialized)
- No personal data or sensitive information logged
- Performance impact negligible (<1% overhead)

---

## User Stories

### US-001: Player Completes Level 1
**As a** casual gamer  
**I want** to collect coins and progress through a simple level  
**So that** I understand the basic game mechanics

**Acceptance Criteria**:
- Can move left/right with arrow keys
- Can jump with space key
- Can collect all 5 coins
- Can avoid/defeat 2 enemies
- Can complete level and see level complete screen

**Related Tasks**: T010-T020, T027, T033-T035

---

### US-002: Player Faces Escalating Difficulty
**As a** casual gamer  
**I want** each level to be progressively harder  
**So that** the game remains challenging and engaging

**Acceptance Criteria**:
- Level 1: 5 coins, 2 enemies (slow)
- Level 2: 8 coins, 3 enemies (faster)
- Level 3: 10 coins, 4 enemies (fastest)
- Difficulty scales smoothly across levels

**Related Tasks**: T028-T030, T027

---

### US-003: Player Recovers from Mistakes
**As a** casual gamer  
**I want** to have multiple lives and recover from enemy collisions  
**So that** I don't lose instantly and can learn from mistakes

**Acceptance Criteria**:
- Start with 2 lives
- Lose 1 life on enemy collision
- Become temporarily invulnerable after damage
- Can try again if losing a life
- Game over after losing all lives

**Related Tasks**: T014-T015, T024, T034

---

### US-004: Player Understands Game Status
**As a** casual gamer  
**I want** a clear heads-up display showing lives, score, and level  
**So that** I always know my current game state

**Acceptance Criteria**:
- Lives displayed in top-left corner
- Score displayed in top-center
- Level displayed in top-right corner
- HUD updates in real-time
- HUD does not block gameplay

**Related Tasks**: T036, T022

---

### US-005: Player Enjoys Audio/Visual Feedback
**As a** casual gamer  
**I want** sound effects and visual effects for important events  
**So that** the game feels responsive and satisfying

**Acceptance Criteria**:
- Sound plays on coin collection
- Sound plays on enemy defeat
- Visual flash on damage
- Particle effects on enemy defeat
- Screen shake on important events

**Related Tasks**: T039-T042

---

## Edge Cases & Constraints

### EC-001: Double Jump Prevention
**Scenario**: Player presses jump while already airborne  
**Expected**: Jump does not occur  
**Implementation**: Check `isGrounded === true` before jump

---

### EC-002: Multiple Key Presses
**Scenario**: Player holds left arrow + space simultaneously  
**Expected**: Player moves left AND can jump  
**Implementation**: Process left/right and jump independently

---

### EC-003: Rapid Platform Transitions
**Scenario**: Player barely grazes platform edge while falling  
**Expected**: Player lands on platform if collision detected, otherwise continues falling  
**Implementation**: Per-frame collision detection

---

### EC-004: Enemy Boundary Bounce
**Scenario**: Enemy reaches patrol boundary (x = spawn±80)  
**Expected**: Enemy reverses direction smoothly  
**Implementation**: Check boundaries each frame, reverse direction flag

---

### EC-005: Coin Collected Twice (Impossible)
**Scenario**: Player somehow collects same coin twice  
**Expected**: Coin destroyed after first collection (impossible to collect again)  
**Implementation**: `collect()` destroys sprite

---

### EC-006: Falling Off World
**Scenario**: Player falls below y=600  
**Expected**: Respawn at (100, 480)  
**Implementation**: Check y position each frame

---

### EC-007: Level Complete During Invulnerability
**Scenario**: Player collects final coin while invulnerable  
**Expected**: Level completes normally; invulnerability state ignored  
**Implementation**: Check coin count independent of player state

---

### EC-008: Enemy Defeated During Damage Animation
**Scenario**: Player jumps on enemy while taking damage from another  
**Expected**: Enemy defeated; damage still applied  
**Implementation**: Resolve all collisions before updating state

---

## Data Model & File Formats

### Level Configuration Format (JSON)

Level files (`level1.json`, `level2.json`, `level3.json`) use a flat array structure:

```json
{
  "level": 1,
  "platforms": [
    { "x": 0, "y": 560, "width": 800, "height": 40 },
    { "x": 150, "y": 450, "width": 200, "height": 20 }
  ],
  "coins": [
    { "x": 200, "y": 420 },
    { "x": 350, "y": 320 }
  ],
  "enemies": [
    { "x": 400, "y": 420, "speed": 100 },
    { "x": 600, "y": 320, "speed": 100 }
  ]
}
```

**Structure Details**:
- `platforms`: Array of rectangular collision surfaces; `width`/`height` define collision box
- `coins`: Array of collectible items; positioned at (x, y) center; size: 16x16 pixels
- `enemies`: Array of patrol enemies; `speed` in pixels/second; positioned at (x, y) center; size: 32x32 pixels
- All coordinates in pixels; origin (0, 0) at top-left of canvas

---

## Glossary

| Term | Definition |
|------|-----------|
| Canvas | 800x600 pixel HTML5 rendering surface |
| Grounded | Player is standing on platform (can jump) |
| Patrol | Enemy movement pattern (left-right within range) |
| Spawn | Initial position of entity at level start |
| Velocity | Rate of change of position (px/s) |
| Invulnerable | Immune to damage for defined duration |
| Overlap | Collision detection without physical blocking |
| Arcade Physics | Phaser's simplified physics system |

---

**Document Version**: 1.0  
**Last Updated**: 2025-11-29  
**Status**: Approved for Implementation  
**Assigned To**: Development Team  
**Review Date**: Post-implementation (for next iteration)
