export class Coin extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x, y) {
    super(scene, x, y, 'coin');
    scene.add.existing(this);
    // Fix Bug 1: Make coins STATIC (true parameter) so they don't fall
    scene.physics.add.existing(this, true);

    // Remove bounce and collideWorldBounds (not needed for static bodies)
    this.setScale(0.5);
    this.collected = false;
  }

  collect() {
    if (!this.collected) {
      this.collected = true;
      if (this.destroy) {
        this.destroy();
      }
      return true;
    }
    return false;
  }

  isCollected() {
    return this.collected;
  }
}
