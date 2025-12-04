import { LevelManager } from '../js/managers/LevelManager.js';

describe('LevelManager', () => {
  let mockScene;
  let levelManager;

  beforeEach(() => {
    mockScene = {};
    levelManager = new LevelManager(mockScene);
  });

  test('should initialize with level 1', () => {
    expect(levelManager.currentLevel).toBe(1);
  });

  test('should load level config', () => {
    const config = levelManager.loadLevel(1);
    expect(config).toBeDefined();
    expect(config.platformLayout).toBeDefined();
    expect(config.coinLocations).toBeDefined();
    expect(config.enemyLocations).toBeDefined();
  });

  test('convertToAbsolutePositions includes platformBounds for enemies', () => {
    const config = levelManager.loadLevel(1);
    const enemy = config.enemyLocations[0];
    expect(enemy.platformBounds).toBeDefined();
    expect(enemy.platformBounds.left).toBeLessThan(enemy.platformBounds.right);
  });

  test('coins created are static and added to static group', () => {
    const config = levelManager.loadLevel(1);
    const staticGroup = { children: { entries: [] }, create: jest.fn((x, y, key) => ({ x, y, key, body: { static: true } })) };
    levelManager.createPlatforms(staticGroup, config); // ensure platforms exist

    const coinsGroup = { children: { entries: [] }, add: jest.fn((coin) => coinsGroup.children.entries.push(coin)) };
    levelManager.createCoins(coinsGroup, config);
    expect(coinsGroup.children.entries.length).toBeGreaterThan(0);
    const coin = coinsGroup.children.entries[0];
    expect(coin.body).toBeDefined();
    expect(coin.body.enable).toBe(false); // static bodies are not enabled for dynamic updates
  });

  test('should have 3 levels available', () => {
    expect(levelManager.getMaxLevels()).toBe(3);
  });

  test('should report next level availability', () => {
    expect(levelManager.hasNextLevel(1)).toBe(true);
    expect(levelManager.hasNextLevel(2)).toBe(true);
    expect(levelManager.hasNextLevel(3)).toBe(false);
  });

  test('should calculate enemy speed correctly', () => {
    const level1Speed = levelManager.getEnemySpeed(1);
    const level2Speed = levelManager.getEnemySpeed(2);
    expect(level2Speed).toBeGreaterThan(level1Speed);
  });

  test('should load different configs for different levels', () => {
    const config1 = levelManager.loadLevel(1);
    const config2 = levelManager.loadLevel(2);
    expect(config1.platformLayout.length).not.toBe(
      config2.platformLayout.length
    );
  });

  test('should create platforms correctly', () => {
    const mockGroup = {
      children: { entries: [] },
      create: jest.fn().mockReturnValue({
        setScale: jest.fn().mockReturnThis(),
        refreshBody: jest.fn(),
      }),
    };
    const config = levelManager.loadLevel(1);
    levelManager.createPlatforms(mockGroup, config);
    expect(mockGroup.create).toHaveBeenCalled();
  });

  test('should create coins correctly', () => {
    const mockGroup = {
      children: { entries: [] },
      add: jest.fn(), // Bug 3 Fix: Changed from create to add since we use new Coin()
    };
    
    // Mock the scene for Coin constructor
    mockScene.add = { existing: jest.fn() };
    mockScene.physics = { add: { existing: jest.fn() } };
    
    const config = levelManager.loadLevel(1);
    levelManager.createCoins(mockGroup, config);
    expect(mockGroup.add).toHaveBeenCalledTimes(config.coinLocations.length);
  });
});
