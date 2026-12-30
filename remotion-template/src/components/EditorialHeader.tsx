import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';

export type Palette = 'cream' | 'noir' | 'crimson';

interface EditorialHeaderProps {
  category: string;
  series: string;
  slideNumber?: number;
  palette: Palette;
}

export const EditorialHeader: React.FC<EditorialHeaderProps> = ({
  category,
  series,
  slideNumber,
  palette,
}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 8], [0, 1], { extrapolateRight: 'clamp' });

  const textColor = palette === 'cream' ? '#1A1A1A' : '#FFFFFF';
  const mutedColor = palette === 'cream' ? 'rgba(26,26,26,0.62)' : 'rgba(255,255,255,0.68)';
  const ruleColor = palette === 'cream' ? 'rgba(26,26,26,0.32)' : 'rgba(255,255,255,0.28)';

  return (
    <div
      style={{
        position: 'absolute',
        top: 64,
        left: 64,
        right: 64,
        zIndex: 30,
        opacity,
        direction: 'rtl',
        fontFamily: 'Cairo, sans-serif',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingBottom: 16,
          borderBottom: `1.5px solid ${ruleColor}`,
          fontSize: 24,
        }}
      >
        <span style={{ fontWeight: 700, color: textColor }}>{category}</span>
        <span style={{ fontWeight: 500, color: mutedColor }}>{series}</span>
        <span style={{ fontWeight: 600, color: textColor, minWidth: 28, textAlign: 'left' }}>
          {slideNumber ?? ''}
        </span>
      </div>
    </div>
  );
};
