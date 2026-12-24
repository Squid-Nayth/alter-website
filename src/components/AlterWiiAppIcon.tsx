import React from 'react';

export interface AlterWiiAppIconProps {
  appId: string;
  iconSrc: string;
  size?: number;
  isHovered?: boolean;
  isSelected?: boolean;
  variant?: 'tile' | 'solid';
}

export const AlterWiiAppIcon: React.FC<AlterWiiAppIconProps> = React.memo(
  ({ appId, iconSrc, size = 64, isHovered = false, isSelected = false, variant = 'tile' }) => {
    const bezelPad = Math.max(3, Math.round(size * 0.07));
    const outerRadius = Math.round(size * 0.27);
    const innerRadius = Math.max(6, outerRadius - bezelPad);
    const glyphSize = Math.round(size * 0.56);
    const dotTile = Math.max(6, Math.round(size * 0.11));

    return (
      <div
        className="alter-wii-icon"
        data-app-theme={appId}
        data-variant={variant === 'solid' ? 'solid' : undefined}
        data-hovered={isHovered ? 'true' : undefined}
        data-selected={isSelected ? 'true' : undefined}
        style={{
          width: size,
          height: size,
          padding: bezelPad,
          borderRadius: outerRadius,
        }}
      >
        <div
          className="alter-wii-icon-face"
          style={{
            borderRadius: innerRadius,
            backgroundSize: `100% 100%, 100% 100%, ${dotTile}px ${dotTile}px`,
          }}
        >
          <div className="alter-wii-icon-sheen" />
          <div
            aria-hidden="true"
            className="alter-wii-icon-glyph"
            style={{
              width: glyphSize,
              height: glyphSize,
              WebkitMaskImage: `url("${iconSrc}")`,
              maskImage: `url("${iconSrc}")`,
            }}
          />
        </div>
      </div>
    );
  }
);
