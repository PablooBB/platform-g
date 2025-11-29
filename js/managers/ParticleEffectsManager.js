export class ParticleEffectsManager {
  constructor(scene) {
    this.scene = scene;
    this.particleEmitters = [];
  }

  // Create coin collection effect
  createCoinCollectEffect(x, y) {
    // Create a simple flash effect at the coin position
    const graphics = this.scene.add.graphics();
    graphics.fillStyle(0xffff00, 0.5);
    graphics.fillCircle(x, y, 20);

    // Fade out the effect
    this.scene.tweens.add({
      targets: graphics,
      alpha: 0,
      duration: 300,
      onComplete: () => {
        graphics.destroy();
      },
    });
  }

  // Create damage effect - screen flash
  createDamageEffect() {
    const camera = this.scene.cameras.main;
    const flashDuration = 150;

    // Create a white overlay
    const overlay = this.scene.add.graphics();
    overlay.fillStyle(0xffffff, 0.5);
    overlay.fillRect(0, 0, camera.width, camera.height);
    overlay.setDepth(1000);

    // Fade out the flash
    this.scene.tweens.add({
      targets: overlay,
      alpha: 0,
      duration: flashDuration,
      onComplete: () => {
        overlay.destroy();
      },
    });
  }

  // Create enemy defeat effect
  createEnemyDefeatEffect(x, y) {
    // Create explosion-like effect with multiple particles
    const particles = [];
    const particleCount = 8;

    for (let i = 0; i < particleCount; i++) {
      const angle = (i / particleCount) * Math.PI * 2;
      const particle = this.scene.add.graphics();
      particle.fillStyle(0x0000ff, 1);
      particle.fillCircle(0, 0, 5);
      particle.setPosition(x, y);

      // Animate particle moving away
      this.scene.tweens.add({
        targets: particle,
        x: x + Math.cos(angle) * 80,
        y: y + Math.sin(angle) * 80,
        alpha: 0,
        duration: 400,
        onComplete: () => {
          particle.destroy();
        },
      });

      particles.push(particle);
    }

    return particles;
  }

  // Create jump effect
  createJumpEffect(player) {
    // Temporary player scale up
    const originalScale = player.scale;

    this.scene.tweens.add({
      targets: player,
      scaleY: originalScale * 0.8,
      duration: 100,
      onComplete: () => {
        this.scene.tweens.add({
          targets: player,
          scaleY: originalScale,
          duration: 100,
        });
      },
    });
  }

  // Create level complete effect
  createLevelCompleteEffect() {
    const camera = this.scene.cameras.main;
    const centerX = camera.centerX;
    const centerY = camera.centerY;

    // Create a pulsing circle effect
    const circle = this.scene.add.graphics();
    circle.fillStyle(0x00ff00, 0.3);
    circle.fillCircle(centerX, centerY, 50);
    circle.setDepth(999);

    this.scene.tweens.add({
      targets: circle,
      radius: 200,
      duration: 500,
      onComplete: () => {
        circle.destroy();
      },
    });
  }

  // Screen shake effect
  createShakeEffect(intensity = 10, duration = 200) {
    const camera = this.scene.cameras.main;
    const originalX = camera.scrollX;
    const originalY = camera.scrollY;

    this.scene.tweens.add({
      targets: camera,
      scrollX: { from: originalX - intensity, to: originalX + intensity },
      scrollY: { from: originalY - intensity, to: originalY + intensity },
      duration,
      repeat: 3,
      yoyo: true,
      onComplete: () => {
        camera.setScroll(originalX, originalY);
      },
    });
  }
}
