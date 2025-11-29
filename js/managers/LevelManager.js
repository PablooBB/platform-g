import { ENEMY_BASE_SPEED, ENEMY_SPEED_INCREMENT } from '../utils/constants.js';
import { Enemy } from '../entities/Enemy.js';
// eslint-disable-next-line no-unused-vars
import { Coin } from '../entities/Coin.js';

export class LevelManager {
  constructor(scene) {
    this.scene = scene;
    this.currentLevel = 1;
    this.levelConfigs = {
      1: {
        platformLayout: [
          { x: 400, y: 550, scaleX: 4, scaleY: 1 },
          { x: 100, y: 450, scaleX: 1.5, scaleY: 1 },
          { x: 700, y: 400, scaleX: 1.5, scaleY: 1 },
        ],
        coinLocations: [
          { x: 200, y: 350 },
          { x: 400, y: 250 },
          { x: 600, y: 300 },
        ],
        enemyLocations: [
          { x: 300, y: 400 },
          { x: 600, y: 350 },
        ],
      },
      2: {
        platformLayout: [
          { x: 400, y: 550, scaleX: 4, scaleY: 1 },
          { x: 50, y: 450, scaleX: 1, scaleY: 1 },
          { x: 750, y: 400, scaleX: 1, scaleY: 1 },
          { x: 300, y: 300, scaleX: 1, scaleY: 1 },
          { x: 500, y: 250, scaleX: 1, scaleY: 1 },
        ],
        coinLocations: [
          { x: 100, y: 350 },
          { x: 300, y: 200 },
          { x: 500, y: 150 },
          { x: 700, y: 250 },
        ],
        enemyLocations: [
          { x: 200, y: 400 },
          { x: 450, y: 350 },
          { x: 650, y: 300 },
        ],
      },
      3: {
        platformLayout: [
          { x: 400, y: 550, scaleX: 4, scaleY: 1 },
          { x: 100, y: 480, scaleX: 1, scaleY: 1 },
          { x: 700, y: 480, scaleX: 1, scaleY: 1 },
          { x: 200, y: 350, scaleX: 1, scaleY: 1 },
          { x: 600, y: 350, scaleX: 1, scaleY: 1 },
          { x: 400, y: 200, scaleX: 1.5, scaleY: 1 },
        ],
        coinLocations: [
          { x: 100, y: 400 },
          { x: 200, y: 270 },
          { x: 400, y: 100 },
          { x: 600, y: 270 },
          { x: 700, y: 400 },
        ],
        enemyLocations: [
          { x: 150, y: 400 },
          { x: 400, y: 350 },
          { x: 650, y: 400 },
          { x: 300, y: 250 },
          { x: 500, y: 250 },
        ],
      },
    };
  }

  loadLevel(levelNumber) {
    this.currentLevel = levelNumber;
    const config = this.levelConfigs[levelNumber] || this.levelConfigs[1];
    return config;
  }

  createPlatforms(platformGroup, config) {
    if (platformGroup.children) {
      platformGroup.children.entries.forEach((platform) => {
        platform.destroy();
      });
    }

    config.platformLayout.forEach((platform) => {
      platformGroup
        .create(platform.x, platform.y, 'platform')
        .setScale(platform.scaleX, platform.scaleY)
        .refreshBody();
    });
  }

  createCoins(coinGroup, config) {
    if (coinGroup.children) {
      coinGroup.children.entries.forEach((coin) => {
        coin.destroy();
      });
    }

    config.coinLocations.forEach((coin) => {
      coinGroup.create(coin.x, coin.y, 'coin');
    });
  }

  createEnemies(enemyGroup, config) {
    if (enemyGroup.children) {
      enemyGroup.children.entries.forEach((enemy) => {
        enemy.destroy();
      });
    }

    config.enemyLocations.forEach((enemyPos) => {
      const enemy = new Enemy(
        this.scene,
        enemyPos.x,
        enemyPos.y,
        this.currentLevel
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
