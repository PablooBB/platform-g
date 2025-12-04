export class MainMenuScene extends Phaser.Scene {
  constructor() {
    super('MainMenuScene');
  }

  create() {
    console.log('MainMenuScene create start');
    const centerX = this.cameras.main.width / 2;
    const centerY = this.cameras.main.height / 2;

    // Background for visibility
    this.add.rectangle(centerX, centerY, this.cameras.main.width, this.cameras.main.height, 0x111111).setOrigin(0.5);

    // Title
    this.add
      .text(centerX, 100, 'PLATFORM-G', {
        font: '48px Arial',
        fill: '#FFFFFF',
        align: 'center',
      })
      .setOrigin(0.5);

    // Subtitle
    this.add
      .text(centerX, 150, 'Recolector de Monedas', {
        font: '24px Arial',
        fill: '#FFFF00',
        align: 'center',
      })
      .setOrigin(0.5);

    // Play button
    const playButton = this.add
      .text(centerX, centerY - 50, 'JUGAR', {
        font: '32px Arial',
        fill: '#00FF00',
        padding: { x: 20, y: 10 },
      })
      .setOrigin(0.5)
      .setInteractive();

    let transitioning = false;
    playButton.on('pointerover', () => {
      if (!transitioning) playButton.setStyle({ fill: '#00FFFF' });
    });
    playButton.on('pointerout', () => {
      if (!transitioning) playButton.setStyle({ fill: '#00FF00' });
    });
    playButton.on('pointerdown', () => {
      if (transitioning) return;
      transitioning = true;
      playButton.setStyle({ fill: '#666666' });
      playButton.disableInteractive();
      // Ensure canvas/input focus before starting
      try {
        if (this.game && this.game.canvas && this.game.canvas.focus) {
          this.game.canvas.focus();
        }
        if (this.input && this.input.keyboard) {
          this.input.keyboard.enabled = true;
        }
      } catch (e) {
        // no-op
      }
      try {
        this.scene.start('GameScene', { level: 1, score: 0 });
      } catch (err) {
        console.error('Failed to start GameScene', err);
      }
      // Debounce: re-enable after short delay in case of failure
      this.time.delayedCall(500, () => {
        transitioning = false;
        playButton.setStyle({ fill: '#00FF00' });
        playButton.setInteractive();
      });
    });

    // Instructions
    this.add
      .text(centerX, centerY + 100, 'Flechas: Mover\nESPACIO: Saltar', {
        font: '18px Arial',
        fill: '#CCCCCC',
        align: 'center',
      })
      .setOrigin(0.5);
    console.log('MainMenuScene create end');
  }
}
