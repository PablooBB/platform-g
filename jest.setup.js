// Jest setup file - runs before tests
class MockSprite {
  constructor(scene, x, y, key) {
    this.scene = scene;
    this.x = x;
    this.y = y;
    this.key = key;
    this.alpha = 1;
    this.body = { velocity: { x: 0, y: 0 } };
  }
  setCollideWorldBounds() { return this; }
  setBounce() { return this; }
  setScale() { return this; }
  setVelocityY(value) { this.body.velocity.y = value; }
  setVelocityX(value) { this.body.velocity.x = value; }
  setPosition(x, y) { this.x = x; this.y = y; }
}

class MockScene {
  constructor(name) {
    this.sys = { settings: { key: name } };
  }
}

global.Phaser = {
  Scene: MockScene,
  Physics: {
    Arcade: {
      Sprite: MockSprite,
    },
  },
  Input: {
    Keyboard: {
      JustDown: jest.fn(() => false),
    },
  },
};
