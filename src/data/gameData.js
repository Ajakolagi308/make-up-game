// Character data with diverse skin tones and hair types
export const characters = [
  // Girls
  { id: 1, name: 'Emma', gender: 'girl', skinTone: '#FFE4C4', hairColor: '#654321', hairType: 'straight', eyeColor: '#8B4513' },
  { id: 2, name: 'Sofia', gender: 'girl', skinTone: '#DEB887', hairColor: '#1C1C1C', hairType: 'curly', eyeColor: '#2F4F4F' },
  { id: 3, name: 'Mia', gender: 'girl', skinTone: '#FFDAB9', hairColor: '#FFD700', hairType: 'wavy', eyeColor: '#87CEEB' },
  { id: 4, name: 'Zara', gender: 'girl', skinTone: '#8B4513', hairColor: '#1C1C1C', hairType: 'braids', eyeColor: '#654321' },
  { id: 5, name: 'Lily', gender: 'girl', skinTone: '#FFE4E1', hairColor: '#FF6347', hairType: 'straight', eyeColor: '#32CD32' },
  { id: 6, name: 'Aisha', gender: 'girl', skinTone: '#CD853F', hairColor: '#2F4F4F', hairType: 'curly', eyeColor: '#8B4513' },
  { id: 7, name: 'Sakura', gender: 'girl', skinTone: '#FFEFD5', hairColor: '#1C1C1C', hairType: 'straight', eyeColor: '#2F4F4F' },
  { id: 8, name: 'Luna', gender: 'girl', skinTone: '#F5DEB3', hairColor: '#8B4513', hairType: 'wavy', eyeColor: '#6B8E23' },
  { id: 9, name: 'Nina', gender: 'girl', skinTone: '#D2691E', hairColor: '#1C1C1C', hairType: 'afro', eyeColor: '#654321' },
  { id: 10, name: 'Ella', gender: 'girl', skinTone: '#FFDEAD', hairColor: '#DAA520', hairType: 'ponytail', eyeColor: '#4682B4' },
  // Boys
  { id: 11, name: 'Leo', gender: 'boy', skinTone: '#FFE4C4', hairColor: '#8B4513', hairType: 'short', eyeColor: '#6B8E23' },
  { id: 12, name: 'Omar', gender: 'boy', skinTone: '#CD853F', hairColor: '#1C1C1C', hairType: 'short', eyeColor: '#654321' },
  { id: 13, name: 'Max', gender: 'boy', skinTone: '#FFDAB9', hairColor: '#FFD700', hairType: 'spiky', eyeColor: '#87CEEB' },
  { id: 14, name: 'Kai', gender: 'boy', skinTone: '#DEB887', hairColor: '#1C1C1C', hairType: 'short', eyeColor: '#2F4F4F' },
  { id: 15, name: 'Jayden', gender: 'boy', skinTone: '#8B4513', hairColor: '#1C1C1C', hairType: 'short', eyeColor: '#654321' },
];

// Nail colors
export const nailColors = [
  { id: 'red', color: '#FF6B6B', name: 'Red', unlocked: true },
  { id: 'pink', color: '#FFB6C1', name: 'Pink', unlocked: true },
  { id: 'purple', color: '#DDA0DD', name: 'Purple', unlocked: true },
  { id: 'blue', color: '#87CEEB', name: 'Blue', unlocked: true },
  { id: 'green', color: '#98FB98', name: 'Green', unlocked: false },
  { id: 'yellow', color: '#FFFF99', name: 'Yellow', unlocked: false },
  { id: 'orange', color: '#FFB347', name: 'Orange', unlocked: false },
  { id: 'glitter-pink', color: '#FFB6C1', name: 'Glitter Pink', unlocked: false, glitter: true },
  { id: 'glitter-purple', color: '#DDA0DD', name: 'Glitter Purple', unlocked: false, glitter: true },
  { id: 'rainbow', color: 'linear-gradient(90deg, #FF6B6B, #FFB347, #FFFF99, #98FB98, #87CEEB, #DDA0DD)', name: 'Rainbow', unlocked: false, special: true },
];

