export class CollisionManager {
  constructor(scene) {
    this.scene = scene;
  }

  setupCoinCollisions(player, coins) {
    this.scene.physics.add.overlap(
      player,
      coins,
      (playerObj, coinObj) => {
        // Fix Bug 3: Prevent freeze by checking if coin is already collected
        if (!coinObj || !coinObj.active || coinObj.collected) {
          return; // Exit if already processed
        }

        // Mark as collected BEFORE any other action
        coinObj.collected = true;

        // Disable physics immediately to prevent additional overlaps
        if (coinObj.body) {
          coinObj.body.enable = false;
        }

        // Update score
        this.scene.score += 10;
        this.scene.events.emit('coinCollected', this.scene.score);

        // Destroy after a frame to allow events to process
        this.scene.time.delayedCall(10, () => {
          if (coinObj && coinObj.destroy) {
            coinObj.destroy();
          }
        });
      },
      null,
      this
    );
  }

  setupEnemyDamageCollisions(player, enemies) {
    this.scene.physics.add.collider(
      player,
      enemies,
      (playerObj, enemyObj) => {
        // Validate objects and bodies are present/active
        if (!playerObj || !enemyObj) return;
        if (!playerObj.body || !enemyObj.body) return;
        if (enemyObj.active === false) return;

        // Check if player is hitting from above
        if (playerObj.body.velocity.y > 0 && playerObj.y < enemyObj.y) {
          // Player jumped on enemy - eliminate it safely
          // Disable enemy physics immediately to avoid further collisions this step
          try {
            if (enemyObj.body) {
              enemyObj.body.enable = false;
            }
          } catch (e) {
            // no-op
          }

          this.scene.events.emit('enemyDefeated', enemyObj);
          playerObj.setVelocityY(-200); // Bounce effect

          // Delay actual destroy slightly to avoid Phaser worldstep errors
          this.scene.time.delayedCall(10, () => {
            if (enemyObj && enemyObj.destroy) {
              enemyObj.destroy();
            }
          });
        } else {
          // Damage from side contact
          playerObj.takeDamage();
          this.scene.events.emit('playerDamaged');
        }
      },
      null,
      this
    );
  }

  setupPlatformCollisions(player, platforms) {
    this.scene.physics.add.collider(
      player,
      platforms,
      () => {
        // Bug 1 Fix: Set grounded when player lands on platform
        if (player.body && player.body.touching.down) {
          player.setGrounded(true);
        }
      },
      null,
      this
    );

    // Bug 1 Fix: Continuous ground detection
    // This runs every frame to check if player is on ground or world bounds
    // Only set up if physics.world exists (not in all test environments)
    if (this.scene.physics.world && this.scene.physics.world.on) {
      // Registration guard to prevent multiple listeners per scene lifecycle
      if (!this.scene._worldstepListenerRegistered) {
        this.scene._worldstepListenerRegistered = true;
        this._onWorldStep = () => {
          if (player.body) {
            // Prioritize world bounds before platforms
            if (player.body.blocked.down || player.body.touching.down) {
              player.setGrounded(true);
            } else {
              player.setGrounded(false);
            }
          }
        };
        this.scene.physics.world.on('worldstep', this._onWorldStep);

        // Ensure cleanup on scene shutdown/restart to avoid stale handlers
        this.scene.events.once('shutdown', () => {
          try {
            if (this.scene.physics.world && this._onWorldStep) {
              this.scene.physics.world.off('worldstep', this._onWorldStep);
            }
          } catch (e) {
            // no-op
          }
          this.scene._worldstepListenerRegistered = false;
          this._onWorldStep = null;
        });
      }
    }
  }

  setupEnemyPlatformCollisions(enemies, platforms) {
    this.scene.physics.add.collider(enemies, platforms, null, null, this);
  }
}
