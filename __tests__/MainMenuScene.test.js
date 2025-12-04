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
    // Enhance mocks for focus and input enable
    scene.game = { canvas: { focus: jest.fn() } };
    scene.input = { keyboard: { enabled: false } };
    // Mock the play button to immediately invoke pointerdown handler
    scene.add.text = jest.fn(() => ({
      setOrigin: jest.fn().mockReturnThis(),
      setInteractive: jest.fn().mockReturnThis(),
      setStyle: jest.fn().mockReturnThis(),
      disableInteractive: jest.fn().mockReturnThis(),
      on: jest.fn((evt, cb) => { if (evt === 'pointerdown') { cb(); } }),
    }));
    scene.time = { delayedCall: jest.fn((ms, cb) => cb()) };

    scene.create();

    expect(scene.game.canvas.focus).toHaveBeenCalled();
    expect(scene.input.keyboard.enabled).toBe(true);
    expect(scene.scene.start).toHaveBeenCalledWith('GameScene', { level: 1, score: 0 });
  });
});
