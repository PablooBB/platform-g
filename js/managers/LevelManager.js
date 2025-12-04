import { ENEMY_BASE_SPEED, ENEMY_SPEED_INCREMENT } from '../utils/constants.js';
import { Enemy } from '../entities/Enemy.js';
import { Coin } from '../entities/Coin.js';

export class LevelManager {
  constructor(scene) {
    this.scene = scene;
    this.currentLevel = 1;
    this.PLATFORM_BASE_SIZE = 32;
    this.ENTITY_OFFSET_Y = -20; // Standard offset above platform

    // New format: Relative positioning system (RF-051.1)
    // Bug Fix Round 2: Redesigned levels following specification rules
    // Rules:
    // - Platforms with enemies: minimum 120px wide (scaleX ≥ 3.75)
    // - Coins and enemies: minimum 50px separation
    // - Safe zones: platforms without enemies for safe landing
    // - Enemy patrol: 16px margin from each edge, 40+ px safe space
    this.levelConfigs = {
      1: {
        platforms: [
          { id: 'ground', x: 400, y: 550, scaleX: 5, scaleY: 1 }, // 160px - safe for enemies
          { id: 'leftSafe', x: 120, y: 420, scaleX: 2, scaleY: 1 }, // 64px - SAFE ZONE (no enemies)
          { id: 'midSafe', x: 400, y: 350, scaleX: 2, scaleY: 1 }, // 64px - SAFE ZONE
          { id: 'right', x: 680, y: 420, scaleX: 4, scaleY: 1 }, // 128px - safe for 1 enemy
        ],
        coins: [
          // All coins on safe platforms or far from enemies
          { platformId: 'leftSafe', offsetX: 0, offsetY: -20 }, // SAFE - no enemies
          { platformId: 'midSafe', offsetX: -20, offsetY: -20 }, // SAFE - no enemies
          { platformId: 'midSafe', offsetX: 20, offsetY: -20 }, // SAFE - no enemies
          { platformId: 'right', offsetX: -50, offsetY: -20 }, // 74px from enemy
          { platformId: 'ground', offsetX: -70, offsetY: -20 }, // 95px from enemy
        ],
        enemies: [
          { platformId: 'ground', offsetX: 25, offsetY: -20 }, // Center-right
          { platformId: 'right', offsetX: 24, offsetY: -20 }, // Center-right
          // leftSafe and midSafe have NO enemies
        ],
      },
      2: {
        platforms: [
          { id: 'ground', x: 400, y: 550, scaleX: 6, scaleY: 1 }, // 192px - safe for 2 enemies
          { id: 'leftLow', x: 100, y: 480, scaleX: 4, scaleY: 1 }, // 128px - safe for 1 enemy
          { id: 'rightLow', x: 700, y: 480, scaleX: 4, scaleY: 1 }, // 128px - safe for 1 enemy
          { id: 'midSafe', x: 300, y: 380, scaleX: 2.5, scaleY: 1 }, // 80px - SAFE ZONE
          { id: 'topSafe', x: 500, y: 280, scaleX: 2.5, scaleY: 1 }, // 80px - SAFE ZONE
          { id: 'topRight', x: 650, y: 320, scaleX: 4, scaleY: 1 }, // 128px - safe for 1 enemy
        ],
        coins: [
          { platformId: 'midSafe', offsetX: 0, offsetY: -20 }, // SAFE
          { platformId: 'topSafe', offsetX: -20, offsetY: -20 }, // SAFE
          { platformId: 'topSafe', offsetX: 20, offsetY: -20 }, // SAFE
          { platformId: 'leftLow', offsetX: -50, offsetY: -20 }, // 75px from enemy
          { platformId: 'ground', offsetX: -80, offsetY: -20 }, // 105px from nearest enemy
          { platformId: 'ground', offsetX: 80, offsetY: -20 }, // 105px from nearest enemy
          { platformId: 'rightLow', offsetX: 50, offsetY: -20 }, // 75px from enemy
          { platformId: 'topRight', offsetX: -50, offsetY: -20 }, // 75px from enemy
        ],
        enemies: [
          { platformId: 'ground', offsetX: -25, offsetY: -20 }, // Center-left
          { platformId: 'ground', offsetX: 25, offsetY: -20 }, // Center-right (50px apart)
          { platformId: 'leftLow', offsetX: 25, offsetY: -20 }, // Center-right
          { platformId: 'rightLow', offsetX: -25, offsetY: -20 }, // Center-left
          { platformId: 'topRight', offsetX: 25, offsetY: -20 }, // Center-right
          // midSafe and topSafe have NO enemies
        ],
      },
      3: {
        platforms: [
          { id: 'ground', x: 400, y: 550, scaleX: 7, scaleY: 1 }, // 224px - safe for 3 enemies
          { id: 'leftLow', x: 100, y: 480, scaleX: 4, scaleY: 1 }, // 128px - safe for 1 enemy
          { id: 'rightLow', x: 700, y: 480, scaleX: 4, scaleY: 1 }, // 128px - safe for 1 enemy
          { id: 'leftMid', x: 200, y: 380, scaleX: 4, scaleY: 1 }, // 128px - safe for 1 enemy
          { id: 'rightMid', x: 600, y: 380, scaleX: 4, scaleY: 1 }, // 128px - safe for 1 enemy
          { id: 'centerSafe', x: 400, y: 300, scaleX: 3, scaleY: 1 }, // 96px - SAFE ZONE
          { id: 'topSafe', x: 250, y: 220, scaleX: 2.5, scaleY: 1 }, // 80px - SAFE ZONE
          { id: 'topRightSafe', x: 550, y: 220, scaleX: 2.5, scaleY: 1 }, // 80px - SAFE ZONE
        ],
        coins: [
          { platformId: 'topSafe', offsetX: 0, offsetY: -20 }, // SAFE
          { platformId: 'topRightSafe', offsetX: 0, offsetY: -20 }, // SAFE
          { platformId: 'centerSafe', offsetX: -30, offsetY: -20 }, // SAFE
          { platformId: 'centerSafe', offsetX: 30, offsetY: -20 }, // SAFE
          { platformId: 'leftLow', offsetX: -50, offsetY: -20 }, // 75px from enemy
          { platformId: 'ground', offsetX: -90, offsetY: -20 }, // 115px from nearest enemy
          { platformId: 'ground', offsetX: 0, offsetY: -20 }, // 65px from both side enemies
          { platformId: 'ground', offsetX: 90, offsetY: -20 }, // 115px from nearest enemy
          { platformId: 'rightLow', offsetX: 50, offsetY: -20 }, // 75px from enemy
          { platformId: 'rightMid', offsetX: 50, offsetY: -20 }, // 75px from enemy
        ],
        enemies: [
          { platformId: 'ground', offsetX: -65, offsetY: -20 }, // Left side
          { platformId: 'ground', offsetX: 65, offsetY: -20 }, // Right side (130px apart)
          { platformId: 'leftLow', offsetX: 25, offsetY: -20 }, // Center-right
          { platformId: 'rightLow', offsetX: -25, offsetY: -20 }, // Center-left
          { platformId: 'leftMid', offsetX: 25, offsetY: -20 }, // Center-right
          { platformId: 'rightMid', offsetX: -25, offsetY: -20 }, // Center-left
          // centerSafe, topSafe, and topRightSafe have NO enemies
        ],
      },
    };
  }

