import { GAME_WIDTH, GAME_HEIGHT, GRAVITY } from './utils/constants.js';
import { BootScene } from './scenes/BootScene.js';
import { GameScene } from './scenes/GameScene.js';
import { MainMenuScene } from './scenes/MainMenuScene.js';
import { GameOverScene } from './scenes/GameOverScene.js';
import { LevelCompleteScene } from './scenes/LevelCompleteScene.js';

const config = {
  type: Phaser.AUTO,
  width: GAME_WIDTH,
  height: GAME_HEIGHT,
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { y: GRAVITY },
      debug: false,
    },
  },
  scene: [BootScene, MainMenuScene, GameScene, GameOverScene, LevelCompleteScene],
  parent: 'game-container',
};

// eslint-disable-next-line no-unused-vars
const game = new Phaser.Game(config);
