export class LevelCompleteScene extends Phaser.Scene {
  constructor() {
    super('LevelCompleteScene');
  }

  init(data) {
    this.score = data.score || 0;
    this.level = data.level || 1;
    this.nextLevel = this.level + 1;
  }

  create() {
    const centerX = this.cameras.main.width / 2;
    const centerY = this.cameras.main.height / 2;

    // Level Complete title
    this.add
      .text(centerX, 80, 'NIVEL COMPLETADO', {
        font: '48px Arial',
        fill: '#00FF00',
        align: 'center',
      })
      .setOrigin(0.5);

    // Current level display
    this.add
      .text(centerX, 150, `Nivel: ${this.level}`, {
        font: '24px Arial',
        fill: '#FFFFFF',
        align: 'center',
      })
      .setOrigin(0.5);

    // Score display
    this.add
      .text(centerX, 200, `Puntuación: ${this.score}`, {
        font: '24px Arial',
        fill: '#FFFFFF',
        align: 'center',
      })
      .setOrigin(0.5);

    // Continue button
    const continueButton = this.add
      .text(centerX, centerY + 50, 'CONTINUAR', {
        font: '32px Arial',
        fill: '#00FF00',
        padding: { x: 20, y: 10 },
      })
      .setOrigin(0.5)
      .setInteractive();

    continueButton.on('pointerover', () => {
      continueButton.setStyle({ fill: '#00FFFF' });
    });
    continueButton.on('pointerout', () => {
      continueButton.setStyle({ fill: '#00FF00' });
    });
    continueButton.on('pointerdown', () => {
      this.scene.start('GameScene', {
        level: this.nextLevel,
        score: this.score,
      });
    });
  }
}
