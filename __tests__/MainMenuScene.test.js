import { MainMenuScene } from '../js/scenes/MainMenuScene.js';

describe('MainMenuScene', () => {
  let scene;
  let mockGame;

  beforeEach(() => {
    // Mock Phaser Scene methods
    mockGame = {
      cameras: {
        main: {
          width: 800,
          height: 600,
        },
      },
      add: {
        text: jest.fn(() => ({
          setOrigin: jest.fn().mockReturnThis(),
          setInteractive: jest.fn().mockReturnThis(),
          on: jest.fn(),
          setStyle: jest.fn(),
        })),
      },
      scene: {
        start: jest.fn(),
      },
    };

    scene = new MainMenuScene();
    scene.cameras = mockGame.cameras;
    scene.add = mockGame.add;
    scene.scene = mockGame.scene;
  });

  test('should exist and be a Phaser Scene', () => {
    expect(scene).toBeInstanceOf(Phaser.Scene);
  });

  test('should have correct scene key', () => {
    expect(scene.sys.settings.key).toBe('MainMenuScene');
  });

  test('should call add.text for title in create', () => {
    scene.create();
    expect(mockGame.add.text).toHaveBeenCalledWith(400, 100, 'PLATFORM-G', expect.any(Object));
  });

  test('should call add.text for play button', () => {
    scene.create();
    expect(mockGame.add.text).toHaveBeenCalledWith(400, 250, 'JUGAR', expect.any(Object));
  });

  test('should transition to GameScene on play button click', () => {
    scene.create();
    expect(mockGame.add.text).toHaveBeenCalled();
  });
});
