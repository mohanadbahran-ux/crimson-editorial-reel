import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import type { Palette } from './EditorialHeader';

interface EchoTypographyProps {
  leadText?: string;
  heroText: string;
  ghostText?: string;
  palette: Palette;
  heroSize?: number;
  topOffset?: number;
  isEnglish?: boolean;
  centerHero?: boolean;
}

export const EchoTypography: React.FC<EchoTypographyProps> = ({
  leadText,
  heroText,
  ghostText,
  palette,
  heroSize = 112,
  topOffset = 210,
  isEnglish = false,
  centerHero = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const leadWords = leadText ? leadText.split(' ') : [];

  const heroProgress = spring({
    frame: Math.max(0, frame - (leadWords.length > 0 ? 5 : 1)),
    fps,
    config: { damping: 14, stiffness: 180, mass: 0.8 },
  });

  const heroBlur = interpolate(heroProgress, [0, 1], [14, 0]);
  const heroY = interpolate(heroProgress, [0, 1], [28, 0]);
  const heroScale = interpolate(heroProgress, [0, 1], [0.92, 1]);

  const ghostScale = interpolate(frame, [0, 60], [0.96, 1.04], { extrapolateRight: 'clamp' });
  const ghostOpacity = palette === 'cream' ? 0.08 : palette === 'noir' ? 0.09 : 0.14;

  const leadColor = palette === 'cream' ? '#141414' : '#FFFFFF';
  const heroColor = palette === 'cream' ? '#D91E2A' : '#FFFFFF';
  const ghostColor = palette === 'cream' ? '#111111' : palette === 'noir' ? '#FFFFFF' : '#000000';

  return (
    <>
      {/* Blurred Ghost Echo Background Layer */}
      <div
        style={{
          position: 'absolute',
          top: centerHero ? '36%' : '23%',
          left: -80,
          right: -80,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          pointerEvents: 'none',
          zIndex: 4,
          transform: `scale(${ghostScale})`,
          opacity: ghostOpacity,
          filter: 'blur(9px)',
          fontFamily: 'Cairo, sans-serif',
          fontWeight: 900,
          fontSize: 270,
          lineHeight: 1,
          color: ghostColor,
          textAlign: 'center',
          whiteSpace: 'nowrap',
          direction: isEnglish ? 'ltr' : 'rtl',
        }}
      >
        {ghostText || heroText}
      </div>

      {/* Foreground Sharp Dual-Layer Headline */}
      <div
        style={{
          position: 'absolute',
          top: centerHero ? '36%' : topOffset,
          left: 56,
          right: 56,
          zIndex: 25,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          direction: isEnglish ? 'ltr' : 'rtl',
          fontFamily: 'Cairo, sans-serif',
        }}
      >
        {leadText && (
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '0 16px',
              marginBottom: 10,
              fontSize: 52,
              fontWeight: 600,
              lineHeight: 1.25,
              color: leadColor,
            }}
          >
            {leadWords.map((word, idx) => {
              const p = spring({
                frame: Math.max(0, frame - idx * 2),
                fps,
                config: { damping: 16, stiffness: 200 },
              });
              const b = interpolate(p, [0, 1], [10, 0]);
              const y = interpolate(p, [0, 1], [18, 0]);
              return (
                <span
                  key={idx}
                  style={{
                    display: 'inline-block',
                    opacity: p,
                    filter: `blur(${b}px)`,
                    transform: `translateY(${y}px)`,
                  }}
                >
                  {word}
                </span>
              );
            })}
          </div>
        )}

        <div
          style={{
            fontSize: heroSize,
            fontWeight: 900,
            lineHeight: 1.12,
            color: heroColor,
            opacity: heroProgress,
            filter: `blur(${heroBlur}px)`,
            transform: `translateY(${heroY}px) scale(${heroScale})`,
            textShadow:
              palette === 'cream'
                ? '0 8px 24px rgba(217,30,42,0.12)'
                : '0 10px 32px rgba(0,0,0,0.35)',
          }}
        >
          {heroText}
        </div>
      </div>
    </>
  );
};
