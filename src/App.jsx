import { useState, useEffect, useRef } from 'react';
import { characters, nailColors, nailPatterns, hairColors, hairstyles,
         lipColors, blushColors, eyeShadowColors, accessories, levels,
         badges, ranks, getRequirementIcon, getColorForRequirement } from './data/gameData';
import { loadGameData, saveGameData, unlockItem, addBadge, saveLook, completeLevel } from './utils/storage';
import { playSound } from './utils/audio';

// ==================== HELPER COMPONENTS ====================

// Large colorful button for kids
const BigButton = ({ onClick, children, color = 'pink', disabled = false, className = '' }) => {
  const colors = {
    pink: 'bg-pink-300 hover:bg-pink-400 active:bg-pink-500',
    purple: 'bg-purple-300 hover:bg-purple-400 active:bg-purple-500',
    mint: 'bg-green-300 hover:bg-green-400 active:bg-green-500',
    yellow: 'bg-yellow-300 hover:bg-yellow-400 active:bg-yellow-500',
    blue: 'bg-blue-300 hover:bg-blue-400 active:bg-blue-500',
    white: 'bg-white hover:bg-gray-100 active:bg-gray-200',
    gray: 'bg-gray-300 hover:bg-gray-400 active:bg-gray-500',
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`min-w-[60px] min-h-[60px] px-6 py-4 rounded-2xl text-2xl font-bold
        shadow-lg transform transition-all duration-150 no-select
        ${colors[color]} ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105'}
        ${className}`}
    >
      {children}
    </button>
  );
};

// Home button that's always visible
const HomeButton = ({ onClick, soundEnabled }) => (
  <button
    onClick={() => { playSound('click', soundEnabled); onClick(); }}
    className="fixed top-4 left-4 z-50 w-14 h-14 bg-white rounded-full shadow-lg
      flex items-center justify-center text-3xl hover:scale-110 transition-transform"
  >
    🏠
  </button>
);

// Sound toggle button
const SoundButton = ({ enabled, onClick }) => (
  <button
    onClick={onClick}
    className="fixed top-4 right-4 z-50 w-14 h-14 bg-white rounded-full shadow-lg
      flex items-center justify-center text-2xl hover:scale-110 transition-transform"
  >
    {enabled ? '🔊' : '🔇'}
  </button>
);

// Stars display
const Stars = ({ count, max = 3, size = 'text-3xl' }) => (
  <div className="flex gap-1">
    {[...Array(max)].map((_, i) => (
      <span key={i} className={`${size} ${i < count ? 'opacity-100' : 'opacity-30'}`}>
        ⭐
      </span>
    ))}
  </div>
);

// Timer display
const Timer = ({ seconds, warning = false }) => {
  const percent = Math.max(0, seconds / 60 * 100);
  return (
    <div className="flex flex-col items-center gap-2">
      <div className={`text-4xl font-bold ${warning ? 'text-red-500 animate-pulse' : 'text-gray-600'}`}>
        {seconds}
      </div>
      <div className="w-32 h-4 bg-gray-200 rounded-full overflow-hidden">
        <div
          className={`h-full transition-all duration-1000 rounded-full ${warning ? 'bg-red-400' : 'bg-green-400'}`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
};

// Loading/Drying animation
const LoadingAnimation = ({ type, onComplete, soundEnabled }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 300);
          return 100;
        }
        if (type === 'bubble' && Math.random() > 0.7) {
          playSound('bubble', soundEnabled);
        }
        return p + 4;
      });
    }, 200);
    return () => clearInterval(interval);
  }, [onComplete, type, soundEnabled]);

  const icons = {
    dry: ['💨', '✨', '💅'],
    wash: ['🧴', '💧', '🫧'],
    bubble: ['🫧', '💭', '✨'],
  };
  const currentIcons = icons[type] || icons.dry;

  return (
    <div className="fixed inset-0 bg-white/90 flex flex-col items-center justify-center z-40">
      <div className="text-6xl mb-8 flex gap-4">
        {currentIcons.map((icon, i) => (
          <span
            key={i}
            className="animate-bounce"
            style={{ animationDelay: `${i * 0.2}s` }}
          >
            {icon}
          </span>
        ))}
      </div>
      <div className="w-64 h-6 bg-gray-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-pink-400 to-purple-400 transition-all duration-200 rounded-full"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="mt-4 text-2xl text-gray-600">
        {type === 'dry' && '💅 Drying...'}
        {type === 'wash' && '🧴 Washing...'}
        {type === 'bubble' && '🫧 Bubbles!'}
      </p>
    </div>
  );
};

// Color picker
const ColorPicker = ({ colors, selected, onSelect, unlockedIds, soundEnabled }) => (
  <div className="flex flex-wrap gap-3 justify-center p-4">
    {colors.map(color => {
      const isUnlocked = unlockedIds.includes(color.id);
      const isSelected = selected === color.id;
      return (
        <button
          key={color.id}
          onClick={() => {
            if (isUnlocked) {
              playSound('click', soundEnabled);
              onSelect(color.id);
            }
          }}
          disabled={!isUnlocked}
          className={`w-14 h-14 rounded-full transition-all duration-200 shadow-md
            ${isSelected ? 'ring-4 ring-yellow-400 scale-110' : ''}
            ${!isUnlocked ? 'opacity-40' : 'hover:scale-110'}
            ${color.glitter ? 'glitter' : ''}`}
          style={{
            background: color.color.startsWith('linear') ? color.color : color.color,
          }}
        >
          {!isUnlocked && <span className="text-xl">🔒</span>}
          {color.glitter && isUnlocked && <span className="text-xl">✨</span>}
        </button>
      );
    })}
  </div>
);

// Pattern picker
const PatternPicker = ({ patterns, selected, onSelect, unlockedIds, soundEnabled }) => (
  <div className="flex flex-wrap gap-3 justify-center p-4">
    {patterns.map(pattern => {
      const isUnlocked = unlockedIds.includes(pattern.id);
      const isSelected = selected === pattern.id;
      return (
        <button
          key={pattern.id}
          onClick={() => {
            if (isUnlocked) {
              playSound('click', soundEnabled);
              onSelect(pattern.id);
            }
          }}
          disabled={!isUnlocked}
          className={`w-14 h-14 rounded-xl bg-white transition-all duration-200 shadow-md text-2xl
            ${isSelected ? 'ring-4 ring-yellow-400 scale-110' : ''}
            ${!isUnlocked ? 'opacity-40' : 'hover:scale-110'}`}
        >
          {isUnlocked ? pattern.icon : '🔒'}
        </button>
      );
    })}
  </div>
);

