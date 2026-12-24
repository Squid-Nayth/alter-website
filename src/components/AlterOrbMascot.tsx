import React, { useEffect, useRef, useState } from 'react';
import { ALTER_ASSETS } from '../assets/assetRegistry';

export interface AlterOrbMascotProps {
  size?: number;
  mood?: 'idle' | 'happy' | 'talking';
  style?: React.CSSProperties;
}

/**
 * Mascotte IA Officielle ALTER — utilisée avec parcimonie uniquement sur les points IA dédiés.
 */
export const AlterOrbMascot: React.FC<AlterOrbMascotProps> = React.memo(
  ({ size = 44, mood = 'idle', style = {} }) => {
    const [isBlinking, setIsBlinking] = useState(false);
    const timersRef = useRef<Array<ReturnType<typeof setTimeout>>>([]);

    useEffect(() => {
      let cancelled = false;

      const scheduleNextBlink = () => {
        const delay = Math.random() * 2000 + 2800;
        const t1 = setTimeout(() => {
          if (cancelled) return;
          setIsBlinking(true);
          const t2 = setTimeout(() => {
            if (cancelled) return;
            setIsBlinking(false);
            scheduleNextBlink();
          }, 140);
          timersRef.current.push(t2);
        }, delay);
        timersRef.current.push(t1);
      };

      scheduleNextBlink();
      return () => {
        cancelled = true;
        timersRef.current.forEach(clearTimeout);
        timersRef.current = [];
      };
    }, []);

    const height = Math.round(size * (160 / 150));

    return (
      <div
        style={{
          width: size,
          height,
          position: 'relative',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          userSelect: 'none',
          filter: 'drop-shadow(0 4px 12px rgba(255, 107, 0, 0.3))',
          ...style,
        }}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            position: 'relative',
            animation:
              mood === 'talking'
                ? 'alter-orb-talk 0.28s ease-in-out infinite alternate'
                : 'alter-orb-float 3.6s ease-in-out infinite',
          }}
        >
          <img
            src={ALTER_ASSETS.orbMascot}
            alt="Assistant IA ALTER"
            width={size}
            height={height}
            decoding="async"
            draggable={false}
            style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block', pointerEvents: 'none' }}
          />
          <svg
            viewBox="0 0 150 160"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
          >
            {mood === 'happy' ? (
              <g stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" fill="none">
                <path d="M 46 64 Q 50 57 54 64" />
                <path d="M 76 64 Q 80 57 84 64" />
              </g>
            ) : (
              <g>
                <rect
                  x="46"
                  y={isBlinking ? 61 : 53}
                  width="8"
                  height={isBlinking ? 2.5 : 19}
                  rx="4"
                  fill="#FFFFFF"
                  style={{ transition: 'height 0.08s ease, y 0.08s ease' }}
                />
                <rect
                  x="76"
                  y={isBlinking ? 61 : 53}
                  width="8"
                  height={isBlinking ? 2.5 : 19}
                  rx="4"
                  fill="#FFFFFF"
                  style={{ transition: 'height 0.08s ease, y 0.08s ease' }}
                />
              </g>
            )}
          </svg>
        </div>
      </div>
    );
  }
);
