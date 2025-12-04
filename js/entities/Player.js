import {
  PLAYER_LIVES,
  INVULNERABILITY_TIME,
  PLAYER_JUMP_VELOCITY,
} from '../utils/constants.js';

export class Player extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x, y) {
    super(scene, x, y, 'player');
    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.setCollideWorldBounds(true);
    this.setBounce(0);
    this.setScale(1);

    this.lives = PLAYER_LIVES;
    this.initialX = x;
    this.initialY = y;
    this.isGrounded = false;
    this.isInvulnerable = false;
  }

  jump() {
    if (this.isGrounded) {
      this.setVelocityY(PLAYER_JUMP_VELOCITY);
      this.isGrounded = false;
    }
  }

  takeDamage() {
    if (this.isInvulnerable) {
      return;
    }

    this.lives--;
    this.isInvulnerable = true;
    this.alpha = 0.5;

    this.scene.time.delayedCall(INVULNERABILITY_TIME, () => {
      this.isInvulnerable = false;
      this.alpha = 1;
    });

    if (this.lives <= 0) {
      this.respawn();
    }
  }

  respawn() {
    this.setPosition(this.initialX, this.initialY);
    this.lives = PLAYER_LIVES;
    this.alpha = 1;
    this.isInvulnerable = false;
  }

  isDead() {
    return this.lives <= 0;
  }

  setGrounded(grounded) {
    this.isGrounded = grounded;
  }
}
