import { Enemy } from '../js/entities/Enemy.js';

describe('Enemy', () => {
  let mockScene;
  let enemy;

  beforeEach(() => {
    mockScene = {
      add: { existing: jest.fn() },
      physics: { add: { existing: jest.fn() } },
    };
    enemy = new Enemy(mockScene, 300, 400, 1);
  });

  test('should initialize with correct properties', () => {
    expect(enemy.x).toBe(300);
    expect(enemy.y).toBe(400);
    expect(enemy.levelNumber).toBe(1);
    expect(enemy.direction).toBe(-1);
  });

  test('should have correct patrol boundaries', () => {
    expect(enemy.patrolLeft).toBe(220); // 300 - 80
    expect(enemy.patrolRight).toBe(380); // 300 + 80
  });

  test('should calculate speed based on level', () => {
    expect(enemy.getSpeed()).toBe(120); // BASE_SPEED(100) + LEVEL_1(20)
  });

  test('should update speed when level changes', () => {
    enemy.setLevel(2);
    expect(enemy.getSpeed()).toBe(140); // BASE_SPEED(100) + LEVEL_2(40)
  });

  test('should change direction when reaching left patrol limit', () => {
    enemy.x = 220;
    enemy.direction = -1;
    enemy.update();
    expect(enemy.direction).toBe(1);
  });

  test('should change direction when reaching right patrol limit', () => {
    enemy.x = 380;
    enemy.direction = 1;
    enemy.update();
    expect(enemy.direction).toBe(-1);
  });

  test('update should set velocity based on direction and speed', () => {
    enemy.setVelocityX = jest.fn();
    enemy.update();
    expect(enemy.setVelocityX).toHaveBeenCalledWith(-120);
  });
});
