import { PLAYER_SPEED } from '../utils/constants.js';

export class InputManager {
  constructor(scene, player) {
    this.scene = scene;
    this.player = player;
    this.keys = scene.input.keyboard.createCursorKeys();
    this.spaceKey = scene.input.keyboard.addKey('SPACE');
  }

  update() {
    // Handle horizontal movement
    if (this.keys.left.isDown) {
      this.player.setVelocityX(-PLAYER_SPEED);
    } else if (this.keys.right.isDown) {
      this.player.setVelocityX(PLAYER_SPEED);
    } else {
      this.player.setVelocityX(0);
    }

    // Handle jump
    if (Phaser.Input.Keyboard.JustDown(this.spaceKey)) {
      this.player.jump();
    }
  }
}