// Nail patterns
export const nailPatterns = [
  { id: 'none', icon: '⭕', name: 'None', unlocked: true },
  { id: 'hearts', icon: '💗', name: 'Hearts', unlocked: true },
  { id: 'stars', icon: '⭐', name: 'Stars', unlocked: true },
  { id: 'dots', icon: '🔵', name: 'Dots', unlocked: false },
  { id: 'stripes', icon: '📊', name: 'Stripes', unlocked: false },
  { id: 'flowers', icon: '🌸', name: 'Flowers', unlocked: false },
  { id: 'sparkles', icon: '✨', name: 'Sparkles', unlocked: false },
];

// Hair colors for dyeing
export const hairColors = [
  { id: 'natural', color: 'natural', name: 'Natural', unlocked: true },
  { id: 'pink-hair', color: '#FFB6C1', name: 'Pink', unlocked: true },
  { id: 'purple-hair', color: '#DDA0DD', name: 'Purple', unlocked: true },
  { id: 'blue-hair', color: '#87CEEB', name: 'Blue', unlocked: false },
  { id: 'rainbow-hair', color: 'rainbow', name: 'Rainbow', unlocked: false, special: true },
];

// Hairstyles
export const hairstyles = [
  { id: 'original', name: 'Original', icon: '👤', unlocked: true },
  { id: 'ponytail', name: 'Ponytail', icon: '🎀', unlocked: true },
  { id: 'braids', name: 'Braids', icon: '🌸', unlocked: true },
  { id: 'buns', name: 'Buns', icon: '🍡', unlocked: false },
  { id: 'wavy', name: 'Wavy', icon: '🌊', unlocked: false },
];

// Lipstick colors
export const lipColors = [
  { id: 'pink-lip', color: '#FFB6C1', name: 'Pink', unlocked: true },
  { id: 'red-lip', color: '#FF6B6B', name: 'Red', unlocked: true },
  { id: 'coral-lip', color: '#FF7F7F', name: 'Coral', unlocked: false },
  { id: 'berry-lip', color: '#8B008B', name: 'Berry', unlocked: false },
  { id: 'gloss', color: '#FFCCE5', name: 'Gloss', unlocked: false },
];

// Blush colors
export const blushColors = [
  { id: 'pink-blush', color: '#FFB6C1', name: 'Pink', unlocked: true },
  { id: 'peach-blush', color: '#FFDAB9', name: 'Peach', unlocked: true },
  { id: 'coral-blush', color: '#FF7F7F', name: 'Coral', unlocked: false },
];

// Eye shadow colors
export const eyeShadowColors = [
  { id: 'pink-eye', color: '#FFB6C1', name: 'Pink', unlocked: true },
  { id: 'purple-eye', color: '#E6E6FA', name: 'Purple', unlocked: true },
  { id: 'blue-eye', color: '#87CEEB', name: 'Blue', unlocked: false },
  { id: 'gold-eye', color: '#FFD700', name: 'Gold', unlocked: false },
  { id: 'green-eye', color: '#98FB98', name: 'Green', unlocked: false },
];

// Accessories
export const accessories = [
  { id: 'bow-pink', type: 'hairbow', color: '#FFB6C1', name: 'Pink Bow', icon: '🎀', unlocked: true },
  { id: 'bow-purple', type: 'hairbow', color: '#DDA0DD', name: 'Purple Bow', icon: '🎀', unlocked: true },
  { id: 'headband-sparkle', type: 'headband', color: '#FFD700', name: 'Sparkle Band', icon: '👑', unlocked: false },
  { id: 'flower-clip', type: 'clip', color: '#FFB6C1', name: 'Flower Clip', icon: '🌸', unlocked: true },
  { id: 'star-clip', type: 'clip', color: '#FFD700', name: 'Star Clip', icon: '⭐', unlocked: false },
  { id: 'earrings-heart', type: 'earrings', color: '#FFB6C1', name: 'Heart Earrings', icon: '💗', unlocked: false },
  { id: 'earrings-star', type: 'earrings', color: '#FFD700', name: 'Star Earrings', icon: '⭐', unlocked: false },
  { id: 'tiara', type: 'tiara', color: '#FFD700', name: 'Princess Tiara', icon: '👸', unlocked: false },
];

