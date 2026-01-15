// Audio utility using Web Audio API

let audioContext = null;

const getAudioContext = () => {
  if (!audioContext) {
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
  }
  return audioContext;
};

// Play a simple tone
export const playTone = (frequency, duration, type = 'sine', volume = 0.3) => {
  try {
    const ctx = getAudioContext();
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, ctx.currentTime);

    gainNode.gain.setValueAtTime(volume, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + duration);
  } catch (e) {
    // Audio not supported or blocked
  }
};

// Play a sequence of tones (for melodies)
export const playSequence = (frequencies, duration = 0.15, type = 'sine', volume = 0.3) => {
  frequencies.forEach((freq, index) => {
    setTimeout(() => {
      playTone(freq, duration, type, volume);
    }, index * duration * 1000);
  });
};

// Sound effect presets
export const sounds = {
  click: () => playTone(800, 0.08, 'sine', 0.2),

  success: () => playSequence([523.25, 659.25, 783.99], 0.12, 'sine', 0.25),

  star: () => playSequence([880, 1100, 1320], 0.1, 'sine', 0.2),

  unlock: () => playSequence([400, 500, 600, 800], 0.15, 'triangle', 0.25),

  paint: () => playTone(350, 0.05, 'sawtooth', 0.1),

  bubble: () => {
    const freq = 400 + Math.random() * 400;
    playTone(freq, 0.1, 'sine', 0.15);
  },

  ding: () => playTone(880, 0.2, 'sine', 0.3),

  applause: () => {
    // Simulated applause with random noise-like tones
    for (let i = 0; i < 20; i++) {
      setTimeout(() => {
        playTone(200 + Math.random() * 300, 0.05, 'sawtooth', 0.05);
      }, i * 50);
    }
  },

  whoosh: () => {
    const ctx = getAudioContext();
    try {
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();

      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(400, ctx.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 0.2);

      gainNode.gain.setValueAtTime(0.2, ctx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.2);

      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);

      oscillator.start(ctx.currentTime);
      oscillator.stop(ctx.currentTime + 0.2);
    } catch (e) {
      // Ignore
    }
  },

  sparkle: () => {
    playSequence([1200, 1400, 1600, 1800], 0.08, 'sine', 0.15);
  },

  error: () => playSequence([300, 250], 0.15, 'square', 0.15),

  levelUp: () => {
    playSequence([392, 523.25, 659.25, 783.99, 1046.50], 0.15, 'sine', 0.3);
  },

  timer: () => playTone(440, 0.1, 'square', 0.15),

  timerWarning: () => playSequence([440, 520, 440, 520], 0.1, 'square', 0.2),
};

// Wrapper to check if sound is enabled
export const playSound = (soundName, enabled = true) => {
  if (enabled && sounds[soundName]) {
    // Resume audio context if suspended (browser autoplay policy)
    if (audioContext && audioContext.state === 'suspended') {
      audioContext.resume();
    }
    sounds[soundName]();
  }
};