// ==================== CHARACTER SVG ====================

const CharacterFace = ({ character, makeup = {}, scale = 1, showAccessories = true }) => {
  const { skinTone, hairColor, eyeColor, hairType } = character;
  const { nailColor, nailPattern, lipColor, blushColor, eyeShadowColor,
          hairDye, hairstyle, accessoryList = [] } = makeup;

  const displayHairColor = hairDye === 'rainbow'
    ? 'url(#rainbowGradient)'
    : hairDye && hairDye !== 'natural'
      ? hairColors.find(h => h.id === hairDye)?.color || hairColor
      : hairColor;

  const getHairPath = () => {
    const style = hairstyle || hairType;
    switch(style) {
      case 'ponytail':
        return (
          <>
            <ellipse cx="100" cy="50" rx="55" ry="35" fill={displayHairColor} />
            <path d="M 145 55 Q 170 60 165 120 Q 160 140 155 135" stroke={displayHairColor} strokeWidth="15" fill="none" />
          </>
        );
      case 'braids':
        return (
          <>
            <ellipse cx="100" cy="50" rx="55" ry="35" fill={displayHairColor} />
            <path d="M 55 60 Q 45 100 50 140" stroke={displayHairColor} strokeWidth="12" fill="none" />
            <path d="M 145 60 Q 155 100 150 140" stroke={displayHairColor} strokeWidth="12" fill="none" />
          </>
        );
      case 'buns':
        return (
          <>
            <ellipse cx="100" cy="50" rx="55" ry="35" fill={displayHairColor} />
            <circle cx="60" cy="35" r="18" fill={displayHairColor} />
            <circle cx="140" cy="35" r="18" fill={displayHairColor} />
          </>
        );
      case 'afro':
        return <ellipse cx="100" cy="55" rx="70" ry="55" fill={displayHairColor} />;
      case 'wavy':
        return (
          <>
            <ellipse cx="100" cy="50" rx="55" ry="35" fill={displayHairColor} />
            <path d="M 50 60 Q 40 90 50 120 Q 60 150 50 180" stroke={displayHairColor} strokeWidth="15" fill="none" />
            <path d="M 150 60 Q 160 90 150 120 Q 140 150 150 180" stroke={displayHairColor} strokeWidth="15" fill="none" />
          </>
        );
      case 'short':
      case 'spiky':
        return (
          <>
            <ellipse cx="100" cy="55" rx="50" ry="30" fill={displayHairColor} />
            {style === 'spiky' && (
              <>
                <path d="M 80 30 L 85 45" stroke={displayHairColor} strokeWidth="8" />
                <path d="M 100 25 L 100 40" stroke={displayHairColor} strokeWidth="8" />
                <path d="M 120 30 L 115 45" stroke={displayHairColor} strokeWidth="8" />
              </>
            )}
          </>
        );
      default:
        return <ellipse cx="100" cy="50" rx="55" ry="35" fill={displayHairColor} />;
    }
  };

  const renderAccessory = (acc) => {
    const accessory = accessories.find(a => a.id === acc);
    if (!accessory) return null;

    switch(accessory.type) {
      case 'hairbow':
        return (
          <g key={acc} transform="translate(100, 25)">
            <path d="M -15 0 Q -20 -10 -10 -5 L 0 0 L -10 5 Q -20 10 -15 0" fill={accessory.color} />
            <path d="M 15 0 Q 20 -10 10 -5 L 0 0 L 10 5 Q 20 10 15 0" fill={accessory.color} />
            <circle cx="0" cy="0" r="4" fill={accessory.color} />
          </g>
        );
      case 'headband':
        return (
          <path key={acc} d="M 50 45 Q 100 30 150 45" stroke={accessory.color} strokeWidth="6" fill="none" />
        );
      case 'clip':
        return (
          <g key={acc} transform="translate(145, 55)">
            <circle r="10" fill={accessory.color} />
            <text x="0" y="5" textAnchor="middle" fontSize="12">{accessory.icon}</text>
          </g>
        );
      case 'earrings':
        return (
          <g key={acc}>
            <circle cx="48" cy="100" r="6" fill={accessory.color} />
            <circle cx="152" cy="100" r="6" fill={accessory.color} />
          </g>
        );
      case 'tiara':
        return (
          <g key={acc} transform="translate(100, 20)">
            <path d="M -30 10 L -15 -5 L 0 5 L 15 -5 L 30 10" stroke={accessory.color} strokeWidth="4" fill="none" />
            <circle cx="0" cy="0" r="5" fill={accessory.color} />
          </g>
        );
      default:
        return null;
    }
  };

  return (
    <svg viewBox="0 0 200 200" style={{ transform: `scale(${scale})` }} className="w-full h-full">
      <defs>
        <linearGradient id="rainbowGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FF6B6B" />
          <stop offset="25%" stopColor="#FFD93D" />
          <stop offset="50%" stopColor="#6BCB77" />
          <stop offset="75%" stopColor="#4D96FF" />
          <stop offset="100%" stopColor="#9B59B6" />
        </linearGradient>
      </defs>

      {/* Hair back */}
      {getHairPath()}

      {/* Face */}
      <ellipse cx="100" cy="100" rx="50" ry="55" fill={skinTone} />

      {/* Ears */}
      <ellipse cx="52" cy="100" rx="8" ry="12" fill={skinTone} />
      <ellipse cx="148" cy="100" rx="8" ry="12" fill={skinTone} />

      {/* Blush */}
      {blushColor && (
        <>
          <ellipse cx="70" cy="110" rx="12" ry="8" fill={blushColors.find(b => b.id === blushColor)?.color} opacity="0.5" />
          <ellipse cx="130" cy="110" rx="12" ry="8" fill={blushColors.find(b => b.id === blushColor)?.color} opacity="0.5" />
        </>
      )}

      {/* Eyes */}
      <g>
        {/* Eye shadow */}
        {eyeShadowColor && (
          <>
            <ellipse cx="75" cy="88" rx="15" ry="8" fill={eyeShadowColors.find(e => e.id === eyeShadowColor)?.color} opacity="0.6" />
            <ellipse cx="125" cy="88" rx="15" ry="8" fill={eyeShadowColors.find(e => e.id === eyeShadowColor)?.color} opacity="0.6" />
          </>
        )}
        {/* Eye whites */}
        <ellipse cx="75" cy="90" rx="12" ry="10" fill="white" />
        <ellipse cx="125" cy="90" rx="12" ry="10" fill="white" />
        {/* Iris */}
        <circle cx="75" cy="92" r="7" fill={eyeColor} />
        <circle cx="125" cy="92" r="7" fill={eyeColor} />
        {/* Pupil */}
        <circle cx="75" cy="92" r="3" fill="#1C1C1C" />
        <circle cx="125" cy="92" r="3" fill="#1C1C1C" />
        {/* Highlight */}
        <circle cx="77" cy="90" r="2" fill="white" />
        <circle cx="127" cy="90" r="2" fill="white" />
      </g>

      {/* Eyebrows */}
      <path d="M 63 78 Q 75 75 87 78" stroke={hairColor} strokeWidth="2" fill="none" />
      <path d="M 113 78 Q 125 75 137 78" stroke={hairColor} strokeWidth="2" fill="none" />

      {/* Nose */}
      <path d="M 100 100 Q 103 108 100 112" stroke={skinTone} strokeWidth="3" fill="none"
        style={{ filter: 'brightness(0.9)' }} />

      {/* Mouth/Lips */}
      <path d="M 85 125 Q 100 135 115 125"
        stroke={lipColor ? lipColors.find(l => l.id === lipColor)?.color : '#E8A090'}
        strokeWidth={lipColor ? "5" : "3"}
        fill={lipColor ? lipColors.find(l => l.id === lipColor)?.color : 'none'}
        strokeLinecap="round" />

      {/* Hair front (bangs) */}
      {(hairType === 'straight' || hairType === 'wavy') && (
        <path d="M 55 55 Q 70 65 85 55 Q 100 45 115 55 Q 130 65 145 55"
          stroke={displayHairColor} strokeWidth="12" fill="none" />
      )}

      {/* Accessories */}
      {showAccessories && accessoryList.map(acc => renderAccessory(acc))}
    </svg>
  );
};

