import { ENEMY_BASE_SPEED, ENEMY_SPEED_INCREMENT } from '../utils/constants.js';

export class Enemy extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x, y, levelNumber = 1) {
    super(scene, x, y, 'enemy');
    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.setCollideWorldBounds(true);
    this.setBounce(1);
    this.setScale(1);

    this.patrolLeft = x - 80;
    this.patrolRight = x + 80;
    this.direction = -1; // -1 = left, 1 = right
    this.speed = ENEMY_BASE_SPEED + (levelNumber * ENEMY_SPEED_INCREMENT);
    this.levelNumber = levelNumber;
  }

  update() {
    this.setVelocityX(this.direction * this.speed);

    // Change direction at patrol limits
    if (this.x <= this.patrolLeft && this.direction === -1) {
      this.direction = 1;
    } else if (this.x >= this.patrolRight && this.direction === 1) {
      this.direction = -1;
    }
  }

  setLevel(levelNumber) {
    this.levelNumber = levelNumber;
    this.speed = ENEMY_BASE_SPEED + (levelNumber * ENEMY_SPEED_INCREMENT);
  }

  getSpeed() {
    return this.speed;
  }
}
