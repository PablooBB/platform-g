import { GameOverScene } from '../js/scenes/GameOverScene.js';

describe('GameOverScene', () => {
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

    scene = new GameOverScene();
    scene.cameras = mockGame.cameras;
    scene.add = mockGame.add;
    scene.scene = mockGame.scene;
  });

  test('should exist and be a Phaser Scene', () => {
    expect(scene).toBeInstanceOf(Phaser.Scene);
  });

  test('should have correct scene key', () => {
    expect(scene.sys.settings.key).toBe('GameOverScene');
  });

  test('should initialize with default score and level', () => {
    scene.init({});
    expect(scene.score).toBe(0);
    expect(scene.level).toBe(1);
  });

  test('should accept score and level from init data', () => {
    scene.init({ score: 100, level: 2 });
    expect(scene.score).toBe(100);
    expect(scene.level).toBe(2);
  });

  test('should display GAME OVER text', () => {
    scene.init({ score: 100, level: 2 });
    scene.create();
    expect(mockGame.add.text).toHaveBeenCalledWith(400, 80, 'GAME OVER', expect.any(Object));
  });

  test('should display score and level', () => {
    scene.init({ score: 100, level: 2 });
    scene.create();
    expect(mockGame.add.text).toHaveBeenCalledWith(400, 150, 'Puntuación: 100', expect.any(Object));
    expect(mockGame.add.text).toHaveBeenCalledWith(400, 200, 'Nivel alcanzado: 2', expect.any(Object));
  });

  test('should create retry button', () => {
    scene.init({ score: 100, level: 2 });
    scene.create();
    expect(mockGame.add.text).toHaveBeenCalledWith(400, 250, 'REINTENTAR', expect.any(Object));
  });

  test('should create menu button', () => {
    scene.init({ score: 100, level: 2 });
    scene.create();
    expect(mockGame.add.text).toHaveBeenCalledWith(400, 350, 'MENÚ PRINCIPAL', expect.any(Object));
  });
});
