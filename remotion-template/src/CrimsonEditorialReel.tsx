import React from 'react';
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from 'remotion';
import '@fontsource/cairo/500.css';
import '@fontsource/cairo/600.css';
import '@fontsource/cairo/700.css';
import '@fontsource/cairo/900.css';
import { EditorialHeader } from './components/EditorialHeader';
import { EchoTypography } from './components/EchoTypography';
import {
  CameraLensProp,
  CinemaCameraProp,
  ClapperboardProp,
  GlossyHeartProp,
  RedHookProp,
  StudioMicWaveProp,
  SubjectCircleProp,
  ThreePedestalsProp,
  VideoCardProp,
} from './components/Props3D';
import { FPS, SAMPLE_SCENES, type SceneItem } from './data';

const TRANSITION_FRAMES = 6;

const PaletteBackdrop: React.FC<{ palette: SceneItem['palette'] }> = ({ palette }) => {
  if (palette === 'cream') {
    return (
      <AbsoluteFill
        style={{
          background: 'radial-gradient(circle at 50% 42%, #E2E0D3 0%, #D5D3C4 100%)',
        }}
      />
    );
  }
  if (palette === 'noir') {
    return (
      <AbsoluteFill
        style={{
          background: 'radial-gradient(circle at 50% 50%, #0F0B0D 0%, #1A090F 100%)',
        }}
      >
        {/* Volumetric Top Spotlight Cone (#604D54) */}
        <div
          style={{
            position: 'absolute',
            top: -120,
            left: '50%',
            width: 900,
            height: 1100,
            marginLeft: -450,
            background:
              'radial-gradient(ellipse 46% 65% at 50% 10%, rgba(96,77,84,0.52) 0%, rgba(96,77,84,0.16) 45%, rgba(0,0,0,0) 78%)',
            pointerEvents: 'none',
          }}
        />
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(circle at 50% 45%, #D40028 0%, #96001C 100%)',
      }}
    />
  );
};

const SceneVisualProp: React.FC<{ scene: SceneItem }> = ({ scene }) => {
  switch (scene.archetype) {
    case 'subject-circle':
      return <SubjectCircleProp palette={scene.palette} />;
    case 'cinema-camera':
      return <CinemaCameraProp />;
    case 'camera-lens':
      return <CameraLensProp />;
    case 'video-close':
      return <VideoCardProp variant="close" />;
    case 'video-4k':
      return <VideoCardProp variant="4k" />;
    case 'three-pedestals':
      return <ThreePedestalsProp />;
    case 'red-hook':
      return <RedHookProp />;
    case 'clapperboard':
      return <ClapperboardProp />;
    case 'audio-wave':
      return <StudioMicWaveProp />;
    case 'glossy-heart':
      return <GlossyHeartProp />;
    case 'kinetic-climax':
      return null;
  }
};

