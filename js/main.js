import { GAME_WIDTH, GAME_HEIGHT, GRAVITY } from './utils/constants.js';
import { BootScene } from './scenes/BootScene.js';
import { GameScene } from './scenes/GameScene.js';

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
  scene: [BootScene, GameScene],
  parent: 'game-container',
};

// eslint-disable-next-line no-unused-vars
const game = new Phaser.Game(config);
