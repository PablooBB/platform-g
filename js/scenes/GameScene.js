import { Player } from '../entities/Player.js';
// eslint-disable-next-line no-unused-vars
import { Coin } from '../entities/Coin.js';
// eslint-disable-next-line no-unused-vars
import { Enemy } from '../entities/Enemy.js';
import { InputManager } from '../managers/InputManager.js';
import { CollisionManager } from '../managers/CollisionManager.js';
import { LevelManager } from '../managers/LevelManager.js';
import { AudioManager } from '../managers/AudioManager.js';
import { ParticleEffectsManager } from '../managers/ParticleEffectsManager.js';
import { createPlaceholderGraphics } from '../utils/helpers.js';

export class GameScene extends Phaser.Scene {
  constructor() {
    super('GameScene');
    this.score = 0;
    this.currentLevel = 1;
  }

  init(data) {
    // Accept level and score from previous scenes
    if (data && data.level) {
      this.currentLevel = data.level;
    }
    if (data && data.score !== undefined) {
      this.score = data.score;
    }
  }

  preload() {
    // Crear sprites placeholder
    createPlaceholderGraphics(this, 'player', 32, 32, 0xff0000); // Rojo
    createPlaceholderGraphics(this, 'platform', 32, 32, 0x808080); // Gris
    createPlaceholderGraphics(this, 'coin', 16, 16, 0xffff00); // Amarillo
    createPlaceholderGraphics(this, 'enemy', 32, 32, 0x0000ff); // Azul
  }

  create() {
    console.log('GameScene initialized - Level', this.currentLevel);

    // Create level manager
    this.levelManager = new LevelManager(this);
    const levelConfig = this.levelManager.loadLevel(this.currentLevel);

    // Crear plataformas
    this.platforms = this.physics.add.staticGroup();
    this.levelManager.createPlatforms(this.platforms, levelConfig);

    // Crear jugador
    this.player = new Player(this, 100, 480);

    // Crear monedas (static group to match static Coin bodies)
    this.coins = this.physics.add.staticGroup();
    this.levelManager.createCoins(this.coins, levelConfig);

    // Crear enemigos
    this.enemies = this.physics.add.group();
    this.levelManager.createEnemies(this.enemies, levelConfig);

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

    // Crear audio manager
    this.audioManager = new AudioManager(this);
    this.audioManager.preloadSounds();
    this.audioManager.playBackgroundMusic();

    // Crear particle effects manager
    this.particleEffects = new ParticleEffectsManager(this);

    // Crear HUD
    this.createHUD();

    // Setup event listeners
    this.events.on('coinCollected', (newScore) => {
      this.score = newScore;
      console.log('Coin collected! Score:', newScore);
      this.audioManager.playSoundEffect('coin');
      // Particle effect would be triggered from CollisionManager
    });
    this.events.on('playerDamaged', () => {
      console.log('Player damaged! Lives:', this.player.lives);
      this.audioManager.playSoundEffect('damage');
      this.particleEffects.createDamageEffect();
      if (this.player.lives <= 0) {
        this.endGame();
      }
    });
  }

  update() {
    try {
      if (this.inputManager && typeof this.inputManager.update === 'function') {
        this.inputManager.update();
      }

      // Update enemies safely
      if (this.enemies && this.enemies.children && this.enemies.children.entries) {
        this.enemies.children.entries.forEach((enemy) => {
          if (enemy && typeof enemy.update === 'function') {
            enemy.update();
          }
        });
      }

      // Update HUD
      if (typeof this.updateHUD === 'function') {
        this.updateHUD();
      }

      // Check if player fell off world
      if (this.player && this.player.y > this.sys.canvas.height) {
        this.player.respawn();
      }

      // Check level complete (all coins collected)
      if (this.coins && this.coins.children && this.coins.children.entries && this.coins.children.entries.length === 0) {
        console.log('Level complete!');
        this.completeLevel();
      }
    } catch (err) {
      console.error('GameScene update error:', err);
    }
  }

  completeLevel() {
    if (this.levelManager.hasNextLevel(this.currentLevel)) {
      // Transition to level complete screen
      this.scene.start('LevelCompleteScene', {
        score: this.score,
        level: this.currentLevel,
      });
    } else {
      // Game finished - all levels complete
      console.log('Game complete!');
      this.scene.start('GameOverScene', {
        score: this.score,
        level: this.currentLevel,
      });
    }
  }

  endGame() {
    // Player lost all lives
    this.scene.start('GameOverScene', {
      score: this.score,
      level: this.currentLevel,
    });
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
