import { InputManager } from '../js/managers/InputManager.js';

describe('InputManager', () => {
  let mockScene;
  let mockPlayer;
  let inputManager;

  beforeEach(() => {
    mockPlayer = {
      setVelocityX: jest.fn(),
      jump: jest.fn(),
    };

    mockScene = {
      input: {
        keyboard: {
          createCursorKeys: jest.fn(() => ({
            left: { isDown: false },
            right: { isDown: false },
          })),
          addKey: jest.fn(),
        },
      },
    };

    global.Phaser = {
      Input: {
        Keyboard: {
          JustDown: jest.fn(() => false),
        },
      },
    };

    inputManager = new InputManager(mockScene, mockPlayer);
  });

  test('should initialize with keyboard keys', () => {
    expect(mockScene.input.keyboard.createCursorKeys).toHaveBeenCalled();
  });

  test('should move player left when left key is down', () => {
    inputManager.keys.left.isDown = true;
    inputManager.update();
    expect(mockPlayer.setVelocityX).toHaveBeenCalledWith(-200);
  });

  test('should move player right when right key is down', () => {
    inputManager.keys.right.isDown = true;
    inputManager.update();
    expect(mockPlayer.setVelocityX).toHaveBeenCalledWith(200);
  });

  test('should stop movement when no keys are down', () => {
    inputManager.keys.left.isDown = false;
    inputManager.keys.right.isDown = false;
    inputManager.update();
    expect(mockPlayer.setVelocityX).toHaveBeenCalledWith(0);
  });

  test('should call player jump when space is pressed', () => {
    global.Phaser.Input.Keyboard.JustDown = jest.fn(() => true);
    inputManager.update();
    expect(mockPlayer.jump).toHaveBeenCalled();
  });
});