// Hand with nails
const HandWithNails = ({ nailColor, nailPattern, onPaintNail, paintedNails = [], interactive = true }) => {
  const nailColorValue = nailColors.find(c => c.id === nailColor)?.color || '#FFE4E1';
  const pattern = nailPatterns.find(p => p.id === nailPattern);

  const nailPositions = [
    { x: 25, y: 20, w: 18, h: 22 },  // Thumb
    { x: 55, y: 5, w: 16, h: 20 },   // Index
    { x: 85, y: 0, w: 16, h: 22 },   // Middle
    { x: 115, y: 5, w: 16, h: 20 },  // Ring
    { x: 140, y: 15, w: 14, h: 18 }, // Pinky
  ];

  return (
    <svg viewBox="0 0 180 150" className="w-full h-full">
      {/* Hand palm */}
      <ellipse cx="90" cy="100" rx="60" ry="40" fill="#FFDAB9" />

      {/* Fingers */}
      <rect x="20" y="30" width="25" height="70" rx="12" fill="#FFDAB9" /> {/* Thumb */}
      <rect x="50" y="10" width="22" height="90" rx="10" fill="#FFDAB9" /> {/* Index */}
      <rect x="80" y="5" width="22" height="95" rx="10" fill="#FFDAB9" /> {/* Middle */}
      <rect x="110" y="10" width="22" height="90" rx="10" fill="#FFDAB9" /> {/* Ring */}
      <rect x="137" y="20" width="20" height="80" rx="9" fill="#FFDAB9" /> {/* Pinky */}

      {/* Nails */}
      {nailPositions.map((pos, i) => {
        const isPainted = paintedNails.includes(i);
        return (
          <g key={i}>
            <rect
              x={pos.x}
              y={pos.y}
              width={pos.w}
              height={pos.h}
              rx={pos.w / 3}
              fill={isPainted ? nailColorValue : '#FFE4E1'}
              stroke="#FFCDB2"
              strokeWidth="1"
              onClick={() => interactive && onPaintNail && onPaintNail(i)}
              className={interactive ? 'cursor-pointer hover:opacity-80' : ''}
              style={isPainted && nailColorValue.startsWith('linear') ? { fill: 'url(#nailRainbow)' } : {}}
            />
            {/* Pattern overlay */}
            {isPainted && pattern && pattern.id !== 'none' && (
              <text
                x={pos.x + pos.w / 2}
                y={pos.y + pos.h / 2 + 4}
                textAnchor="middle"
                fontSize="10"
              >
                {pattern.icon === '💗' ? '♥' : pattern.icon === '⭐' ? '★' : pattern.icon === '🔵' ? '●' : ''}
              </text>
            )}
          </g>
        );
      })}

      <defs>
        <linearGradient id="nailRainbow" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FF6B6B" />
          <stop offset="50%" stopColor="#FFD93D" />
          <stop offset="100%" stopColor="#6BCB77" />
        </linearGradient>
      </defs>
    </svg>
  );
};

// ==================== SCREEN COMPONENTS ====================

