import { Coin } from '../js/entities/Coin.js';

describe('Coin', () => {
  let mockScene;
  let coin;

  beforeEach(() => {
    mockScene = {
      add: { existing: jest.fn() },
      physics: { add: { existing: jest.fn() } },
    };
    coin = new Coin(mockScene, 100, 200);
    coin.destroy = jest.fn(); // Mock destroy method
  });

  test('should initialize with correct properties', () => {
    expect(coin.x).toBe(100);
    expect(coin.y).toBe(200);
    expect(coin.collected).toBe(false);
  });

  test('collect should mark coin as collected and return true', () => {
    const result = coin.collect();
    expect(result).toBe(true);
    expect(coin.collected).toBe(true);
  });

  test('collect should return false if already collected', () => {
    coin.collect();
    const result = coin.collect();
    expect(result).toBe(false);
  });

  test('isCollected should return correct status', () => {
    expect(coin.isCollected()).toBe(false);
    coin.collect();
    expect(coin.isCollected()).toBe(true);
  });
});
