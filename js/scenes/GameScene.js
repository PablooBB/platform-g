import { Player } from '../entities/Player.js';
// eslint-disable-next-line no-unused-vars
import { Coin } from '../entities/Coin.js';
import { Enemy } from '../entities/Enemy.js';
import { InputManager } from '../managers/InputManager.js';
import { CollisionManager } from '../managers/CollisionManager.js';
import { createPlaceholderGraphics } from '../utils/helpers.js';

export class GameScene extends Phaser.Scene {
  constructor() {
    super('GameScene');
    this.score = 0;
    this.currentLevel = 1;
  }

  preload() {
    // Crear sprites placeholder
    createPlaceholderGraphics(this, 'player', 32, 32, 0xFF0000); // Rojo
    createPlaceholderGraphics(this, 'platform', 32, 32, 0x808080); // Gris
    createPlaceholderGraphics(this, 'coin', 16, 16, 0xFFFF00); // Amarillo
    createPlaceholderGraphics(this, 'enemy', 32, 32, 0x0000FF); // Azul
  }

  create() {
    console.log('GameScene initialized - Level', this.currentLevel);

    // Crear plataformas
    this.platforms = this.physics.add.staticGroup();
    this.platforms.create(400, 550, 'platform')
      .setScale(4, 1)
      .refreshBody();
    this.platforms.create(100, 450, 'platform')
      .setScale(1.5, 1)
      .refreshBody();
    this.platforms.create(700, 400, 'platform')
      .setScale(1.5, 1)
      .refreshBody();

    // Crear jugador
    this.player = new Player(this, 100, 480);

    // Crear monedas
    this.coins = this.physics.add.group();
    this.coins.create(200, 350, 'coin');
    this.coins.create(400, 250, 'coin');
    this.coins.create(600, 300, 'coin');

    // Crear enemigos
    this.enemies = this.physics.add.group();
    const enemy1 = new Enemy(this, 300, 400, this.currentLevel);
    this.enemies.add(enemy1);
    const enemy2 = new Enemy(this, 600, 350, this.currentLevel);
    this.enemies.add(enemy2);

    // Crear input manager
    this.inputManager = new InputManager(this, this.player);

    // Crear collision manager
    this.collisionManager = new CollisionManager(this);
    this.collisionManager.setupPlatformCollisions(this.player, this.platforms);
    this.collisionManager.setupCoinCollisions(this.player, this.coins);
    this.collisionManager.setupEnemyDamageCollisions(this.player, this.enemies);
    this.collisionManager.setupEnemyPlatformCollisions(
      this.enemies,
      this.platforms
    );

    // Crear HUD
    this.createHUD();

    // Setup event listeners
    this.events.on('coinCollected', (newScore) => {
      console.log('Coin collected! Score:', newScore);
    });
    this.events.on('playerDamaged', () => {
      console.log('Player damaged! Lives:', this.player.lives);
    });
  }

  update() {
    this.inputManager.update();

    // Update enemies
    this.enemies.children.entries.forEach((enemy) => {
      enemy.update();
    });

    // Update HUD
    this.updateHUD();

    // Check if player fell off world
    if (this.player.y > this.sys.canvas.height) {
      this.player.respawn();
    }

    // Check level complete (all coins collected)
    if (this.coins.children.entries.length === 0) {
      console.log('Level complete!');
    }
  }

  createHUD() {
    this.livesText = this.add.text(10, 10, '', {
      font: '20px Arial',
      fill: '#FFFFFF',
    });

    this.scoreText = this.add.text(390, 10, '', {
      font: '20px Arial',
      fill: '#FFFFFF',
    });

    this.levelText = this.add.text(750, 10, '', {
      font: '20px Arial',
      fill: '#FFFFFF',
    });
  }

  updateHUD() {
    this.livesText.setText(`Vidas: ${this.player.lives}`);
    this.scoreText.setText(`Score: ${this.score}`);
    this.levelText.setText(`Level: ${this.currentLevel}`);
  }
}


