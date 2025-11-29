import { LevelCompleteScene } from '../js/scenes/LevelCompleteScene.js';

describe('LevelCompleteScene', () => {
  let scene;
  let mockGame;

  beforeEach(() => {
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

    scene = new LevelCompleteScene();
    scene.cameras = mockGame.cameras;
    scene.add = mockGame.add;
    scene.scene = mockGame.scene;
  });

  test('should exist and be a Phaser Scene', () => {
    expect(scene).toBeInstanceOf(Phaser.Scene);
  });

  test('should have correct scene key', () => {
    expect(scene.sys.settings.key).toBe('LevelCompleteScene');
  });

  test('should initialize with default score and level', () => {
    scene.init({});
    expect(scene.score).toBe(0);
    expect(scene.level).toBe(1);
    expect(scene.nextLevel).toBe(2);
  });

  test('should accept score and level from init data', () => {
    scene.init({ score: 150, level: 2 });
    expect(scene.score).toBe(150);
    expect(scene.level).toBe(2);
    expect(scene.nextLevel).toBe(3);
  });

  test('should display NIVEL COMPLETADO text', () => {
    scene.init({ score: 150, level: 2 });
    scene.create();
    expect(mockGame.add.text).toHaveBeenCalledWith(400, 80, 'NIVEL COMPLETADO', expect.any(Object));
  });

  test('should display current level and score', () => {
    scene.init({ score: 150, level: 2 });
    scene.create();
    expect(mockGame.add.text).toHaveBeenCalledWith(400, 150, 'Nivel: 2', expect.any(Object));
    expect(mockGame.add.text).toHaveBeenCalledWith(400, 200, 'Puntuación: 150', expect.any(Object));
  });

  test('should create continue button', () => {
    scene.init({ score: 150, level: 2 });
    scene.create();
    expect(mockGame.add.text).toHaveBeenCalledWith(400, 350, 'CONTINUAR', expect.any(Object));
  });
});