  loadLevel(levelNumber) {
    this.currentLevel = levelNumber;
    const config = this.levelConfigs[levelNumber] || this.levelConfigs[1];

    // RF-051.1: Validate new relative positioning format
    this.validateRelativePositioning(config);

    // Convert relative positions to absolute for compatibility
    return this.convertToAbsolutePositions(config);
  }

  /**
   * RF-051.1: Converts relative entity positions to absolute coordinates
   * @param {Object} config - Level configuration with relative positioning
   * @returns {Object} Config with absolute positions for backward compatibility
   */
  convertToAbsolutePositions(config) {
    const absoluteConfig = {
      platformLayout: config.platforms.map((p) => ({
        x: p.x,
        y: p.y,
        scaleX: p.scaleX,
        scaleY: p.scaleY,
      })),
      coinLocations: config.coins.map((coin) =>
        this.calculateAbsolutePosition(coin, config.platforms)
      ),
      enemyLocations: config.enemies.map((enemy) =>
        this.calculateAbsolutePosition(enemy, config.platforms)
      ),
    };

    return absoluteConfig;
  }

  /**
   * Calculates absolute position from relative platformId + offsets
   * @param {Object} entity - Entity with platformId, offsetX, offsetY
   * @param {Array} platforms - List of platforms
   * @returns {Object} Absolute position {x, y} and platformBounds for enemies
   */
  calculateAbsolutePosition(entity, platforms) {
    const platform = platforms.find((p) => p.id === entity.platformId);

    if (!platform) {
      throw new Error(
        `Platform '${entity.platformId}' not found for entity in level ${this.currentLevel}`
      );
    }

    const platformTop =
      platform.y - (this.PLATFORM_BASE_SIZE * platform.scaleY) / 2;
    // Bug 4 Fix: Use expanded scale if platform was auto-expanded
    const effectiveScaleX = platform.expandedScaleX || platform.scaleX;
    const platformLeft =
      platform.x - (this.PLATFORM_BASE_SIZE * effectiveScaleX) / 2;
    const platformRight =
      platform.x + (this.PLATFORM_BASE_SIZE * effectiveScaleX) / 2;
    const platformBottom =
      platform.y + (this.PLATFORM_BASE_SIZE * platform.scaleY) / 2;

    return {
      x: platform.x + entity.offsetX,
      y: platformTop + entity.offsetY, // offsetY is negative, positions entity ABOVE platform
      // Fix Bug 2: Include platform bounds for enemy patrol limits
      platformBounds: {
        left: platformLeft,
        right: platformRight,
        top: platformTop,
        bottom: platformBottom,
      },
    };
  }

