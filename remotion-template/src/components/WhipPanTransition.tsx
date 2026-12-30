import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

interface WhipPanProps {
  children: React.ReactNode;
  direction?: 'left' | 'right' | 'up';
  durationInFrames: number;
}

export const WhipPanTransition: React.FC<WhipPanProps> = ({
  children,
  direction = 'left',
  durationInFrames,
}) => {
  const frame = useCurrentFrame();

  // Fast 6-frame whip-pan enter
  const enterProgress = interpolate(frame, [0, 6], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Fast 5-frame whip-pan exit
  const exitProgress = interpolate(
    frame,
    [Math.max(0, durationInFrames - 5), durationInFrames],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const enterOffset = (1 - enterProgress) * (direction === 'up' ? 360 : direction === 'left' ? 420 : -420);
  const exitOffset = exitProgress * (direction === 'up' ? -320 : direction === 'left' ? -420 : 420);
  const offset = enterOffset + exitOffset;

  const blurAmt = (1 - enterProgress) * 14 + exitProgress * 14;
  const scale = interpolate(enterProgress, [0, 1], [0.96, 1]) - exitProgress * 0.03;

  const transform =
    direction === 'up'
      ? `translateY(${offset}px) scale(${scale})`
      : `translateX(${offset}px) scale(${scale})`;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        transform,
        filter: blurAmt > 0.3 ? `blur(${blurAmt}px)` : 'none',
      }}
    >
      {children}
    </div>
  );
};
