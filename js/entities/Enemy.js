import { ENEMY_BASE_SPEED, ENEMY_SPEED_INCREMENT } from '../utils/constants.js';

export class Enemy extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x, y, levelNumber = 1, platformBounds = null) {
    super(scene, x, y, 'enemy');
    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.setCollideWorldBounds(true);
    this.setBounce(0); // Fix Bug 2: No bounce for precise control
    this.setScale(1);

    // Fix Bug 2: Use platform bounds if provided, with margin from edges
    if (platformBounds) {
      this.patrolLeft = platformBounds.left + 16; // 16px margin from edge
      this.patrolRight = platformBounds.right - 16;
    } else {
      // Fallback to old system
      this.patrolLeft = x - 80;
      this.patrolRight = x + 80;
    }

    this.direction = -1; // -1 = left, 1 = right
    this.speed = ENEMY_BASE_SPEED + levelNumber * ENEMY_SPEED_INCREMENT;
    this.levelNumber = levelNumber;
    this.platformBounds = platformBounds;
  }

  update() {
    // Fix Bug 2: Only move if touching ground (on platform)
    // Check if body and touching exist (for test compatibility)
    const isOnGround =
      this.body &&
      this.body.touching &&
      (this.body.touching.down || this.body.blocked.down);

    if (isOnGround || !this.body || !this.body.touching) {
      this.setVelocityX(this.direction * this.speed);

      // Change direction at patrol limits
      if (this.x <= this.patrolLeft && this.direction === -1) {
        this.direction = 1;
      } else if (this.x >= this.patrolRight && this.direction === 1) {
        this.direction = -1;
      }
    } else {
      // Not on platform, stop horizontal movement
      this.setVelocityX(0);
    }
  }

  setLevel(levelNumber) {
    this.levelNumber = levelNumber;
    this.speed = ENEMY_BASE_SPEED + levelNumber * ENEMY_SPEED_INCREMENT;
  }

  getSpeed() {
    return this.speed;
  }
}