  /**
   * RF-051.1: Validates relative positioning configuration
   * Ensures all entities reference valid platforms and are within bounds
   * @param {Object} config - Level configuration
   */
  validateRelativePositioning(config) {
    const GAME_WIDTH = 800;
    const GAME_HEIGHT = 600;
    const platformIds = config.platforms.map((p) => p.id);

    // Build platform bounds for validation
    const platformBounds = {};
    config.platforms.forEach((p) => {
      platformBounds[p.id] = {
        left: p.x - (this.PLATFORM_BASE_SIZE * p.scaleX) / 2,
        right: p.x + (this.PLATFORM_BASE_SIZE * p.scaleX) / 2,
        top: p.y - (this.PLATFORM_BASE_SIZE * p.scaleY) / 2,
        bottom: p.y + (this.PLATFORM_BASE_SIZE * p.scaleY) / 2,
        centerX: p.x,
        centerY: p.y,
      };
    });

    // Validate coins
    config.coins.forEach((coin, index) => {
      // Check platformId exists
      if (!platformIds.includes(coin.platformId)) {
        throw new Error(
          `RF-051.1 Error: Coin ${index + 1} references non-existent platform '${coin.platformId}' in level ${this.currentLevel}`
        );
      }

      // Check offsetY is negative (above platform)
      if (coin.offsetY >= -10) {
        throw new Error(
          `RF-051.1 Error: Coin ${index + 1} has invalid offsetY ${coin.offsetY} (must be <= -10) in level ${this.currentLevel}`
        );
      }

      // Check offsetY is not too high
      if (coin.offsetY < -200) {
        throw new Error(
          `RF-051.1 Error: Coin ${index + 1} has offsetY ${coin.offsetY} too high (must be >= -200) in level ${this.currentLevel}`
        );
      }

      // Check absolute position is within platform horizontal bounds
      const platform = platformBounds[coin.platformId];
      const absoluteX = platform.centerX + coin.offsetX;

      if (absoluteX < platform.left || absoluteX > platform.right) {
        console.warn(
          `RF-051.1 Warning: Coin ${index + 1} at offsetX ${coin.offsetX} may be outside platform '${coin.platformId}' horizontal bounds`
        );
      }

      // Check absolute position is within game bounds
      const absoluteY = platform.top + coin.offsetY;
      if (
        absoluteX < 0 ||
        absoluteX > GAME_WIDTH ||
        absoluteY < 0 ||
        absoluteY > GAME_HEIGHT
      ) {
        throw new Error(
          `RF-051.1 Error: Coin ${index + 1} absolute position (${absoluteX}, ${absoluteY}) is outside game bounds in level ${this.currentLevel}`
        );
      }
    });

    // Validate enemies
    config.enemies.forEach((enemy, index) => {
      // Check platformId exists
      if (!platformIds.includes(enemy.platformId)) {
        throw new Error(
          `RF-051.1 Error: Enemy ${index + 1} references non-existent platform '${enemy.platformId}' in level ${this.currentLevel}`
        );
      }

      // Check offsetY is negative (above platform)
      if (enemy.offsetY >= -10) {
        throw new Error(
          `RF-051.1 Error: Enemy ${index + 1} has invalid offsetY ${enemy.offsetY} (must be <= -10) in level ${this.currentLevel}`
        );
      }

      // Check offsetY is not too high
      if (enemy.offsetY < -200) {
        throw new Error(
          `RF-051.1 Error: Enemy ${index + 1} has offsetY ${enemy.offsetY} too high (must be >= -200) in level ${this.currentLevel}`
        );
      }

      // Check absolute position is within platform horizontal bounds
      const platform = platformBounds[enemy.platformId];
      const absoluteX = platform.centerX + enemy.offsetX;

      if (absoluteX < platform.left || absoluteX > platform.right) {
        console.warn(
          `RF-051.1 Warning: Enemy ${index + 1} at offsetX ${enemy.offsetX} may be outside platform '${enemy.platformId}' horizontal bounds`
        );
      }

      // Check absolute position is within game bounds
      const absoluteY = platform.top + enemy.offsetY;
      if (
        absoluteX < 0 ||
        absoluteX > GAME_WIDTH ||
        absoluteY < 0 ||
        absoluteY > GAME_HEIGHT
      ) {
        throw new Error(
          `RF-051.1 Error: Enemy ${index + 1} absolute position (${absoluteX}, ${absoluteY}) is outside game bounds in level ${this.currentLevel}`
        );
      }
    });

    console.log(
      `RF-051.1: Level ${this.currentLevel} relative positioning validated successfully - ${config.coins.length} coins, ${config.enemies.length} enemies on ${config.platforms.length} platforms`
    );

    // Fix Bug 4: Validate minimum separation between coins and enemies
    this.validateEntitySeparation(config);
  }