// Main Menu
const MainMenu = ({ onStartLevel, onFreeMode, onTrophyRoom, onGallery, saveData, soundEnabled }) => {
  const currentRank = ranks.filter(r => r.minLevel <= (saveData.currentLevel - 1)).pop() || ranks[0];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6">
      <div className="text-center mb-8 animate-float">
        <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-pink-400 via-purple-400 to-pink-400
          text-transparent bg-clip-text mb-2">
          Lille Salong
        </h1>
        <p className="text-2xl text-gray-500">✨ 💅 💇 💄 ✨</p>
      </div>

      <div className="bg-white/80 rounded-3xl p-6 mb-8 shadow-xl">
        <div className="flex items-center gap-4">
          <span className="text-4xl">{currentRank.icon}</span>
          <div>
            <p className="text-xl font-bold" style={{ color: currentRank.color }}>{currentRank.title}</p>
            <p className="text-gray-500">Level {saveData.currentLevel}</p>
          </div>
          <div className="flex items-center gap-1 ml-4">
            <span className="text-2xl">⭐</span>
            <span className="text-xl font-bold">{saveData.totalStars}</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-4 w-full max-w-sm">
        <BigButton onClick={() => { playSound('click', soundEnabled); onStartLevel(); }} color="pink">
          🎯 Play Levels
        </BigButton>

        <BigButton onClick={() => { playSound('click', soundEnabled); onFreeMode(); }} color="purple">
          🎨 Free Mode
        </BigButton>

        <div className="flex gap-4">
          <BigButton onClick={() => { playSound('click', soundEnabled); onTrophyRoom(); }} color="yellow" className="flex-1">
            🏆
          </BigButton>
          <BigButton onClick={() => { playSound('click', soundEnabled); onGallery(); }} color="mint" className="flex-1">
            📸
          </BigButton>
        </div>
      </div>
    </div>
  );
};

// Character Selection
const CharacterSelect = ({ onSelect, characters, soundEnabled }) => (
  <div className="min-h-screen p-6 pt-20">
    <h2 className="text-3xl font-bold text-center mb-6 text-purple-600">Choose a Customer!</h2>

    <div className="grid grid-cols-3 md:grid-cols-5 gap-4 max-w-4xl mx-auto">
      {characters.map(char => (
        <button
          key={char.id}
          onClick={() => { playSound('click', soundEnabled); onSelect(char); }}
          className="bg-white rounded-2xl p-3 shadow-lg hover:scale-105 transition-transform"
        >
          <div className="w-20 h-20 mx-auto">
            <CharacterFace character={char} />
          </div>
          <p className="text-center mt-2 text-sm font-medium">{char.name}</p>
        </button>
      ))}
    </div>
  </div>
);

