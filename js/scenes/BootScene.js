export class BootScene extends Phaser.Scene {
  constructor() {
    super('BootScene');
  }

  create() {
    console.log('BootScene initialized');
    // Transición a siguiente escena
    this.scene.start('MainMenuScene');
  }
}
