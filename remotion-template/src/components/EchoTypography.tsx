import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import type { Palette } from './EditorialHeader';

interface EchoTypographyProps {
  leadText?: string;
  heroText: string;
  followText?: string;
  ghostText?: string;
  palette: Palette;
  heroSize?: number;
  topOffset?: number;
  isEnglish?: boolean;
  centerHero?: boolean;
}

const WordRevealLine: React.FC<{
  text: string;
  startFrame: number;
  fontSize: number;
  fontWeight: number;
  color: string;
  marginBottom?: number;
  marginTop?: number;
}> = ({ text, startFrame, fontSize, fontWeight, color, marginBottom = 0, marginTop = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const words = text.split(' ');

  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: '0 16px',
        marginBottom,
        marginTop,
        fontSize,
        fontWeight,
        lineHeight: 1.25,
        color,
      }}
    >
      {words.map((word, idx) => {
        const p = spring({
          frame: Math.max(0, frame - startFrame - idx * 3),
          fps,
          config: { damping: 16, stiffness: 210, mass: 0.7 },
        });
        const blur = interpolate(p, [0, 1], [14, 0]);
        const y = interpolate(p, [0, 1], [16, 0]);
        return (
          <span
            key={idx}
            style={{
              display: 'inline-block',
              opacity: p,
              filter: blur > 0.2 ? `blur(${blur}px)` : 'none',
              transform: `translateY(${y}px)`,
            }}
          >
            {word}
          </span>
        );
      })}
    </div>
  );
};

export const EchoTypography: React.FC<EchoTypographyProps> = ({
  leadText,
  heroText,
  followText,
  ghostText,
  palette,
  heroSize = 118,
  topOffset = 185,
  isEnglish = false,
  centerHero = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const leadWordCount = leadText ? leadText.split(' ').length : 0;
  const heroStart = leadWordCount > 0 ? Math.min(10, leadWordCount * 2 + 2) : 2;
  const followStart = heroStart + 8;

  const heroProgress = spring({
    frame: Math.max(0, frame - heroStart),
    fps,
    config: { damping: 14, stiffness: 190, mass: 0.8 },
  });

  const heroBlur = interpolate(heroProgress, [0, 1], [16, 0]);
  const heroY = interpolate(heroProgress, [0, 1], [24, 0]);
  const heroScale = interpolate(heroProgress, [0, 1], [0.92, 1]);

  const ghostScale = interpolate(frame, [0, 75], [0.96, 1.05], { extrapolateRight: 'clamp' });
  const ghostOpacity = palette === 'cream' ? 0.08 : palette === 'noir' ? 0.09 : 0.14;

  const leadColor = palette === 'cream' ? '#141414' : '#FFFFFF';
  const heroColor = palette === 'cream' ? '#C30026' : '#FFFFFF';
  const ghostColor = palette === 'cream' ? '#111111' : palette === 'noir' ? '#FFFFFF' : '#000000';

  return (
    <>
      {/* Giant Blurred Ghost Echo Background Layer */}
      <div
        style={{
          position: 'absolute',
          top: centerHero ? '34%' : '23%',
          left: -120,
          right: -120,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          pointerEvents: 'none',
          zIndex: 4,
          transform: `scale(${ghostScale})`,
          opacity: ghostOpacity,
          filter: 'blur(10px)',
          fontFamily: 'Cairo, sans-serif',
          fontWeight: 900,
          fontSize: 330,
          lineHeight: 1,
          color: ghostColor,
          textAlign: 'center',
          whiteSpace: 'nowrap',
          direction: isEnglish ? 'ltr' : 'rtl',
        }}
      >
        {ghostText || heroText}
      </div>

      {/* 3-Tier Sharp Foreground Typography */}
      <div
        style={{
          position: 'absolute',
          top: centerHero ? '38%' : topOffset,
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
          <WordRevealLine
            text={leadText}
            startFrame={0}
            fontSize={48}
            fontWeight={600}
            color={leadColor}
            marginBottom={6}
          />
        )}

        <div
          style={{
            fontSize: heroSize,
            fontWeight: 900,
            lineHeight: 1.08,
            color: heroColor,
            opacity: heroProgress,
            filter: heroBlur > 0.2 ? `blur(${heroBlur}px)` : 'none',
            transform: `translateY(${heroY}px) scale(${heroScale})`,
            textShadow:
              palette === 'cream'
                ? '0 8px 24px rgba(195,0,38,0.12)'
                : '0 10px 32px rgba(0,0,0,0.35)',
          }}
        >
          {heroText}
        </div>

        {followText && (
          <WordRevealLine
            text={followText}
            startFrame={followStart}
            fontSize={46}
            fontWeight={500}
            color={leadColor}
            marginTop={10}
          />
        )}
      </div>
    </>
  );
};
