import { AudioManager } from '../js/managers/AudioManager.js';

describe('AudioManager', () => {
  let audioManager;
  let mockScene;

  beforeEach(() => {
    mockScene = {
      sound: {
        add: jest.fn(() => ({
          setVolume: jest.fn().mockReturnThis(),
          setLoop: jest.fn().mockReturnThis(),
          play: jest.fn().mockReturnThis(),
          stop: jest.fn().mockReturnThis(),
        })),
        get: jest.fn(() => ({
          setVolume: jest.fn(),
          stop: jest.fn(),
        })),
      },
    };

    audioManager = new AudioManager(mockScene);
  });

  test('should exist and initialize', () => {
    expect(audioManager).toBeDefined();
    expect(audioManager.soundsEnabled).toBe(true);
    expect(audioManager.musicEnabled).toBe(true);
  });

  test('should have sound config with all required sounds', () => {
    expect(audioManager.soundConfig.bgm).toBeDefined();
    expect(audioManager.soundConfig.coin).toBeDefined();
    expect(audioManager.soundConfig.enemy).toBeDefined();
    expect(audioManager.soundConfig.jump).toBeDefined();
    expect(audioManager.soundConfig.damage).toBeDefined();
  });

  test('should toggle sound effects', () => {
    expect(audioManager.soundsEnabled).toBe(true);
    audioManager.toggleSoundEffects();
    expect(audioManager.soundsEnabled).toBe(false);
    audioManager.toggleSoundEffects();
    expect(audioManager.soundsEnabled).toBe(true);
  });

  test('should toggle music', () => {
    expect(audioManager.musicEnabled).toBe(true);
    audioManager.toggleMusic();
    expect(audioManager.musicEnabled).toBe(false);
  });

  test('should set music volume', () => {
    audioManager.setMusicVolume(0.8);
    expect(audioManager.soundConfig.bgm.volume).toBe(0.8);

    // Volume should be clamped to 0-1
    audioManager.setMusicVolume(1.5);
    expect(audioManager.soundConfig.bgm.volume).toBe(1);

    audioManager.setMusicVolume(-0.5);
    expect(audioManager.soundConfig.bgm.volume).toBe(0);
  });

  test('should set effects volume', () => {
    audioManager.setEffectsVolume(0.6);
    expect(audioManager.soundConfig.coin.volume).toBe(0.6);
    expect(audioManager.soundConfig.enemy.volume).toBe(0.6);
    expect(audioManager.soundConfig.jump.volume).toBe(0.6);
  });

  test('should not play sound when disabled', () => {
    audioManager.soundsEnabled = false;
    audioManager.playSoundEffect('coin');
    expect(mockScene.sound.add).not.toHaveBeenCalled();
  });

  test('should warn when playing non-existent sound', () => {
    const consoleSpy = jest.spyOn(console, 'warn').mockImplementation();
    audioManager.playSoundEffect('invalid_sound');
    expect(consoleSpy).toHaveBeenCalledWith('Sound effect not found: invalid_sound');
    consoleSpy.mockRestore();
  });
});
