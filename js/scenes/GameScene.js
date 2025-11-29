import { Player } from '../entities/Player.js';
import { InputManager } from '../managers/InputManager.js';
import { createPlaceholderGraphics } from '../utils/helpers.js';

export class GameScene extends Phaser.Scene {
  constructor() {
    super('GameScene');
  }

  preload() {
    // Crear sprites placeholder
    createPlaceholderGraphics(this, 'player', 32, 32, 0xFF0000); // Rojo
    createPlaceholderGraphics(this, 'platform', 32, 32, 0x808080); // Gris
  }

  create() {
    console.log('GameScene initialized');

    // Crear plataformas
    this.platforms = this.physics.add.staticGroup();
    this.platforms.create(400, 550, 'platform')
      .setScale(4, 1)
      .refreshBody();

    // Crear jugador
    this.player = new Player(this, 100, 450);

    // Crear input manager
    this.inputManager = new InputManager(this, this.player);

    // Configurar colisiones
    this.physics.add.collider(this.player, this.platforms, () => {
      this.player.setGrounded(true);
    });

    // Crear HUD
    this.createHUD();
  }

  update() {
    this.inputManager.update();
    this.updateHUD();
  }

  createHUD() {
    this.livesText = this.add.text(10, 10, '', {
      font: '20px Arial',
      fill: '#FFFFFF',
    });
  }

  updateHUD() {
    this.livesText.setText(`Vidas: ${this.player.lives}`);
  }
}

