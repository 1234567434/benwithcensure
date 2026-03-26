import { useEffect, useState } from 'react';

type BenState = 'idle' | 'listening' | 'thinking' | 'talking';

interface Props {
  state: BenState;
  response: string;
}

export default function BenCharacter({ state, response }: Props) {
  const [blinkOpen, setBlinkOpen] = useState(true);

  // Blink animation
  useEffect(() => {
    const interval = setInterval(() => {
      setBlinkOpen(false);
      setTimeout(() => setBlinkOpen(true), 150);
    }, 3000 + Math.random() * 2000);
    return () => clearInterval(interval);
  }, []);

  const eyeHeight = blinkOpen ? 12 : 2;
  const mouthState = state === 'talking' ? 'open' : state === 'thinking' ? 'hmm' : 'closed';

  return (
    <div className="relative flex flex-col items-center select-none">
      {/* Status indicator */}
      <div className={`absolute -top-2 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-xs font-bold transition-all duration-300 z-10 ${
        state === 'listening' ? 'bg-red-500 text-white animate-pulse' :
        state === 'thinking' ? 'bg-yellow-400 text-yellow-900 animate-bounce' :
        state === 'talking' ? 'bg-green-500 text-white' :
        'bg-transparent text-transparent'
      }`}>
        {state === 'listening' && '🎤 Слушаю...'}
        {state === 'thinking' && '🤔 Хмм...'}
        {state === 'talking' && `🗣️ ${response}`}
      </div>

      {/* Ben SVG Character */}
      <svg
        viewBox="0 0 200 280"
        className={`w-48 h-64 drop-shadow-xl transition-transform duration-300 ${
          state === 'talking' ? 'animate-wiggle' : 
          state === 'thinking' ? 'animate-think' : ''
        }`}
      >
        {/* Body / Lab coat */}
        <ellipse cx="100" cy="260" rx="55" ry="30" fill="#E8E0D0" />
        <rect x="55" y="180" width="90" height="80" rx="10" fill="#F5F0E8" />
        {/* Coat buttons */}
        <circle cx="100" cy="200" r="3" fill="#8B7355" />
        <circle cx="100" cy="220" r="3" fill="#8B7355" />
        <circle cx="100" cy="240" r="3" fill="#8B7355" />
        {/* Coat collar */}
        <path d="M70 180 L100 195 L130 180" fill="none" stroke="#D4C8B0" strokeWidth="3" />

        {/* Neck */}
        <rect x="88" y="165" width="24" height="20" rx="8" fill="#8B6914" />

        {/* Tie */}
        <polygon points="100,182 94,195 100,210 106,195" fill="#CC3333" />

        {/* Head */}
        <ellipse cx="100" cy="110" rx="58" ry="65" fill="#A0781E" />
        {/* Face area (lighter) */}
        <ellipse cx="100" cy="120" rx="42" ry="48" fill="#C49A30" />

        {/* Ears */}
        <ellipse cx="38" cy="95" rx="18" ry="25" fill="#8B6914" />
        <ellipse cx="38" cy="95" rx="12" ry="18" fill="#C49A30" />
        <ellipse cx="162" cy="95" rx="18" ry="25" fill="#8B6914" />
        <ellipse cx="162" cy="95" rx="12" ry="18" fill="#C49A30" />

        {/* Glasses */}
        <circle cx="78" cy="100" r="18" fill="none" stroke="#333" strokeWidth="3" />
        <circle cx="122" cy="100" r="18" fill="none" stroke="#333" strokeWidth="3" />
        <line x1="96" y1="100" x2="104" y2="100" stroke="#333" strokeWidth="3" />
        <line x1="60" y1="100" x2="42" y2="95" stroke="#333" strokeWidth="2" />
        <line x1="140" y1="100" x2="158" y2="95" stroke="#333" strokeWidth="2" />
        {/* Lens glare */}
        <ellipse cx="72" cy="94" rx="5" ry="3" fill="rgba(255,255,255,0.3)" transform="rotate(-20,72,94)" />
        <ellipse cx="116" cy="94" rx="5" ry="3" fill="rgba(255,255,255,0.3)" transform="rotate(-20,116,94)" />

        {/* Eyes */}
        <ellipse cx="78" cy="100" rx="6" ry={eyeHeight / 2} fill="white">
          {state === 'thinking' && <animateTransform attributeName="transform" type="translate" values="0,0;-3,0;3,0;0,0" dur="2s" repeatCount="indefinite" />}
        </ellipse>
        <ellipse cx="122" cy="100" rx="6" ry={eyeHeight / 2} fill="white">
          {state === 'thinking' && <animateTransform attributeName="transform" type="translate" values="0,0;-3,0;3,0;0,0" dur="2s" repeatCount="indefinite" />}
        </ellipse>
        {/* Pupils */}
        {blinkOpen && (
          <>
            <circle cx="80" cy="101" r="3.5" fill="#222">
              {state === 'thinking' && <animateTransform attributeName="transform" type="translate" values="0,0;-3,0;3,0;0,0" dur="2s" repeatCount="indefinite" />}
            </circle>
            <circle cx="124" cy="101" r="3.5" fill="#222">
              {state === 'thinking' && <animateTransform attributeName="transform" type="translate" values="0,0;-3,0;3,0;0,0" dur="2s" repeatCount="indefinite" />}
            </circle>
            {/* Eye highlights */}
            <circle cx="82" cy="99" r="1.5" fill="white" />
            <circle cx="126" cy="99" r="1.5" fill="white" />
          </>
        )}

        {/* Eyebrows */}
        <path
          d={state === 'thinking' ? "M65 85 Q78 78 90 85" : "M65 87 Q78 82 90 87"}
          fill="none" stroke="#5C4A1E" strokeWidth="2.5" strokeLinecap="round"
        />
        <path
          d={state === 'thinking' ? "M110 85 Q122 78 135 85" : "M110 87 Q122 82 135 87"}
          fill="none" stroke="#5C4A1E" strokeWidth="2.5" strokeLinecap="round"
        />

        {/* Nose */}
        <ellipse cx="100" cy="120" rx="10" ry="7" fill="#1a1a1a" />
        <ellipse cx="97" cy="118" rx="3" ry="2" fill="rgba(255,255,255,0.2)" />

        {/* Mouth */}
        {mouthState === 'closed' && (
          <path d="M85 140 Q100 148 115 140" fill="none" stroke="#5C3A0A" strokeWidth="2.5" strokeLinecap="round" />
        )}
        {mouthState === 'hmm' && (
          <path d="M88 140 L112 140" fill="none" stroke="#5C3A0A" strokeWidth="2.5" strokeLinecap="round" />
        )}
        {mouthState === 'open' && (
          <>
            <ellipse cx="100" cy="142" rx="14" ry="10" fill="#8B0000" />
            <ellipse cx="100" cy="148" rx="8" ry="4" fill="#CC3355" />
            {/* Teeth hint */}
            <rect x="92" y="133" width="16" height="5" rx="2" fill="white" />
          </>
        )}

        {/* Whiskers / cheek lines */}
        <line x1="58" y1="125" x2="40" y2="120" stroke="#8B6914" strokeWidth="1" opacity="0.5" />
        <line x1="58" y1="130" x2="38" y2="132" stroke="#8B6914" strokeWidth="1" opacity="0.5" />
        <line x1="142" y1="125" x2="160" y2="120" stroke="#8B6914" strokeWidth="1" opacity="0.5" />
        <line x1="142" y1="130" x2="162" y2="132" stroke="#8B6914" strokeWidth="1" opacity="0.5" />

        {/* Top of head fur */}
        <path d="M65 60 Q80 40 100 50 Q120 40 135 60" fill="#8B6914" />

        {/* Arms */}
        <path d="M55 200 Q30 210 35 235" fill="none" stroke="#A0781E" strokeWidth="12" strokeLinecap="round" />
        <path d="M145 200 Q170 210 165 235" fill="none" stroke="#A0781E" strokeWidth="12" strokeLinecap="round" />

        {/* Paws */}
        <circle cx="35" cy="238" r="8" fill="#C49A30" />
        <circle cx="165" cy="238" r="8" fill="#C49A30" />

        {/* Flask in hand when thinking */}
        {state === 'thinking' && (
          <g transform="translate(155, 220) rotate(15)">
            <rect x="-4" y="-15" width="8" height="12" rx="2" fill="rgba(200,220,255,0.7)" stroke="#888" strokeWidth="1" />
            <path d="M-8 -3 L-4 -3 L-4 10 Q-4 15 0 15 Q4 15 4 10 L4 -3 L8 -3" fill="rgba(200,220,255,0.5)" stroke="#888" strokeWidth="1" />
            <ellipse cx="0" cy="8" rx="6" ry="4" fill="rgba(100,200,100,0.5)" />
          </g>
        )}
      </svg>

      {/* Shadow */}
      <div className={`w-32 h-4 bg-black/10 rounded-full blur-sm mt-1 transition-all ${
        state === 'talking' ? 'animate-pulse' : ''
      }`} />

      {/* Name tag */}
      <div className="mt-2 px-4 py-1 bg-white/80 backdrop-blur rounded-full shadow-sm">
        <span className="text-sm font-bold text-green-800">Профессор Бен 🧑‍🔬</span>
      </div>
    </div>
  );
}