// Levels configuration
export const levels = [
  // Beginner levels (1-5) - No time limit
  { level: 1, timeLimit: null, requirements: [{ type: 'nails', color: 'pink' }], stars: 3, unlocks: [] },
  { level: 2, timeLimit: null, requirements: [{ type: 'nails', color: 'red' }], stars: 3, unlocks: ['green'] },
  { level: 3, timeLimit: null, requirements: [{ type: 'nails', color: 'pink', pattern: 'hearts' }], stars: 3, unlocks: ['dots'] },
  { level: 4, timeLimit: null, requirements: [{ type: 'lips', color: 'pink-lip' }], stars: 3, unlocks: [] },
  { level: 5, timeLimit: null, requirements: [{ type: 'nails', color: 'purple' }, { type: 'lips', color: 'red-lip' }], stars: 3, unlocks: ['yellow', 'coral-lip'] },

  // Intermediate levels (6-10) - 60 second time limit
  { level: 6, timeLimit: 60, requirements: [{ type: 'hair', action: 'wash' }, { type: 'hair', style: 'ponytail' }], stars: 3, unlocks: ['buns'] },
  { level: 7, timeLimit: 60, requirements: [{ type: 'nails', color: 'green', pattern: 'stars' }], stars: 3, unlocks: ['stripes'] },
  { level: 8, timeLimit: 60, requirements: [{ type: 'blush', color: 'pink-blush' }, { type: 'eyeshadow', color: 'pink-eye' }], stars: 3, unlocks: ['coral-blush'] },
  { level: 9, timeLimit: 60, requirements: [{ type: 'accessory', id: 'bow-pink' }], stars: 3, unlocks: ['headband-sparkle'] },
  { level: 10, timeLimit: 60, requirements: [{ type: 'nails', color: 'yellow' }, { type: 'hair', color: 'pink-hair' }], stars: 3, unlocks: ['blue-hair', 'orange'] },

  // Advanced levels (11-15) - 45 second time limit
  { level: 11, timeLimit: 45, requirements: [{ type: 'nails', color: 'blue', pattern: 'dots' }, { type: 'lips', color: 'coral-lip' }], stars: 3, unlocks: ['flowers'] },
  { level: 12, timeLimit: 45, requirements: [{ type: 'hair', action: 'wash' }, { type: 'hair', style: 'buns' }, { type: 'accessory', id: 'flower-clip' }], stars: 3, unlocks: ['star-clip'] },
  { level: 13, timeLimit: 45, requirements: [{ type: 'eyeshadow', color: 'purple-eye' }, { type: 'blush', color: 'peach-blush' }, { type: 'lips', color: 'pink-lip' }], stars: 3, unlocks: ['blue-eye'] },
  { level: 14, timeLimit: 45, requirements: [{ type: 'nails', color: 'orange', pattern: 'flowers' }], stars: 3, unlocks: ['sparkles', 'glitter-pink'] },
  { level: 15, timeLimit: 45, requirements: [{ type: 'full-makeover' }], stars: 3, unlocks: ['rainbow', 'tiara'] },

  // Expert levels (16-20) - 40 second time limit
  { level: 16, timeLimit: 40, requirements: [{ type: 'nails', color: 'glitter-pink', pattern: 'hearts' }, { type: 'hair', color: 'purple-hair' }], stars: 3, unlocks: ['glitter-purple'] },
  { level: 17, timeLimit: 40, requirements: [{ type: 'accessory', id: 'tiara' }, { type: 'eyeshadow', color: 'gold-eye' }, { type: 'lips', color: 'berry-lip' }], stars: 3, unlocks: ['earrings-heart'] },
  { level: 18, timeLimit: 40, requirements: [{ type: 'nails', color: 'glitter-purple', pattern: 'sparkles' }, { type: 'hair', style: 'wavy' }], stars: 3, unlocks: ['wavy', 'green-eye'] },
  { level: 19, timeLimit: 40, requirements: [{ type: 'full-makeover' }, { type: 'accessory', id: 'earrings-star' }], stars: 3, unlocks: ['earrings-star', 'rainbow-hair'] },
  { level: 20, timeLimit: 40, requirements: [{ type: 'nails', color: 'rainbow' }, { type: 'hair', color: 'rainbow-hair' }, { type: 'accessory', id: 'tiara' }], stars: 3, unlocks: ['gloss'] },
];

