export class Coin extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x, y) {
    super(scene, x, y, 'coin');
    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.setBounce(0.2);
    this.setCollideWorldBounds(true);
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
