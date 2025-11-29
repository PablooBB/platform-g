import { ParticleEffectsManager } from '../js/managers/ParticleEffectsManager.js';

describe('ParticleEffectsManager', () => {
  let particleManager;
  let mockScene;
  let mockGraphics;

  beforeEach(() => {
    mockGraphics = {
      fillStyle: jest.fn().mockReturnThis(),
      fillCircle: jest.fn().mockReturnThis(),
      fillRect: jest.fn().mockReturnThis(),
      setPosition: jest.fn().mockReturnThis(),
      setDepth: jest.fn().mockReturnThis(),
      destroy: jest.fn(),
    };

    mockScene = {
      add: {
        graphics: jest.fn(() => mockGraphics),
      },
      cameras: {
        main: {
          width: 800,
          height: 600,
          centerX: 400,
          centerY: 300,
          scrollX: 0,
          scrollY: 0,
          setScroll: jest.fn(),
        },
      },
      tweens: {
        add: jest.fn((config) => {
          if (config.onComplete) {
            config.onComplete();
          }
          return { stop: jest.fn() };
        }),
      },
    };

    particleManager = new ParticleEffectsManager(mockScene);
  });

  test('should exist and initialize', () => {
    expect(particleManager).toBeDefined();
    expect(particleManager.particleEmitters).toEqual([]);
  });

  test('should create coin collect effect', () => {
    particleManager.createCoinCollectEffect(100, 100);
    expect(mockScene.add.graphics).toHaveBeenCalled();
    expect(mockScene.tweens.add).toHaveBeenCalled();
  });

  test('should create damage effect', () => {
    particleManager.createDamageEffect();
    expect(mockScene.add.graphics).toHaveBeenCalled();
    expect(mockGraphics.fillStyle).toHaveBeenCalledWith(0xffffff, 0.5);
    expect(mockGraphics.fillRect).toHaveBeenCalledWith(0, 0, 800, 600);
  });

  test('should create enemy defeat effect with particles', () => {
    const particles = particleManager.createEnemyDefeatEffect(100, 100);
    expect(Array.isArray(particles)).toBe(true);
    expect(particles.length).toBe(8);
    expect(mockScene.tweens.add).toHaveBeenCalled();
  });

  test('should create jump effect', () => {
    const mockPlayer = {
      scale: 1,
      x: 0,
      y: 0,
    };

    particleManager.createJumpEffect(mockPlayer);
    expect(mockScene.tweens.add).toHaveBeenCalled();
  });

  test('should create level complete effect', () => {
    particleManager.createLevelCompleteEffect();
    expect(mockScene.add.graphics).toHaveBeenCalled();
    expect(mockGraphics.fillStyle).toHaveBeenCalledWith(0x00ff00, 0.3);
  });

  test('should create screen shake effect', () => {
    particleManager.createShakeEffect(15, 300);
    expect(mockScene.tweens.add).toHaveBeenCalled();
    expect(mockScene.cameras.main.setScroll).toHaveBeenCalledWith(0, 0);
  });

  test('should use default intensity for shake effect', () => {
    particleManager.createShakeEffect();
    expect(mockScene.tweens.add).toHaveBeenCalled();
  });
});
