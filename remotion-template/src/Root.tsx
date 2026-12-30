import React from 'react';
import { Composition } from 'remotion';
import { CrimsonEditorialReel } from './CrimsonEditorialReel';
import { FPS, SAMPLE_SCENES } from './data';

const totalFrames = SAMPLE_SCENES.reduce(
  (acc, s) => acc + Math.round(s.durationSec * FPS),
  0
);

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="CrimsonEditorialReel"
        component={CrimsonEditorialReel}
        durationInFrames={totalFrames}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{
          scenes: SAMPLE_SCENES,
          useAudio: true,
        }}
      />
    </>
  );
};
