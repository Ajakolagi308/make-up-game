// LocalStorage utility functions

const STORAGE_KEY = 'lille-salong-save';

const defaultSaveData = {
  currentLevel: 1,
  completedLevels: {},
  totalStars: 0,
  unlockedItems: {
    nailColors: ['red', 'pink', 'purple', 'blue'],
    nailPatterns: ['none', 'hearts', 'stars'],
    hairColors: ['natural', 'pink-hair', 'purple-hair'],
    hairstyles: ['original', 'ponytail', 'braids'],
    lipColors: ['pink-lip', 'red-lip'],
    blushColors: ['pink-blush', 'peach-blush'],
    eyeShadowColors: ['pink-eye', 'purple-eye'],
    accessories: ['bow-pink', 'bow-purple', 'flower-clip'],
  },
  badges: [],
  stats: {
    nailsCompleted: 0,
    hairCompleted: 0,
    makeupCompleted: 0,
    timedPerfect: 0,
    totalCustomers: 0,
  },
  savedLooks: [],
  settings: {
    soundEnabled: true,
    musicEnabled: true,
  },
};

export const loadGameData = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      // Merge with defaults to ensure all keys exist
      return {
        ...defaultSaveData,
        ...parsed,
        unlockedItems: {
          ...defaultSaveData.unlockedItems,
          ...parsed.unlockedItems,
        },
        stats: {
          ...defaultSaveData.stats,
          ...parsed.stats,
        },
        settings: {
          ...defaultSaveData.settings,
          ...parsed.settings,
        },
      };
    }
  } catch (e) {
    console.error('Failed to load save data:', e);
  }
  return { ...defaultSaveData };
};

export const saveGameData = (data) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return true;
  } catch (e) {
    console.error('Failed to save data:', e);
    return false;
  }
};

export const clearGameData = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
    return true;
  } catch (e) {
    console.error('Failed to clear data:', e);
    return false;
  }
};

export const unlockItem = (saveData, category, itemId) => {
  if (!saveData.unlockedItems[category]) {
    saveData.unlockedItems[category] = [];
  }
  if (!saveData.unlockedItems[category].includes(itemId)) {
    saveData.unlockedItems[category].push(itemId);
  }
  return saveData;
};

export const addBadge = (saveData, badgeId) => {
  if (!saveData.badges.includes(badgeId)) {
    saveData.badges.push(badgeId);
  }
  return saveData;
};

export const saveLook = (saveData, lookData) => {
  const look = {
    id: Date.now(),
    timestamp: new Date().toISOString(),
    ...lookData,
  };
  saveData.savedLooks.push(look);
  // Keep only last 20 looks
  if (saveData.savedLooks.length > 20) {
    saveData.savedLooks = saveData.savedLooks.slice(-20);
  }
  return saveData;
};

export const completeLevel = (saveData, level, stars) => {
  const prevStars = saveData.completedLevels[level] || 0;
  if (stars > prevStars) {
    saveData.totalStars += (stars - prevStars);
    saveData.completedLevels[level] = stars;
  }
  if (level >= saveData.currentLevel) {
    saveData.currentLevel = level + 1;
  }
  saveData.stats.totalCustomers++;
  return saveData;
};
