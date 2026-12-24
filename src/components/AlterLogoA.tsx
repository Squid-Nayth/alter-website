import React from 'react';
import { ALTER_ASSETS } from '../assets/assetRegistry';

export interface AlterLogoAProps {
  size?: number;
  glow?: boolean;
  onClick?: () => void;
}

export const AlterLogoA: React.FC<AlterLogoAProps> = React.memo(({ size = 28, glow = true, onClick }) => (
  <div
    onClick={onClick}
    style={{
      width: size,
      height: size,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
      userSelect: 'none',
      cursor: onClick ? 'pointer' : 'default',
    }}
  >
    <img
      src={ALTER_ASSETS.logoA}
      alt="ALTER"
      width={size}
      height={size}
      decoding="sync"
      loading="eager"
      style={{
        width: '100%',
        height: '100%',
        objectFit: 'contain',
        display: 'block',
        filter: glow ? 'drop-shadow(0 2px 10px rgba(255, 107, 0, 0.42))' : undefined,
      }}
      draggable={false}
    />
  </div>
));
