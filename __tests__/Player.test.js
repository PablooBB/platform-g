import { Player } from '../js/entities/Player.js';

describe('Player', () => {
  let mockScene;
  let player;

  beforeEach(() => {
    mockScene = {
      add: { existing: jest.fn() },
      physics: { add: { existing: jest.fn() } },
      time: { delayedCall: jest.fn((delay, callback) => callback()) },
    };
    player = new Player(mockScene, 100, 500);
  });

  test('should initialize with correct properties', () => {
    expect(player.lives).toBe(2);
    expect(player.initialX).toBe(100);
    expect(player.initialY).toBe(500);
    expect(player.isGrounded).toBe(false);
    expect(player.isInvulnerable).toBe(false);
  });

  test('jump should set velocity when grounded', () => {
    player.isGrounded = true;
    player.jump();
    expect(player.body.velocity.y).toBe(-400);
    expect(player.isGrounded).toBe(false);
  });

  test('jump should not work when not grounded', () => {
    player.isGrounded = false;
    player.jump();
    expect(player.body.velocity.y).toBe(0);
  });

  test('takeDamage should reduce lives', () => {
    player.takeDamage();
    expect(player.lives).toBe(1);
  });

  test('takeDamage should make player invulnerable temporarily', () => {
    // Mock the delayedCall to NOT call the callback immediately
    mockScene.time.delayedCall = jest.fn(); // Don't call callback
    player.takeDamage();
    expect(player.isInvulnerable).toBe(true);
  });

  test('isDead should return false when lives > 0', () => {
    expect(player.isDead()).toBe(false);
  });

  test('isDead should return true when lives = 0', () => {
    player.lives = 0;
    expect(player.isDead()).toBe(true);
  });

  test('respawn should reset position and lives', () => {
    player.lives = 0;
    player.alpha = 0.5;
    player.respawn();
    expect(player.x).toBe(100);
    expect(player.y).toBe(500);
    expect(player.lives).toBe(2);
    expect(player.alpha).toBe(1);
  });

  test('setGrounded should update isGrounded flag', () => {
    player.setGrounded(true);
    expect(player.isGrounded).toBe(true);
    player.setGrounded(false);
    expect(player.isGrounded).toBe(false);
  });
});
