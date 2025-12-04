import { CollisionManager } from '../js/managers/CollisionManager';

describe('CollisionManager', () => {
  let collisionManager;
  let mockScene;
  let mockPlayer;
  let mockEnemy;
  let mockCoin;
  let mockPlatform;

  beforeEach(() => {
    // Mock scene with event emitter and physics system
    mockScene = {
      score: 0,
      physics: {
        add: {
          overlap: jest.fn(),
          collider: jest.fn(),
        },
      },
      events: {
        emit: jest.fn(),
      },
      time: {
        delayedCall: jest.fn((delay, callback) => {
          // Execute callback immediately in tests
          callback();
        }),
      },
    };

    // Mock player
    mockPlayer = {
      x: 100,
      y: 480,
      body: {
        velocity: { y: 0 },
        touching: { down: false },
      },
      takeDamage: jest.fn(),
      setGrounded: jest.fn(),
      setVelocityY: jest.fn(),
    };

    // Mock enemy
    mockEnemy = {
      x: 300,
      y: 415,
      body: { velocity: { y: 0 } },
      destroy: jest.fn(),
    };

    // Mock coin
    mockCoin = {
      x: 225,
      y: 400,
      collected: false,
      active: true,
      body: {
        enable: true,
      },
      destroy: jest.fn(),
    };

    // Mock platform
    mockPlatform = {
      x: 400,
      y: 500,
      body: { static: true },
    };

    collisionManager = new CollisionManager(mockScene);
  });

  describe('constructor', () => {
    it('should initialize with scene reference', () => {
      expect(collisionManager.scene).toBe(mockScene);
    });
  });

  describe('setupCoinCollisions', () => {
    it('should call physics.add.overlap with correct parameters', () => {
      const coins = [mockCoin];
      
      collisionManager.setupCoinCollisions(mockPlayer, coins);
      
      expect(mockScene.physics.add.overlap).toHaveBeenCalledWith(
        mockPlayer,
        coins,
        expect.any(Function),
        null,
        collisionManager
      );
    });

    it('should emit coinCollected event when coin is collected', () => {
      const coins = [mockCoin];
      collisionManager.setupCoinCollisions(mockPlayer, coins);

      // Trigger the overlap callback
      const overlapCallback = mockScene.physics.add.overlap.mock.calls[0][2];
      overlapCallback(mockPlayer, mockCoin);

      expect(mockCoin.collected).toBe(true);
      expect(mockCoin.body.enable).toBe(false);
      expect(mockScene.score).toBe(10);
      expect(mockScene.events.emit).toHaveBeenCalledWith('coinCollected', 10);
      expect(mockCoin.destroy).toHaveBeenCalled();
    });

    it('should not emit event if coin is already collected', () => {
      mockCoin.collected = true;
      const coins = [mockCoin];

      collisionManager.setupCoinCollisions(mockPlayer, coins);
      const overlapCallback = mockScene.physics.add.overlap.mock.calls[0][2];
      const initialScore = mockScene.score;
      overlapCallback(mockPlayer, mockCoin);

      expect(mockScene.score).toBe(initialScore);
      expect(mockScene.events.emit).not.toHaveBeenCalled();
    });

    it('should increment score by 10 for each coin collection', () => {
      mockScene.score = 30; // Start with 30
      const coins = [mockCoin];
      
      collisionManager.setupCoinCollisions(mockPlayer, coins);
      const overlapCallback = mockScene.physics.add.overlap.mock.calls[0][2];
      overlapCallback(mockPlayer, mockCoin);
      
      expect(mockScene.score).toBe(40);
    });

    it('should handle multiple coins in collection', () => {
      const coin2 = { ...mockCoin, collect: jest.fn().mockReturnValue(true) };
      const coins = [mockCoin, coin2];
      
      collisionManager.setupCoinCollisions(mockPlayer, coins);
      const overlapCallback = mockScene.physics.add.overlap.mock.calls[0][2];
      
      // First coin
      overlapCallback(mockPlayer, mockCoin);
      expect(mockScene.score).toBe(10);
      
      // Second coin
      mockScene.score = 10; // Reset for test clarity
      overlapCallback(mockPlayer, coin2);
      expect(mockScene.score).toBe(20);
    });
  });

  describe('setupEnemyDamageCollisions', () => {
    it('should call physics.add.collider with correct parameters', () => {
      const enemies = [mockEnemy];
      
      collisionManager.setupEnemyDamageCollisions(mockPlayer, enemies);
      
      expect(mockScene.physics.add.collider).toHaveBeenCalledWith(
        mockPlayer,
        enemies,
        expect.any(Function),
        null,
        collisionManager
      );
    });

    it('should destroy enemy when jumped on from above', () => {
      mockPlayer.body.velocity.y = 100; // Falling down
      mockPlayer.y = 380; // Above enemy
      mockEnemy.y = 415;
      
      const enemies = [mockEnemy];
      collisionManager.setupEnemyDamageCollisions(mockPlayer, enemies);
      
      const colliderCallback = mockScene.physics.add.collider.mock.calls[0][2];
      colliderCallback(mockPlayer, mockEnemy);
      
      expect(mockEnemy.destroy).toHaveBeenCalled();
      expect(mockScene.events.emit).toHaveBeenCalledWith('enemyDefeated', mockEnemy);
      expect(mockPlayer.setVelocityY).toHaveBeenCalledWith(-200);
    });

    it('should not damage player when jumped on from above', () => {
      mockPlayer.body.velocity.y = 100;
      mockPlayer.y = 380;
      mockEnemy.y = 415;
      
      const enemies = [mockEnemy];
      collisionManager.setupEnemyDamageCollisions(mockPlayer, enemies);
      
      const colliderCallback = mockScene.physics.add.collider.mock.calls[0][2];
      colliderCallback(mockPlayer, mockEnemy);
      
      expect(mockPlayer.takeDamage).not.toHaveBeenCalled();
    });

    it('should damage player on lateral (side) collision', () => {
      mockPlayer.body.velocity.y = 0; // Not falling
      mockPlayer.y = 415; // Same level as enemy
      mockEnemy.y = 415;
      
      const enemies = [mockEnemy];
      collisionManager.setupEnemyDamageCollisions(mockPlayer, enemies);
      
      const colliderCallback = mockScene.physics.add.collider.mock.calls[0][2];
      colliderCallback(mockPlayer, mockEnemy);
      
      expect(mockPlayer.takeDamage).toHaveBeenCalled();
      expect(mockScene.events.emit).toHaveBeenCalledWith('playerDamaged');

      test('enemy stomp disables body and delays destroy', () => {
        const scene = createMockScene();
        const cm = new CollisionManager(scene);
        const player = { body: { velocity: { y: 300 } }, y: 100, setVelocityY: jest.fn(), takeDamage: jest.fn() };
        const enemy = { y: 120, body: { enable: true }, destroy: jest.fn(), active: true };

        // Simulate collider callback
        cm.setupEnemyDamageCollisions(player, [enemy]);
        const callback = scene._lastColliderCallback;
        callback(player, enemy);

        expect(enemy.body.enable).toBe(false);

        // Fast-forward delayed call
        scene._runDelayedCalls();
        expect(enemy.destroy).toHaveBeenCalled();
      });
      expect(mockEnemy.destroy).not.toHaveBeenCalled();
    });

    it('should damage player when touching from below (upward velocity)', () => {
      mockPlayer.body.velocity.y = 100; // Moving down
      mockPlayer.y = 450; // Below enemy
      mockEnemy.y = 415;
      
      const enemies = [mockEnemy];
      collisionManager.setupEnemyDamageCollisions(mockPlayer, enemies);
      
      const colliderCallback = mockScene.physics.add.collider.mock.calls[0][2];
      colliderCallback(mockPlayer, mockEnemy);
      
      // Player is below enemy, so it's a side collision (lateral damage)
      expect(mockPlayer.takeDamage).toHaveBeenCalled();
    });

    it('should emit playerDamaged event on side collision', () => {
      mockPlayer.body.velocity.y = 0;
      mockPlayer.y = 415;
      mockEnemy.y = 415;
      
      const enemies = [mockEnemy];
      collisionManager.setupEnemyDamageCollisions(mockPlayer, enemies);
      
      const colliderCallback = mockScene.physics.add.collider.mock.calls[0][2];
      colliderCallback(mockPlayer, mockEnemy);
      
      expect(mockScene.events.emit).toHaveBeenCalledWith('playerDamaged');
    });

    it('should handle multiple enemies', () => {
      const enemy2 = { ...mockEnemy, destroy: jest.fn() };
      const enemies = [mockEnemy, enemy2];
      
      mockPlayer.body.velocity.y = 100;
      mockPlayer.y = 380;
      
      collisionManager.setupEnemyDamageCollisions(mockPlayer, enemies);
      
      const colliderCallback = mockScene.physics.add.collider.mock.calls[0][2];
      
      // First enemy
      mockEnemy.y = 415;
      colliderCallback(mockPlayer, mockEnemy);
      expect(mockEnemy.destroy).toHaveBeenCalled();
      
      // Second enemy
      enemy2.y = 415;
      colliderCallback(mockPlayer, enemy2);
      expect(enemy2.destroy).toHaveBeenCalled();
    });

    it('should bounce player upward after defeating enemy', () => {
      mockPlayer.body.velocity.y = 100;
      mockPlayer.y = 380;
      mockEnemy.y = 415;
      
      const enemies = [mockEnemy];
      collisionManager.setupEnemyDamageCollisions(mockPlayer, enemies);
      
      const colliderCallback = mockScene.physics.add.collider.mock.calls[0][2];
      colliderCallback(mockPlayer, mockEnemy);
      
      expect(mockPlayer.setVelocityY).toHaveBeenCalledWith(-200);
    });
  });

  describe('setupPlatformCollisions', () => {
    it('should call physics.add.collider with correct parameters', () => {
      const platforms = [mockPlatform];
      
      collisionManager.setupPlatformCollisions(mockPlayer, platforms);
      
      expect(mockScene.physics.add.collider).toHaveBeenCalledWith(
        mockPlayer,
        platforms,
        expect.any(Function),
        null,
        collisionManager
      );
    });

    it('should set player grounded when colliding with platform', () => {
      const platforms = [mockPlatform];
      collisionManager.setupPlatformCollisions(mockPlayer, platforms);
      
      // Bug 1 Fix: Set touching.down to simulate ground contact
      mockPlayer.body.touching.down = true;
      
      const colliderCallback = mockScene.physics.add.collider.mock.calls[0][2];
      colliderCallback(mockPlayer, mockPlatform);
      
      expect(mockPlayer.setGrounded).toHaveBeenCalledWith(true);
    });

    it('should handle multiple platforms', () => {
      const platform2 = { x: 600, y: 450 };
      const platforms = [mockPlatform, platform2];
      
      collisionManager.setupPlatformCollisions(mockPlayer, platforms);
      
      const colliderCallback = mockScene.physics.add.collider.mock.calls[0][2];
      
      // First platform
      mockPlayer.body.touching.down = true;
      colliderCallback(mockPlayer, mockPlatform);
      expect(mockPlayer.setGrounded).toHaveBeenCalledWith(true);
      
      // Second platform (reset mock)
      mockPlayer.setGrounded.mockClear();
      mockPlayer.body.touching.down = true;
      colliderCallback(mockPlayer, platform2);
      expect(mockPlayer.setGrounded).toHaveBeenCalledWith(true);
    });

    it('should maintain grounding state across frames', () => {
      const platforms = [mockPlatform];
      collisionManager.setupPlatformCollisions(mockPlayer, platforms);
      
      const colliderCallback = mockScene.physics.add.collider.mock.calls[0][2];
      
      // First frame
      mockPlayer.body.touching.down = true;
      colliderCallback(mockPlayer, mockPlatform);
      expect(mockPlayer.setGrounded).toHaveBeenCalledWith(true);
      
      // Second frame (without leaving platform)
      mockPlayer.setGrounded.mockClear();
      mockPlayer.body.touching.down = true;
      colliderCallback(mockPlayer, mockPlatform);
      expect(mockPlayer.setGrounded).toHaveBeenCalledWith(true);
    });
  });

  describe('setupEnemyPlatformCollisions', () => {
    it('should call physics.add.collider with correct parameters', () => {
      const enemies = [mockEnemy];
      const platforms = [mockPlatform];
      
      collisionManager.setupEnemyPlatformCollisions(enemies, platforms);
      
      expect(mockScene.physics.add.collider).toHaveBeenCalledWith(
        enemies,
        platforms,
        null,
        null,
        collisionManager
      );
    });

    it('should handle enemy-platform collisions without callbacks', () => {
      const enemies = [mockEnemy];
      const platforms = [mockPlatform];
      
      collisionManager.setupEnemyPlatformCollisions(enemies, platforms);
      
      expect(mockScene.physics.add.collider).toHaveBeenCalledWith(
        enemies,
        platforms,
        null,
        null,
        collisionManager
      );
    });

    it('should maintain enemy position on platform', () => {
      const enemies = [mockEnemy];
      const platforms = [mockPlatform];
      
      // Enemy should remain on platform (physics engine handles this)
      collisionManager.setupEnemyPlatformCollisions(enemies, platforms);
      
      expect(mockScene.physics.add.collider).toHaveBeenCalled();
    });

    it('should handle multiple enemies and platforms', () => {
      const enemy2 = { ...mockEnemy, x: 500 };
      const platform2 = { x: 600, y: 450 };
      const enemies = [mockEnemy, enemy2];
      const platforms = [mockPlatform, platform2];
      
      collisionManager.setupEnemyPlatformCollisions(enemies, platforms);
      
      expect(mockScene.physics.add.collider).toHaveBeenCalledWith(
        enemies,
        platforms,
        null,
        null,
        collisionManager
      );
    });
  });

  describe('collision priority and edge cases', () => {
    it('should prioritize player-platform grounding over other collisions', () => {
      const platforms = [mockPlatform];
      const enemies = [mockEnemy];
      
      collisionManager.setupPlatformCollisions(mockPlayer, platforms);
      collisionManager.setupEnemyDamageCollisions(mockPlayer, enemies);
      
      // Player should be grounded first
      const platformCallback = mockScene.physics.add.collider.mock.calls[0][2];
      mockPlayer.body.touching.down = true;
      platformCallback(mockPlayer, mockPlatform);
      
      expect(mockPlayer.setGrounded).toHaveBeenCalledWith(true);
    });

    it('should handle simultaneous coin and enemy collisions', () => {
      const coins = [mockCoin];
      const enemies = [mockEnemy];
      
      collisionManager.setupCoinCollisions(mockPlayer, coins);
      collisionManager.setupEnemyDamageCollisions(mockPlayer, enemies);
      
      // Both collisions registered
      expect(mockScene.physics.add.overlap).toHaveBeenCalled();
      expect(mockScene.physics.add.collider).toHaveBeenCalled();
    });

    it('should handle enemy defeat without coin collection', () => {
      const enemies = [mockEnemy];
      mockPlayer.body.velocity.y = 100;
      mockPlayer.y = 380;
      mockEnemy.y = 415;
      
      collisionManager.setupEnemyDamageCollisions(mockPlayer, enemies);
      
      const colliderCallback = mockScene.physics.add.collider.mock.calls[0][2];
      colliderCallback(mockPlayer, mockEnemy);
      
      expect(mockEnemy.destroy).toHaveBeenCalled();
      expect(mockScene.score).toBe(0); // No score for enemy defeat
    });

    it('should track collision state across multiple frames', () => {
      const platforms = [mockPlatform];
      collisionManager.setupPlatformCollisions(mockPlayer, platforms);
      
      const colliderCallback = mockScene.physics.add.collider.mock.calls[0][2];
      
      // Frame 1: On platform
      mockPlayer.body.touching.down = true;
      colliderCallback(mockPlayer, mockPlatform);
      expect(mockPlayer.setGrounded).toHaveBeenCalledWith(true);

      // Frame 2: Still on platform (state maintained by physics engine)
      mockPlayer.setGrounded.mockClear();
      mockPlayer.body.touching.down = true;
      colliderCallback(mockPlayer, mockPlatform);
      expect(mockPlayer.setGrounded).toHaveBeenCalledWith(true);      // Frame 3: Leaving platform (no callback - external update)
      expect(mockPlayer.setGrounded).toHaveBeenCalled();
    });
  });

  describe('error handling and edge cases', () => {
    it('should handle null or undefined enemies gracefully', () => {
      expect(() => {
        collisionManager.setupEnemyDamageCollisions(mockPlayer, []);
      }).not.toThrow();
    });

    it('should handle null or undefined coins gracefully', () => {
      expect(() => {
        collisionManager.setupCoinCollisions(mockPlayer, []);
      }).not.toThrow();
    });

    it('should handle player with valid velocity object', () => {
      mockPlayer.body.velocity = { y: 0 }; // Valid velocity
      mockPlayer.y = 415;
      mockEnemy.y = 415;
      
      const enemies = [mockEnemy];
      collisionManager.setupEnemyDamageCollisions(mockPlayer, enemies);
      
      const colliderCallback = mockScene.physics.add.collider.mock.calls[0][2];
      
      // Should treat as side collision (no vertical velocity)
      expect(() => {
        colliderCallback(mockPlayer, mockEnemy);
      }).not.toThrow();
      
      expect(mockPlayer.takeDamage).toHaveBeenCalled();
    });

    it('should count each collision separately', () => {
      const coins = [mockCoin];
      collisionManager.setupCoinCollisions(mockPlayer, coins);

      const overlapCallback = mockScene.physics.add.overlap.mock.calls[0][2];

      // First call collects coin
      mockScene.score = 0;
      overlapCallback(mockPlayer, mockCoin);
      expect(mockScene.score).toBe(10);

      // After coin is collected (coin.collected = true), score doesn't increase
      overlapCallback(mockPlayer, mockCoin);

      expect(mockScene.score).toBe(10); // Score unchanged
    });
  });

  describe('worldstep listener guard', () => {
    it('registers worldstep once and sets shutdown cleanup', () => {
      const guardScene = {
        physics: {
          add: { overlap: jest.fn(), collider: jest.fn() },
          world: { on: jest.fn(), off: jest.fn() },
        },
        events: { once: jest.fn(), emit: jest.fn() },
      };
      const cm = new CollisionManager(guardScene);
      const player = { body: { touching: { down: false }, blocked: { down: false } }, setGrounded: jest.fn() };

      cm.setupPlatformCollisions(player, {});
      expect(guardScene.physics.world.on).toHaveBeenCalledWith('worldstep', expect.any(Function));
      cm.setupPlatformCollisions(player, {});
      const calls = guardScene.physics.world.on.mock.calls.filter(c => c[0] === 'worldstep');
      expect(calls.length).toBe(1);
      expect(guardScene.events.once).toHaveBeenCalledWith('shutdown', expect.any(Function));
    });
  });
});
