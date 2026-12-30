import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile } from 'remotion';
import '@fontsource/cairo/500.css';
import '@fontsource/cairo/600.css';
import '@fontsource/cairo/700.css';
import '@fontsource/cairo/900.css';
import { EditorialHeader } from './components/EditorialHeader';
import { EchoTypography } from './components/EchoTypography';
import { WhipPanTransition } from './components/WhipPanTransition';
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

const PaletteBackdrop: React.FC<{ palette: SceneItem['palette'] }> = ({ palette }) => {
  if (palette === 'cream') {
    return (
      <AbsoluteFill
        style={{
          background: 'radial-gradient(circle at 50% 42%, #F4F1EA 0%, #E7E2D6 100%)',
        }}
      />
    );
  }
  if (palette === 'noir') {
    return (
      <AbsoluteFill style={{ backgroundColor: '#0C0C0E' }}>
        {/* Top Spotlight Cone */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(ellipse 65% 55% at 50% 8%, rgba(255,255,255,0.16) 0%, rgba(217,30,42,0.08) 42%, rgba(0,0,0,0) 78%)',
          }}
        />
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(circle at 50% 45%, #E82330 0%, #B8111C 100%)',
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
    <AbsoluteFill style={{ backgroundColor: '#0C0C0E', overflow: 'hidden' }}>
      {scenes.map((scene, idx) => {
        const durationInFrames = Math.round(scene.durationSec * FPS);
        const startFrame = currentStart;
        currentStart += durationInFrames;

        const sfxFile =
          scene.sfxAccent === 'impact'
            ? 'sfx/sub_impact.wav'
            : scene.sfxAccent === 'click'
              ? 'sfx/click_rec.wav'
              : 'sfx/pop_accent.wav';

        return (
          <Sequence key={scene.id} from={startFrame} durationInFrames={durationInFrames}>
            <WhipPanTransition direction={scene.panDirection} durationInFrames={durationInFrames}>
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
                ghostText={scene.ghostText}
                palette={scene.palette}
                heroSize={scene.heroSize}
                isEnglish={scene.isEnglish}
                centerHero={scene.centerHero}
                topOffset={scene.category ? 210 : 190}
              />

              <SceneVisualProp scene={scene} />
            </WhipPanTransition>

            {/* Whip-Pan Whoosh on scene transition */}
            {useAudio && idx > 0 && (
              <Audio src={staticFile('sfx/whip_whoosh.wav')} volume={0.55} />
            )}
            {/* Accent SFX */}
            {useAudio && (
              <Sequence from={3}>
                <Audio src={staticFile(sfxFile)} volume={0.45} />
              </Sequence>
            )}
            {/* Voiceover */}
            {useAudio && scene.audioFile && (
              <Sequence from={2}>
                <Audio src={staticFile(scene.audioFile)} volume={1.0} />
              </Sequence>
            )}
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
