export class CollisionManager {
  constructor(scene) {
    this.scene = scene;
  }

  setupCoinCollisions(player, coins) {
    this.scene.physics.add.overlap(
      player,
      coins,
      (playerObj, coinObj) => {
        if (coinObj.collect()) {
          this.scene.score += 10;
          this.scene.events.emit('coinCollected', this.scene.score);
        }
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
        // Check if player is hitting from above
        if (
          playerObj.body.velocity.y > 0 &&
          playerObj.y < enemyObj.y
        ) {
          // Player jumped on enemy - eliminate it
          enemyObj.destroy();
          this.scene.events.emit('enemyDefeated', enemyObj);
          playerObj.setVelocityY(-200); // Bounce effect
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
        player.setGrounded(true);
      },
      null,
      this
    );
  }

  setupEnemyPlatformCollisions(enemies, platforms) {
    this.scene.physics.add.collider(
      enemies,
      platforms,
      null,
      null,
      this
    );
  }
}
