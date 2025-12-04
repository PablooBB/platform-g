export class AudioManager {
  constructor(scene) {
    this.scene = scene;
    this.soundConfig = {
      bgm: { key: 'bgm', volume: 0.5 },
      coin: { key: 'coin_collect', volume: 0.7 },
      enemy: { key: 'enemy_defeated', volume: 0.7 },
      jump: { key: 'jump', volume: 0.5 },
      damage: { key: 'damage', volume: 0.6 },
    };
    // Disable audio by default unless assets are preloaded
    this.soundsEnabled = false;
    this.musicEnabled = false;
  }

  // Preload sounds
  preloadSounds() {
    // Sound files would be loaded here
    // this.scene.load.audio('bgm', 'assets/sounds/bgm.mp3');
    // this.scene.load.audio('coin_collect', 'assets/sounds/coin_collect.mp3');
    // this.scene.load.audio('enemy_defeated', 'assets/sounds/enemy_defeated.mp3');
    // this.scene.load.audio('jump', 'assets/sounds/jump.mp3');
    // this.scene.load.audio('damage', 'assets/sounds/damage.mp3');
  }

  // Play a sound effect
  playSoundEffect(soundKey) {
    if (!this.soundsEnabled) return;

    // Ensure sound system and API exist
    if (!this.scene || !this.scene.sound || typeof this.scene.sound.add !== 'function') {
      return;
    }

    const config = this.soundConfig[soundKey];
    if (!config) {
      console.warn(`Sound effect not found: ${soundKey}`);
      return;
    }

    try {
      const sound = this.scene.sound.add(config.key);
      if (!sound) return;
      sound.setVolume(config.volume);
      sound.play();
      // eslint-disable-next-line no-unused-vars
    } catch (error) {
      // Gracefully handle missing sounds
      console.warn(`Could not play sound: ${soundKey}`);
    }
  }

  // Play background music
  playBackgroundMusic() {
    if (!this.musicEnabled) return;

    if (!this.scene || !this.scene.sound || typeof this.scene.sound.add !== 'function') {
      return;
    }

    try {
      const bgm = this.scene.sound.add('bgm');
      if (!bgm) return;
      bgm.setVolume(this.soundConfig.bgm.volume);
      bgm.setLoop(true);
      bgm.play();
      // eslint-disable-next-line no-unused-vars
    } catch (error) {
      console.warn('Could not play background music');
    }
  }

  // Stop background music
  stopBackgroundMusic() {
    try {
      const bgm = this.scene.sound.get('bgm');
      if (bgm) bgm.stop();
      // eslint-disable-next-line no-unused-vars
    } catch (error) {
      console.warn('Could not stop background music');
    }
  }

  // Toggle sound effects
  toggleSoundEffects() {
    this.soundsEnabled = !this.soundsEnabled;
    return this.soundsEnabled;
  }

  // Toggle music
  toggleMusic() {
    this.musicEnabled = !this.musicEnabled;
    if (this.musicEnabled) {
      this.playBackgroundMusic();
    } else {
      this.stopBackgroundMusic();
    }
    return this.musicEnabled;
  }

  // Set volume
  setMusicVolume(volume) {
    this.soundConfig.bgm.volume = Math.max(0, Math.min(1, volume));
    try {
      const bgm = this.scene.sound.get('bgm');
      if (bgm) bgm.setVolume(this.soundConfig.bgm.volume);
      // eslint-disable-next-line no-unused-vars
    } catch (error) {
      console.warn('Could not set music volume');
    }
  }

  // Set effects volume
  setEffectsVolume(volume) {
    const newVolume = Math.max(0, Math.min(1, volume));
    Object.keys(this.soundConfig).forEach((key) => {
      if (key !== 'bgm') {
        this.soundConfig[key].volume = newVolume;
      }
    });
  }
}
