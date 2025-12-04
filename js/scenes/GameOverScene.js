export class GameOverScene extends Phaser.Scene {
  constructor() {
    super('GameOverScene');
  }

  init(data) {
    this.score = data.score || 0;
    this.level = data.level || 1;
  }

  create() {
    const centerX = this.cameras.main.width / 2;
    const centerY = this.cameras.main.height / 2;

    // Game Over title
    this.add
      .text(centerX, 80, 'GAME OVER', {
        font: '48px Arial',
        fill: '#FF0000',
        align: 'center',
      })
      .setOrigin(0.5);

    // Score display
    this.add
      .text(centerX, 150, `Puntuación: ${this.score}`, {
        font: '24px Arial',
        fill: '#FFFFFF',
        align: 'center',
      })
      .setOrigin(0.5);

    // Level display
    this.add
      .text(centerX, 200, `Nivel alcanzado: ${this.level}`, {
        font: '24px Arial',
        fill: '#FFFFFF',
        align: 'center',
      })
      .setOrigin(0.5);

    // Retry button
    const retryButton = this.add
      .text(centerX, centerY - 50, 'REINTENTAR', {
        font: '32px Arial',
        fill: '#00FF00',
        padding: { x: 20, y: 10 },
      })
      .setOrigin(0.5)
      .setInteractive();

    retryButton.on('pointerover', () => {
      retryButton.setStyle({ fill: '#00FFFF' });
    });
    retryButton.on('pointerout', () => {
      retryButton.setStyle({ fill: '#00FF00' });
    });
    retryButton.on('pointerdown', () => {
      this.scene.start('GameScene');
    });

    // Menu button
    const menuButton = this.add
      .text(centerX, centerY + 50, 'MENÚ PRINCIPAL', {
        font: '32px Arial',
        fill: '#FFFF00',
        padding: { x: 20, y: 10 },
      })
      .setOrigin(0.5)
      .setInteractive();

    menuButton.on('pointerover', () => {
      menuButton.setStyle({ fill: '#00FFFF' });
    });
    menuButton.on('pointerout', () => {
      menuButton.setStyle({ fill: '#FFFF00' });
    });
    menuButton.on('pointerdown', () => {
      this.scene.start('MainMenuScene');
    });
  }
}