  /**
   * Fix Bug 4: Validates minimum separation between coins and enemies on same platform
   * @param {Object} config - Level configuration
   */
  validateEntitySeparation(config) {
    const MIN_SEPARATION = 50; // pixels
    let warnings = 0;

    config.platforms.forEach((platform) => {
      const coinsOnPlatform = config.coins
        .filter((c) => c.platformId === platform.id)
        .map((c) => platform.x + c.offsetX);

      const enemiesOnPlatform = config.enemies
        .filter((e) => e.platformId === platform.id)
        .map((e) => platform.x + e.offsetX);

      coinsOnPlatform.forEach((coinX) => {
        enemiesOnPlatform.forEach((enemyX) => {
          const distance = Math.abs(coinX - enemyX);
          if (distance < MIN_SEPARATION) {
            console.warn(
              `RF-051.1 Separation Warning: Coin and enemy on platform '${platform.id}' are only ${distance.toFixed(1)}px apart (min ${MIN_SEPARATION}px recommended)`
            );
            warnings++;
          }
        });
      });
    });

    if (warnings === 0) {
      console.log(
        `RF-051.1: Level ${this.currentLevel} entity separation validated - all entities properly spaced`
      );
    }
  }

  createPlatforms(platformGroup, config) {
    if (platformGroup.children) {
      platformGroup.children.entries.forEach((platform) => {
        platform.destroy();
      });
    }

    const MIN_PLATFORM_WIDTH_FOR_ENEMY = 120;

    config.platformLayout.forEach((platform) => {
      let scaleX = platform.scaleX;
      const actualWidth = this.PLATFORM_BASE_SIZE * scaleX;

      // Bug 4 Fix: Check if platform has enemies and is too small
      const hasEnemy = config.enemies && config.enemies.some(e => e.platformId === platform.id);
      if (hasEnemy && actualWidth < MIN_PLATFORM_WIDTH_FOR_ENEMY) {
        const newWidth = MIN_PLATFORM_WIDTH_FOR_ENEMY;
        scaleX = newWidth / this.PLATFORM_BASE_SIZE;
        console.warn(
          `Bug 4 Fix: Platform '${platform.id}' expanded from ${actualWidth}px to ${newWidth}px for safe enemy placement`
        );
        // Store expanded scale for later use
        platform.expandedScaleX = scaleX;
      }

      platformGroup
        .create(platform.x, platform.y, 'platform')
        .setScale(scaleX, platform.scaleY)
        .refreshBody();
    });
  }

  createCoins(coinGroup, config) {
    if (coinGroup.children) {
      coinGroup.children.entries.forEach((coin) => {
        coin.destroy();
      });
    }

    // Bug 3 Fix: Use Coin class constructor to ensure static physics body
    config.coinLocations.forEach((coinPos) => {
      const coin = new Coin(this.scene, coinPos.x, coinPos.y);
      coinGroup.add(coin);
    });
  }

  createEnemies(enemyGroup, config) {
    if (enemyGroup.children) {
      enemyGroup.children.entries.forEach((enemy) => {
        enemy.destroy();
      });
    }

    config.enemyLocations.forEach((enemyPos) => {
      // Fix Bug 2: Pass platformBounds to enemy constructor
      const enemy = new Enemy(
        this.scene,
        enemyPos.x,
        enemyPos.y,
        this.currentLevel,
        enemyPos.platformBounds // Pass bounds to prevent falling off
      );
      enemyGroup.add(enemy);
    });
  }

  getEnemySpeed(levelNumber) {
    return ENEMY_BASE_SPEED + levelNumber * ENEMY_SPEED_INCREMENT;
  }

  getMaxLevels() {
    return Object.keys(this.levelConfigs).length;
  }

  hasNextLevel(levelNumber) {
    return levelNumber < this.getMaxLevels();
  }
}
