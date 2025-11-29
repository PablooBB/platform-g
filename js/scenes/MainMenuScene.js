export class MainMenuScene extends Phaser.Scene {
  constructor() {
    super('MainMenuScene');
  }

  create() {
    const centerX = this.cameras.main.width / 2;
    const centerY = this.cameras.main.height / 2;

    // Title
    this.add.text(centerX, 100, 'PLATFORM-G', {
      font: '48px Arial',
      fill: '#FFFFFF',
      align: 'center',
    }).setOrigin(0.5);

    // Subtitle
    this.add.text(centerX, 150, 'Recolector de Monedas', {
      font: '24px Arial',
      fill: '#FFFF00',
      align: 'center',
    }).setOrigin(0.5);

    // Play button
    const playButton = this.add
      .text(centerX, centerY - 50, 'JUGAR', {
        font: '32px Arial',
        fill: '#00FF00',
        padding: { x: 20, y: 10 },
      })
      .setOrigin(0.5)
      .setInteractive();

    playButton.on('pointerover', () => {
      playButton.setStyle({ fill: '#00FFFF' });
    });
    playButton.on('pointerout', () => {
      playButton.setStyle({ fill: '#00FF00' });
    });
    playButton.on('pointerdown', () => {
      this.scene.start('GameScene');
    });

    // Instructions
    this.add
      .text(centerX, centerY + 100, 'Flechas: Mover\nESPACIO: Saltar', {
        font: '18px Arial',
        fill: '#CCCCCC',
        align: 'center',
      })
      .setOrigin(0.5);
  }
}
