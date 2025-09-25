// A central place to manage sound effects for the application.
// Sound effects are from the GameBoy Sound Effects Library by Pixel-Guy.
// https://github.com/Pixel-Guy/Gb-Sfx-Lib

const sounds = {
  login: 'https://cdn.jsdelivr.net/gh/Pixel-Guy/Gb-Sfx-Lib/Gb-Sfx-Lib/Wav/sfx_sounds_button1.wav',
  correctAnswer: 'https://cdn.jsdelivr.net/gh/Pixel-Guy/Gb-Sfx-Lib/Gb-Sfx-Lib/Wav/sfx_sounds_powerup18.wav',
  wrongAnswer: 'https://cdn.jsdelivr.net/gh/Pixel-Guy/Gb-Sfx-Lib/Gb-Sfx-Lib/Wav/sfx_sounds_error1.wav',
  pointGain: 'https://cdn.jsdelivr.net/gh/Pixel-Guy/Gb-Sfx-Lib/Gb-Sfx-Lib/Wav/sfx_coin_double1.wav',
  certificate: 'https://cdn.jsdelivr.net/gh/Pixel-Guy/Gb-Sfx-Lib/Gb-Sfx-Lib/Wav/sfx_sounds_fanfare2.wav',
  plant: 'https://cdn.jsdelivr.net/gh/Pixel-Guy/Gb-Sfx-Lib/Gb-Sfx-Lib/Wav/sfx_exp_short_hard2.wav',
  water: 'https://cdn.jsdelivr.net/gh/Pixel-Guy/Gb-Sfx-Lib/Gb-Sfx-Lib/Wav/sfx_movement_jump1.wav',
  harvest: 'https://cdn.jsdelivr.net/gh/Pixel-Guy/Gb-Sfx-Lib/Gb-Sfx-Lib/Wav/sfx_weapon_singleshot5.wav',
  levelUp: 'https://cdn.jsdelivr.net/gh/Pixel-Guy/Gb-Sfx-Lib/Gb-Sfx-Lib/Wav/sfx_sounds_fanfare3.wav',
  placePiece: 'https://cdn.jsdelivr.net/gh/Pixel-Guy/Gb-Sfx-Lib/Gb-Sfx-Lib/Wav/sfx_sounds_Blip6.wav',
  puzzleSolved: 'https://cdn.jsdelivr.net/gh/Pixel-Guy/Gb-Sfx-Lib/Gb-Sfx-Lib/Wav/sfx_stage_clear.wav',
  placeBlock: 'https://cdn.jsdelivr.net/gh/Pixel-Guy/Gb-Sfx-Lib/Gb-Sfx-Lib/Wav/sfx_sounds_Blip7.wav',
};

/**
 * Plays a sound effect from the predefined list.
 * @param soundName The name of the sound to play.
 */
export const playSound = (soundName: keyof typeof sounds) => {
  try {
    const audio = new Audio(sounds[soundName]);
    // Set a lower volume for less intrusive sounds
    audio.volume = 0.7; 
    audio.play().catch(e => console.error("Sound play failed. User interaction might be required.", e));
  } catch (e) {
    console.error("Could not create or play sound.", e);
  }
};