// Salon Workspace
const SalonWorkspace = ({ character, makeup, setMakeup, requirements, isLevelMode,
                          timeLeft, onComplete, onBack, saveData, setSaveData, soundEnabled }) => {
  const [activeStation, setActiveStation] = useState(null);
  const [paintedNails, setPaintedNails] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingType, setLoadingType] = useState(null);
  const [hairWashed, setHairWashed] = useState(false);

  const stations = [
    { id: 'nails', icon: '💅', name: 'Nails', color: 'pink' },
    { id: 'hair', icon: '💇', name: 'Hair', color: 'purple' },
    { id: 'face', icon: '💄', name: 'Face', color: 'mint' },
    { id: 'accessories', icon: '✨', name: 'Extras', color: 'yellow' },
  ];

  const handlePaintNail = (index) => {
    if (!makeup.nailColor) return;
    if (!paintedNails.includes(index)) {
      playSound('paint', soundEnabled);
      setPaintedNails([...paintedNails, index]);
    }
  };

  const handleNailsDone = () => {
    if (paintedNails.length === 5) {
      setIsLoading(true);
      setLoadingType('dry');
    }
  };

  const handleHairWash = () => {
    setIsLoading(true);
    setLoadingType('wash');
  };

  const handleLoadingComplete = () => {
    setIsLoading(false);
    if (loadingType === 'dry') {
      // Nails are done
      playSound('sparkle', soundEnabled);
    } else if (loadingType === 'wash') {
      setHairWashed(true);
      playSound('ding', soundEnabled);
    }
    setLoadingType(null);
  };

  const checkRequirements = () => {
    if (!requirements || requirements.length === 0) return true;

    return requirements.every(req => {
      switch(req.type) {
        case 'nails':
          if (paintedNails.length < 5) return false;
          if (req.color && makeup.nailColor !== req.color) return false;
          if (req.pattern && makeup.nailPattern !== req.pattern) return false;
          return true;
        case 'lips':
          return req.color ? makeup.lipColor === req.color : !!makeup.lipColor;
        case 'blush':
          return req.color ? makeup.blushColor === req.color : !!makeup.blushColor;
        case 'eyeshadow':
          return req.color ? makeup.eyeShadowColor === req.color : !!makeup.eyeShadowColor;
        case 'hair':
          if (req.action === 'wash' && !hairWashed) return false;
          if (req.style && makeup.hairstyle !== req.style) return false;
          if (req.color && makeup.hairDye !== req.color) return false;
          return true;
        case 'accessory':
          return makeup.accessoryList?.includes(req.id);
        case 'full-makeover':
          return paintedNails.length === 5 && makeup.lipColor && makeup.blushColor;
        default:
          return true;
      }
    });
  };

  const handleDone = () => {
    const success = checkRequirements();
    if (success || !isLevelMode) {
      playSound('success', soundEnabled);
      onComplete(success);
    } else {
      playSound('error', soundEnabled);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {isLoading && (
        <LoadingAnimation
          type={loadingType}
          onComplete={handleLoadingComplete}
          soundEnabled={soundEnabled}
        />
      )}

      {/* Top bar with character and requirements */}
      <div className="bg-white/80 p-4 flex items-center justify-between">
        <div className="w-20 h-20">
          <CharacterFace
            character={character}
            makeup={{
              ...makeup,
              accessoryList: makeup.accessoryList || [],
            }}
          />
        </div>

        {isLevelMode && requirements && (
          <div className="flex-1 flex justify-center">
            <div className="bg-white rounded-2xl px-4 py-2 shadow-lg flex items-center gap-3">
              <span className="text-xl">💭</span>
              {requirements.map((req, i) => {
                const icons = getRequirementIcon(req);
                const color = getColorForRequirement(req);
                return (
                  <div key={i} className="flex items-center gap-1">
                    {color && (
                      <div
                        className="w-6 h-6 rounded-full border-2 border-white shadow"
                        style={{ background: color }}
                      />
                    )}
                    <span className="text-2xl">{icons.main}</span>
                    {icons.sub && <span className="text-lg">{icons.sub}</span>}
                    {i < requirements.length - 1 && <span className="text-gray-400">+</span>}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {isLevelMode && timeLeft !== null && (
          <Timer seconds={timeLeft} warning={timeLeft <= 10} />
        )}

        <BigButton onClick={handleDone} color="mint" className="ml-4">
          ✓ Done
        </BigButton>
      </div>

      {/* Station selector */}
      <div className="bg-white/60 p-3 flex justify-center gap-3 flex-wrap">
        {stations.map(station => (
          <button
            key={station.id}
            onClick={() => {
              playSound('click', soundEnabled);
              setActiveStation(activeStation === station.id ? null : station.id);
            }}
            className={`flex items-center gap-2 px-4 py-3 rounded-xl text-lg font-bold transition-all
              ${activeStation === station.id
                ? 'bg-gradient-to-r from-pink-400 to-purple-400 text-white scale-105 shadow-lg'
                : 'bg-white shadow hover:scale-105'}`}
          >
            <span className="text-2xl">{station.icon}</span>
            <span className="hidden md:inline">{station.name}</span>
          </button>
        ))}
      </div>

      {/* Work area */}
      <div className="flex-1 p-4 flex flex-col items-center overflow-y-auto">
        {/* Nail Station */}
        {activeStation === 'nails' && (
          <div className="w-full max-w-lg">
            <h3 className="text-2xl font-bold text-center mb-4 text-pink-500">💅 Nail Station</h3>

            <div className="bg-white rounded-3xl p-4 shadow-lg mb-4">
              <p className="text-center text-gray-500 mb-2">Choose a color:</p>
              <ColorPicker
                colors={nailColors}
                selected={makeup.nailColor}
                onSelect={(id) => setMakeup({ ...makeup, nailColor: id })}
                unlockedIds={saveData.unlockedItems.nailColors}
                soundEnabled={soundEnabled}
              />
            </div>

            <div className="bg-white rounded-3xl p-4 shadow-lg mb-4">
              <p className="text-center text-gray-500 mb-2">Choose a pattern:</p>
              <PatternPicker
                patterns={nailPatterns}
                selected={makeup.nailPattern}
                onSelect={(id) => setMakeup({ ...makeup, nailPattern: id })}
                unlockedIds={saveData.unlockedItems.nailPatterns}
                soundEnabled={soundEnabled}
              />
            </div>

            <div className="bg-white rounded-3xl p-6 shadow-lg">
              <p className="text-center text-gray-500 mb-4">
                {makeup.nailColor
                  ? paintedNails.length < 5
                    ? 'Tap each nail to paint!'
                    : 'All done! Tap Done to dry.'
                  : 'Pick a color first!'}
              </p>
              <div className="w-full max-w-md mx-auto">
                <HandWithNails
                  nailColor={makeup.nailColor}
                  nailPattern={makeup.nailPattern}
                  paintedNails={paintedNails}
                  onPaintNail={handlePaintNail}
                  interactive={!!makeup.nailColor && paintedNails.length < 5}
                />
              </div>
              {paintedNails.length === 5 && (
                <BigButton onClick={handleNailsDone} color="pink" className="mx-auto mt-4">
                  💨 Dry Nails
                </BigButton>
              )}
            </div>
          </div>
        )}

        {/* Hair Station */}
        {activeStation === 'hair' && (
          <div className="w-full max-w-lg">
            <h3 className="text-2xl font-bold text-center mb-4 text-purple-500">💇 Hair Station</h3>

            <div className="bg-white rounded-3xl p-6 shadow-lg mb-4">
              <div className="w-32 h-32 mx-auto mb-4">
                <CharacterFace
                  character={character}
                  makeup={makeup}
                  showAccessories={false}
                />
              </div>

              {!hairWashed && (
                <BigButton onClick={handleHairWash} color="blue" className="mx-auto mb-4">
                  🧴 Wash Hair
                </BigButton>
              )}

              {hairWashed && (
                <p className="text-center text-green-500 text-lg mb-4">✓ Hair is clean!</p>
              )}
            </div>

            <div className="bg-white rounded-3xl p-4 shadow-lg mb-4">
              <p className="text-center text-gray-500 mb-2">Hair Color:</p>
              <ColorPicker
                colors={hairColors}
                selected={makeup.hairDye}
                onSelect={(id) => setMakeup({ ...makeup, hairDye: id })}
                unlockedIds={saveData.unlockedItems.hairColors}
                soundEnabled={soundEnabled}
              />
            </div>

            <div className="bg-white rounded-3xl p-4 shadow-lg">
              <p className="text-center text-gray-500 mb-2">Hairstyle:</p>
              <div className="flex flex-wrap gap-3 justify-center">
                {hairstyles.map(style => {
                  const isUnlocked = saveData.unlockedItems.hairstyles.includes(style.id);
                  const isSelected = makeup.hairstyle === style.id;
                  return (
                    <button
                      key={style.id}
                      onClick={() => {
                        if (isUnlocked) {
                          playSound('click', soundEnabled);
                          setMakeup({ ...makeup, hairstyle: style.id });
                        }
                      }}
                      disabled={!isUnlocked}
                      className={`w-16 h-16 rounded-xl bg-white flex flex-col items-center justify-center
                        shadow-md transition-all text-2xl
                        ${isSelected ? 'ring-4 ring-yellow-400 scale-110' : ''}
                        ${!isUnlocked ? 'opacity-40' : 'hover:scale-110'}`}
                    >
                      {isUnlocked ? style.icon : '🔒'}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Face Station */}
        {activeStation === 'face' && (
          <div className="w-full max-w-lg">
            <h3 className="text-2xl font-bold text-center mb-4 text-green-500">💄 Face Station</h3>

            <div className="bg-white rounded-3xl p-6 shadow-lg mb-4">
              <div className="w-40 h-40 mx-auto">
                <CharacterFace character={character} makeup={makeup} showAccessories={false} />
              </div>
            </div>

            <div className="bg-white rounded-3xl p-4 shadow-lg mb-4">
              <p className="text-center text-gray-500 mb-2">💋 Lipstick:</p>
              <ColorPicker
                colors={lipColors}
                selected={makeup.lipColor}
                onSelect={(id) => setMakeup({ ...makeup, lipColor: id })}
                unlockedIds={saveData.unlockedItems.lipColors}
                soundEnabled={soundEnabled}
              />
            </div>

            <div className="bg-white rounded-3xl p-4 shadow-lg mb-4">
              <p className="text-center text-gray-500 mb-2">😊 Blush:</p>
              <ColorPicker
                colors={blushColors}
                selected={makeup.blushColor}
                onSelect={(id) => setMakeup({ ...makeup, blushColor: id })}
                unlockedIds={saveData.unlockedItems.blushColors}
                soundEnabled={soundEnabled}
              />
            </div>

            <div className="bg-white rounded-3xl p-4 shadow-lg">
              <p className="text-center text-gray-500 mb-2">👁️ Eye Shadow:</p>
              <ColorPicker
                colors={eyeShadowColors}
                selected={makeup.eyeShadowColor}
                onSelect={(id) => setMakeup({ ...makeup, eyeShadowColor: id })}
                unlockedIds={saveData.unlockedItems.eyeShadowColors}
                soundEnabled={soundEnabled}
              />
            </div>
          </div>
        )}

        {/* Accessories Station */}
        {activeStation === 'accessories' && (
          <div className="w-full max-w-lg">
            <h3 className="text-2xl font-bold text-center mb-4 text-yellow-500">✨ Accessories</h3>

            <div className="bg-white rounded-3xl p-6 shadow-lg mb-4">
              <div className="w-40 h-40 mx-auto">
                <CharacterFace character={character} makeup={makeup} />
              </div>
            </div>

            <div className="bg-white rounded-3xl p-4 shadow-lg">
              <p className="text-center text-gray-500 mb-4">Tap to add/remove:</p>
              <div className="flex flex-wrap gap-3 justify-center">
                {accessories.map(acc => {
                  const isUnlocked = saveData.unlockedItems.accessories.includes(acc.id);
                  const isSelected = makeup.accessoryList?.includes(acc.id);
                  return (
                    <button
                      key={acc.id}
                      onClick={() => {
                        if (isUnlocked) {
                          playSound('click', soundEnabled);
                          const list = makeup.accessoryList || [];
                          if (isSelected) {
                            setMakeup({ ...makeup, accessoryList: list.filter(a => a !== acc.id) });
                          } else {
                            setMakeup({ ...makeup, accessoryList: [...list, acc.id] });
                          }
                        }
                      }}
                      disabled={!isUnlocked}
                      className={`w-16 h-16 rounded-xl flex flex-col items-center justify-center
                        shadow-md transition-all text-2xl
                        ${isSelected ? 'bg-yellow-200 ring-4 ring-yellow-400 scale-110' : 'bg-white'}
                        ${!isUnlocked ? 'opacity-40' : 'hover:scale-110'}`}
                    >
                      {isUnlocked ? acc.icon : '🔒'}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* No station selected */}
        {!activeStation && (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
            <div className="w-48 h-48 mb-6">
              <CharacterFace character={character} makeup={makeup} />
            </div>
            <p className="text-2xl text-gray-500">
              👆 Choose a station above to start!
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

// Level Complete Screen
const LevelComplete = ({ level, stars, timeBonus, newUnlocks, onContinue, onRetry, onMenu, soundEnabled }) => {
  useEffect(() => {
    playSound('applause', soundEnabled);
    if (stars === 3) {
      setTimeout(() => playSound('levelUp', soundEnabled), 500);
    }
  }, [stars, soundEnabled]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-b from-yellow-100 to-pink-100">
      <div className="text-center animate-pop">
        <h2 className="text-4xl font-bold text-purple-600 mb-4">
          {stars === 3 ? '🌟 Perfect! 🌟' : stars === 2 ? '✨ Great! ✨' : '👍 Good job!'}
        </h2>

        <div className="text-6xl mb-6">
          <Stars count={stars} size="text-6xl" />
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-xl mb-6">
          <p className="text-xl text-gray-600 mb-2">Level {level} Complete!</p>
          {timeBonus && <p className="text-lg text-green-500">⏱️ Time bonus!</p>}
        </div>

        {newUnlocks && newUnlocks.length > 0 && (
          <div className="bg-white rounded-3xl p-6 shadow-xl mb-6 animate-bounce-slow">
            <p className="text-xl font-bold text-purple-500 mb-3">🎁 New Items!</p>
            <div className="flex gap-2 justify-center text-3xl">
              {newUnlocks.map((item, i) => (
                <span key={i}>✨</span>
              ))}
            </div>
          </div>
        )}

        <div className="flex flex-col gap-3 w-full max-w-xs mx-auto">
          <BigButton onClick={onContinue} color="mint">
            ▶️ Next Level
          </BigButton>
          <BigButton onClick={onRetry} color="purple">
            🔄 Try Again
          </BigButton>
          <BigButton onClick={onMenu} color="pink">
            🏠 Menu
          </BigButton>
        </div>
      </div>
    </div>
  );
};

// Trophy Room
const TrophyRoom = ({ saveData, onBack, soundEnabled }) => {
  const earnedBadges = badges.filter(b => saveData.badges.includes(b.id));
  const currentRank = ranks.filter(r => r.minLevel <= (saveData.currentLevel - 1)).pop() || ranks[0];

  return (
    <div className="min-h-screen p-6 pt-20">
      <h2 className="text-3xl font-bold text-center mb-6 text-yellow-600">🏆 Trophy Room</h2>

      <div className="max-w-2xl mx-auto">
        {/* Current Rank */}
        <div className="bg-white rounded-3xl p-6 shadow-xl mb-6 text-center">
          <span className="text-6xl">{currentRank.icon}</span>
          <h3 className="text-2xl font-bold mt-2" style={{ color: currentRank.color }}>
            {currentRank.title}
          </h3>
          <p className="text-gray-500">Level {saveData.currentLevel}</p>
          <div className="flex items-center justify-center gap-2 mt-2">
            <span className="text-2xl">⭐</span>
            <span className="text-xl font-bold">{saveData.totalStars} Stars</span>
          </div>
        </div>

        {/* Progress to next rank */}
        {currentRank !== ranks[ranks.length - 1] && (
          <div className="bg-white rounded-3xl p-4 shadow-xl mb-6">
            <p className="text-center text-gray-500 mb-2">Next rank:</p>
            <div className="flex items-center justify-center gap-4">
              <span className="text-3xl">{currentRank.icon}</span>
              <div className="w-32 h-4 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-pink-400 to-purple-400"
                  style={{
                    width: `${((saveData.currentLevel - 1 - currentRank.minLevel) /
                      (ranks[ranks.indexOf(currentRank) + 1].minLevel - currentRank.minLevel)) * 100}%`
                  }}
                />
              </div>
              <span className="text-3xl">{ranks[ranks.indexOf(currentRank) + 1]?.icon}</span>
            </div>
          </div>
        )}

        {/* Badges */}
        <h3 className="text-2xl font-bold text-center mb-4 text-purple-500">Badges</h3>
        <div className="grid grid-cols-3 md:grid-cols-4 gap-4">
          {badges.map(badge => {
            const earned = saveData.badges.includes(badge.id);
            return (
              <div
                key={badge.id}
                className={`bg-white rounded-2xl p-4 shadow-lg text-center transition-all
                  ${earned ? '' : 'opacity-40 grayscale'}`}
              >
                <span className="text-4xl">{badge.icon}</span>
                <p className="text-sm font-medium mt-2">{badge.name}</p>
              </div>
            );
          })}
        </div>

        {/* Stats */}
        <h3 className="text-2xl font-bold text-center mb-4 mt-8 text-green-500">Stats</h3>
        <div className="bg-white rounded-3xl p-6 shadow-xl">
          <div className="grid grid-cols-2 gap-4 text-center">
            <div>
              <span className="text-3xl">💅</span>
              <p className="font-bold">{saveData.stats.nailsCompleted}</p>
              <p className="text-sm text-gray-500">Manicures</p>
            </div>
            <div>
              <span className="text-3xl">💇</span>
              <p className="font-bold">{saveData.stats.hairCompleted}</p>
              <p className="text-sm text-gray-500">Hairstyles</p>
            </div>
            <div>
              <span className="text-3xl">💄</span>
              <p className="font-bold">{saveData.stats.makeupCompleted}</p>
              <p className="text-sm text-gray-500">Makeovers</p>
            </div>
            <div>
              <span className="text-3xl">👥</span>
              <p className="font-bold">{saveData.stats.totalCustomers}</p>
              <p className="text-sm text-gray-500">Customers</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Gallery (saved looks)
const Gallery = ({ saveData, onBack, soundEnabled }) => (
  <div className="min-h-screen p-6 pt-20">
    <h2 className="text-3xl font-bold text-center mb-6 text-green-600">📸 My Gallery</h2>

    <div className="max-w-2xl mx-auto">
      {saveData.savedLooks.length === 0 ? (
        <div className="bg-white rounded-3xl p-8 shadow-xl text-center">
          <span className="text-6xl">📷</span>
          <p className="text-xl text-gray-500 mt-4">No saved looks yet!</p>
          <p className="text-gray-400">Complete makeovers in Free Mode to save them here.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {saveData.savedLooks.map(look => (
            <div key={look.id} className="bg-white rounded-2xl p-4 shadow-lg">
              <div className="w-full aspect-square">
                <CharacterFace
                  character={characters.find(c => c.id === look.characterId) || characters[0]}
                  makeup={look.makeup}
                />
              </div>
              <p className="text-center text-xs text-gray-400 mt-2">
                {new Date(look.timestamp).toLocaleDateString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  </div>
);

// Level Select
const LevelSelect = ({ saveData, onSelectLevel, onBack, soundEnabled }) => (
  <div className="min-h-screen p-6 pt-20">
    <h2 className="text-3xl font-bold text-center mb-6 text-pink-600">🎯 Choose Level</h2>

    <div className="grid grid-cols-4 md:grid-cols-5 gap-3 max-w-2xl mx-auto">
      {levels.map((level, i) => {
        const levelNum = i + 1;
        const isUnlocked = levelNum <= saveData.currentLevel;
        const stars = saveData.completedLevels[levelNum] || 0;

        return (
          <button
            key={levelNum}
            onClick={() => isUnlocked && onSelectLevel(levelNum)}
            disabled={!isUnlocked}
            className={`aspect-square rounded-2xl flex flex-col items-center justify-center
              shadow-lg transition-all text-xl font-bold
              ${isUnlocked
                ? 'bg-white hover:scale-105'
                : 'bg-gray-200 opacity-50'}`}
          >
            {isUnlocked ? (
              <>
                <span>{levelNum}</span>
                <div className="flex gap-0.5 mt-1">
                  {[1, 2, 3].map(s => (
                    <span key={s} className={`text-xs ${s <= stars ? '' : 'opacity-30'}`}>⭐</span>
                  ))}
                </div>
                {level.timeLimit && <span className="text-xs text-gray-400">⏱️</span>}
              </>
            ) : (
              <span className="text-2xl">🔒</span>
            )}
          </button>
        );
      })}
    </div>
  </div>
);

// ==================== MAIN APP ====================

function App() {
  const [saveData, setSaveData] = useState(() => loadGameData());
  const [screen, setScreen] = useState('menu');
  const [gameMode, setGameMode] = useState(null); // 'level' or 'free'
  const [currentLevel, setCurrentLevel] = useState(null);
  const [selectedCharacter, setSelectedCharacter] = useState(null);
  const [makeup, setMakeup] = useState({});
  const [timeLeft, setTimeLeft] = useState(null);
  const [levelResult, setLevelResult] = useState(null);
  const timerRef = useRef(null);

  // Auto-save on data change
  useEffect(() => {
    saveGameData(saveData);
  }, [saveData]);

  // Timer logic
  useEffect(() => {
    if (timeLeft !== null && timeLeft > 0) {
      timerRef.current = setTimeout(() => {
        setTimeLeft(t => t - 1);
        if (timeLeft <= 10) {
          playSound('timer', saveData.settings.soundEnabled);
        }
      }, 1000);
    } else if (timeLeft === 0) {
      // Time's up!
      handleLevelComplete(false);
    }

    return () => clearTimeout(timerRef.current);
  }, [timeLeft]);

  const startLevelMode = () => {
    setGameMode('level');
    setScreen('levelSelect');
  };

  const startFreeMode = () => {
    setGameMode('free');
    setScreen('characterSelect');
  };

  const selectLevel = (levelNum) => {
    setCurrentLevel(levelNum);
    setScreen('characterSelect');
  };

  const selectCharacter = (character) => {
    setSelectedCharacter(character);
    setMakeup({});

    if (gameMode === 'level' && currentLevel) {
      const level = levels[currentLevel - 1];
      if (level.timeLimit) {
        setTimeLeft(level.timeLimit);
      }
    }

    setScreen('salon');
  };

  const handleLevelComplete = (success) => {
    clearTimeout(timerRef.current);

    if (gameMode === 'free') {
      // Save look in free mode
      const newSaveData = saveLook(saveData, {
        characterId: selectedCharacter.id,
        makeup: { ...makeup },
      });
      setSaveData(newSaveData);
      playSound('success', saveData.settings.soundEnabled);
      setScreen('menu');
      return;
    }

    // Level mode scoring
    const level = levels[currentLevel - 1];
    let stars = 0;

    if (success) {
      stars = 1;
      if (level.timeLimit) {
        if (timeLeft > level.timeLimit * 0.5) stars = 3;
        else if (timeLeft > level.timeLimit * 0.25) stars = 2;
      } else {
        stars = 3; // No time limit = automatic 3 stars for completion
      }
    }

    // Process unlocks
    const newUnlocks = [];
    if (success && level.unlocks) {
      level.unlocks.forEach(unlock => {
        // Determine which category the unlock belongs to
        if (nailColors.find(c => c.id === unlock)) {
          if (!saveData.unlockedItems.nailColors.includes(unlock)) {
            unlockItem(saveData, 'nailColors', unlock);
            newUnlocks.push(unlock);
          }
        } else if (nailPatterns.find(p => p.id === unlock)) {
          if (!saveData.unlockedItems.nailPatterns.includes(unlock)) {
            unlockItem(saveData, 'nailPatterns', unlock);
            newUnlocks.push(unlock);
          }
        } else if (hairColors.find(h => h.id === unlock)) {
          if (!saveData.unlockedItems.hairColors.includes(unlock)) {
            unlockItem(saveData, 'hairColors', unlock);
            newUnlocks.push(unlock);
          }
        } else if (hairstyles.find(h => h.id === unlock)) {
          if (!saveData.unlockedItems.hairstyles.includes(unlock)) {
            unlockItem(saveData, 'hairstyles', unlock);
            newUnlocks.push(unlock);
          }
        } else if (lipColors.find(l => l.id === unlock)) {
          if (!saveData.unlockedItems.lipColors.includes(unlock)) {
            unlockItem(saveData, 'lipColors', unlock);
            newUnlocks.push(unlock);
          }
        } else if (blushColors.find(b => b.id === unlock)) {
          if (!saveData.unlockedItems.blushColors.includes(unlock)) {
            unlockItem(saveData, 'blushColors', unlock);
            newUnlocks.push(unlock);
          }
        } else if (eyeShadowColors.find(e => e.id === unlock)) {
          if (!saveData.unlockedItems.eyeShadowColors.includes(unlock)) {
            unlockItem(saveData, 'eyeShadowColors', unlock);
            newUnlocks.push(unlock);
          }
        } else if (accessories.find(a => a.id === unlock)) {
          if (!saveData.unlockedItems.accessories.includes(unlock)) {
            unlockItem(saveData, 'accessories', unlock);
            newUnlocks.push(unlock);
          }
        }
      });
    }

    // Update save data
    if (success) {
      const newSaveData = completeLevel(saveData, currentLevel, stars);
      setSaveData({ ...newSaveData });
    }

    setLevelResult({
      level: currentLevel,
      stars,
      success,
      newUnlocks,
      timeBonus: level.timeLimit && timeLeft > level.timeLimit * 0.5,
    });
    setTimeLeft(null);
    setScreen('levelComplete');
  };

  const goToMenu = () => {
    clearTimeout(timerRef.current);
    setScreen('menu');
    setGameMode(null);
    setCurrentLevel(null);
    setSelectedCharacter(null);
    setMakeup({});
    setTimeLeft(null);
    setLevelResult(null);
  };

  const toggleSound = () => {
    setSaveData({
      ...saveData,
      settings: {
        ...saveData.settings,
        soundEnabled: !saveData.settings.soundEnabled,
      },
    });
  };

  const soundEnabled = saveData.settings.soundEnabled;

  return (
    <div className="min-h-screen no-select">
      {screen !== 'menu' && <HomeButton onClick={goToMenu} soundEnabled={soundEnabled} />}
      <SoundButton enabled={soundEnabled} onClick={toggleSound} />

      {screen === 'menu' && (
        <MainMenu
          onStartLevel={startLevelMode}
          onFreeMode={startFreeMode}
          onTrophyRoom={() => setScreen('trophyRoom')}
          onGallery={() => setScreen('gallery')}
          saveData={saveData}
          soundEnabled={soundEnabled}
        />
      )}

      {screen === 'levelSelect' && (
        <LevelSelect
          saveData={saveData}
          onSelectLevel={selectLevel}
          onBack={goToMenu}
          soundEnabled={soundEnabled}
        />
      )}

      {screen === 'characterSelect' && (
        <CharacterSelect
          onSelect={selectCharacter}
          characters={characters}
          soundEnabled={soundEnabled}
        />
      )}

      {screen === 'salon' && selectedCharacter && (
        <SalonWorkspace
          character={selectedCharacter}
          makeup={makeup}
          setMakeup={setMakeup}
          requirements={gameMode === 'level' && currentLevel ? levels[currentLevel - 1].requirements : null}
          isLevelMode={gameMode === 'level'}
          timeLeft={timeLeft}
          onComplete={handleLevelComplete}
          onBack={goToMenu}
          saveData={saveData}
          setSaveData={setSaveData}
          soundEnabled={soundEnabled}
        />
      )}

      {screen === 'levelComplete' && levelResult && (
        <LevelComplete
          level={levelResult.level}
          stars={levelResult.stars}
          timeBonus={levelResult.timeBonus}
          newUnlocks={levelResult.newUnlocks}
          onContinue={() => {
            setCurrentLevel(currentLevel + 1);
            setScreen('characterSelect');
          }}
          onRetry={() => {
            setScreen('characterSelect');
          }}
          onMenu={goToMenu}
          soundEnabled={soundEnabled}
        />
      )}

      {screen === 'trophyRoom' && (
        <TrophyRoom
          saveData={saveData}
          onBack={goToMenu}
          soundEnabled={soundEnabled}
        />
      )}

      {screen === 'gallery' && (
        <Gallery
          saveData={saveData}
          onBack={goToMenu}
          soundEnabled={soundEnabled}
        />
      )}
    </div>
  );
}

export default App;