const SceneWrapper: React.FC<{
  scene: SceneItem;
  durationInFrames: number;
  isFirst: boolean;
  isLast: boolean;
  nextDirection?: 'left' | 'right' | 'up';
}> = ({ scene, durationInFrames, isFirst, isLast, nextDirection = 'left' }) => {
  const frame = useCurrentFrame();

  // True 2-scene back-to-back Whip-Pan Push with directional motion blur
  const enterP = isFirst
    ? 1
    : interpolate(frame, [0, TRANSITION_FRAMES], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const exitStart = durationInFrames - TRANSITION_FRAMES;
  const exitP = isLast
    ? 0
    : interpolate(frame, [exitStart, durationInFrames], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const inDir = scene.panDirection;
  const enterX = inDir === 'left' ? (1 - enterP) * 1080 : inDir === 'right' ? (1 - enterP) * -1080 : 0;
  const enterY = inDir === 'up' ? (1 - enterP) * 1920 : 0;

  const exitX = nextDirection === 'left' ? -exitP * 1080 : nextDirection === 'right' ? exitP * 1080 : 0;
  const exitY = nextDirection === 'up' ? -exitP * 1920 : 0;

  const isMovingX = (enterP < 1 && inDir !== 'up') || (exitP > 0 && nextDirection !== 'up');
  const isMovingY = (enterP < 1 && inDir === 'up') || (exitP > 0 && nextDirection === 'up');

  const blurAmt = Math.sin(Math.PI * (1 - enterP)) * 28 + Math.sin(Math.PI * exitP) * 28;
  const filterId = isMovingX ? `url(#blurX-${scene.id})` : isMovingY ? `url(#blurY-${scene.id})` : undefined;

  return (
    <AbsoluteFill
      style={{
        transform: `translate3d(${enterX + exitX}px, ${enterY + exitY}px, 0)`,
        filter: blurAmt > 0.5 ? filterId : 'none',
        boxShadow: '0 0 24px rgba(0,0,0,0.45)',
      }}
    >
      <svg width="0" height="0" style={{ position: 'absolute' }}>
        <defs>
          <filter id={`blurX-${scene.id}`}>
            <feGaussianBlur stdDeviation={`${blurAmt.toFixed(1)} 0`} />
          </filter>
          <filter id={`blurY-${scene.id}`}>
            <feGaussianBlur stdDeviation={`0 ${blurAmt.toFixed(1)}`} />
          </filter>
        </defs>
      </svg>

      <PaletteBackdrop palette={scene.palette} />

      {scene.category && (
        <EditorialHeader
          category={scene.category}
          series={scene.series || ''}
          slideNumber={scene.slideNumber}
          palette={scene.palette}
        />
      )}

      <EchoTypography
        leadText={scene.leadText}
        heroText={scene.heroText}
        followText={scene.followText}
        ghostText={scene.ghostText}
        palette={scene.palette}
        heroSize={scene.heroSize}
        isEnglish={scene.isEnglish}
        centerHero={scene.centerHero}
        topOffset={scene.category ? 195 : 175}
      />

      <SceneVisualProp scene={scene} />
    </AbsoluteFill>
  );
};

export interface CrimsonEditorialReelProps {
  scenes?: SceneItem[];
  useAudio?: boolean;
}

export const CrimsonEditorialReel: React.FC<CrimsonEditorialReelProps> = ({
  scenes = SAMPLE_SCENES,
  useAudio = true,
}) => {
  let currentStart = 0;

  return (
    <AbsoluteFill style={{ backgroundColor: '#0F0B0D', overflow: 'hidden' }}>
      {scenes.map((scene, idx) => {
        const baseFrames = Math.round(scene.durationSec * FPS);
        const startFrame = idx === 0 ? 0 : currentStart - TRANSITION_FRAMES;
        const durationInFrames = idx === 0 ? baseFrames : baseFrames + TRANSITION_FRAMES;
        currentStart = startFrame + durationInFrames;

        const nextDirection = idx < scenes.length - 1 ? scenes[idx + 1].panDirection : 'left';
        const sfxFile =
          scene.sfxAccent === 'impact'
            ? 'sfx/sub_impact.wav'
            : scene.sfxAccent === 'click'
              ? 'sfx/click_rec.wav'
              : 'sfx/pop_accent.wav';

        return (
          <Sequence key={scene.id} from={startFrame} durationInFrames={durationInFrames}>
            <SceneWrapper
              scene={scene}
              durationInFrames={durationInFrames}
              isFirst={idx === 0}
              isLast={idx === scenes.length - 1}
              nextDirection={nextDirection}
            />

            {useAudio && idx > 0 && <Audio src={staticFile('sfx/whip_whoosh.wav')} volume={0.6} />}
            {useAudio && (
              <Sequence from={4}>
                <Audio src={staticFile(sfxFile)} volume={0.45} />
              </Sequence>
            )}
            {useAudio && scene.audioFile && (
              <Sequence from={idx === 0 ? 0 : 4}>
                <Audio src={staticFile(scene.audioFile)} volume={1.0} />
              </Sequence>
            )}
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