// Badges/Achievements
export const badges = [
  { id: 'first-customer', name: 'First Customer', icon: '🌟', description: 'Complete your first customer', condition: { type: 'levels', count: 1 } },
  { id: 'nail-artist', name: 'Nail Artist', icon: '💅', description: 'Paint 10 sets of nails', condition: { type: 'nails', count: 10 } },
  { id: 'hair-stylist', name: 'Hair Stylist', icon: '💇', description: 'Style 10 hairdos', condition: { type: 'hair', count: 10 } },
  { id: 'makeup-artist', name: 'Makeup Artist', icon: '💄', description: 'Complete 10 makeup looks', condition: { type: 'makeup', count: 10 } },
  { id: 'speed-demon', name: 'Speed Star', icon: '⚡', description: 'Finish 5 timed levels with 3 stars', condition: { type: 'timed-perfect', count: 5 } },
  { id: 'collector', name: 'Collector', icon: '🎨', description: 'Unlock 20 items', condition: { type: 'unlocks', count: 20 } },
  { id: 'apprentice', name: 'Apprentice', icon: '🌱', description: 'Complete level 5', condition: { type: 'levels', count: 5 } },
  { id: 'assistant', name: 'Assistant', icon: '💐', description: 'Complete level 10', condition: { type: 'levels', count: 10 } },
  { id: 'stylist', name: 'Stylist', icon: '👗', description: 'Complete level 15', condition: { type: 'levels', count: 15 } },
  { id: 'master', name: 'Master', icon: '👑', description: 'Complete level 20', condition: { type: 'levels', count: 20 } },
  { id: 'creative', name: 'Creative Soul', icon: '🎭', description: 'Save 5 looks in free mode', condition: { type: 'saved-looks', count: 5 } },
];

// Rank titles
export const ranks = [
  { minLevel: 0, title: 'Beginner', icon: '🌱', color: '#98FB98' },
  { minLevel: 5, title: 'Apprentice', icon: '🌸', color: '#FFB6C1' },
  { minLevel: 10, title: 'Assistant', icon: '💐', color: '#DDA0DD' },
  { minLevel: 15, title: 'Stylist', icon: '⭐', color: '#FFD700' },
  { minLevel: 20, title: 'Master', icon: '👑', color: '#FF69B4' },
];

// Sound effects (using Web Audio API tones)
export const soundEffects = {
  click: { frequency: 800, duration: 0.1, type: 'sine' },
  success: { frequency: 523.25, duration: 0.2, type: 'sine', sequence: [523.25, 659.25, 783.99] },
  star: { frequency: 1000, duration: 0.15, type: 'sine' },
  unlock: { frequency: 400, duration: 0.3, type: 'triangle', sequence: [400, 500, 600, 800] },
  paint: { frequency: 300, duration: 0.05, type: 'sawtooth' },
  bubble: { frequency: 600, duration: 0.1, type: 'sine' },
  applause: { frequency: 200, duration: 0.5, type: 'noise' },
  ding: { frequency: 880, duration: 0.2, type: 'sine' },
};

// Helper to get requirement icons for display
export const getRequirementIcon = (req) => {
  switch (req.type) {
    case 'nails':
      return { main: '💅', sub: req.pattern ? getPatternIcon(req.pattern) : null };
    case 'lips':
      return { main: '💋', sub: null };
    case 'blush':
      return { main: '🔴', sub: null };
    case 'eyeshadow':
      return { main: '👁️', sub: null };
    case 'hair':
      if (req.action === 'wash') return { main: '🧴', sub: null };
      if (req.style) return { main: '💇', sub: null };
      if (req.color) return { main: '🎨', sub: null };
      return { main: '💇', sub: null };
    case 'accessory':
      const acc = accessories.find(a => a.id === req.id);
      return { main: acc?.icon || '✨', sub: null };
    case 'full-makeover':
      return { main: '🌟', sub: '✨' };
    default:
      return { main: '❓', sub: null };
  }
};

const getPatternIcon = (pattern) => {
  const p = nailPatterns.find(np => np.id === pattern);
  return p?.icon || null;
};

// Get color swatch for requirements
export const getColorForRequirement = (req) => {
  if (req.color) {
    const allColors = [...nailColors, ...lipColors, ...blushColors, ...eyeShadowColors, ...hairColors];
    const found = allColors.find(c => c.id === req.color);
    return found?.color || '#FFB6C1';
  }
  return null;
};
