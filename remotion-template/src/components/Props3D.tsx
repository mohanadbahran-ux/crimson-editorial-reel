import React, { useMemo } from 'react';
import { ThreeCanvas } from '@remotion/three';
import * as THREE from 'three';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import type { Palette } from './EditorialHeader';

const StudioLights: React.FC = () => (
  <>
    <ambientLight intensity={0.65} />
    <spotLight position={[0, 7, 5]} angle={0.55} penumbra={0.6} intensity={2.6} color="#ffffff" />
    <directionalLight position={[-4, 4, 4]} intensity={1.1} color="#fff5ee" />
    <pointLight position={[3, -2, 3]} intensity={1.2} color="#D40028" />
    <pointLight position={[-3, -2, -2]} intensity={0.8} color="#99aabb" />
  </>
);

export const SubjectCircleProp: React.FC<{ palette: Palette }> = ({ palette }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 140 } });
  const circleScale = interpolate(pop, [0, 1], [0.75, 1]);
  const floatY = Math.sin(frame * 0.07) * 5;

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 980,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'flex-end',
        zIndex: 12,
        pointerEvents: 'none',
      }}
    >
      {palette === 'cream' && (
        <div
          style={{
            position: 'absolute',
            bottom: 85,
            width: 760,
            height: 760,
            borderRadius: '50%',
            background: 'radial-gradient(circle at 38% 35%, #E0002B, #B50020)',
            boxShadow: '0 24px 80px rgba(195,0,38,0.28)',
            transform: `scale(${circleScale})`,
          }}
        />
      )}

      <svg
        width="700"
        height="780"
        viewBox="0 0 400 450"
        style={{
          position: 'relative',
          zIndex: 15,
          transform: `translateY(${floatY + (1 - pop) * 50}px)`,
          filter: 'drop-shadow(0 24px 48px rgba(0,0,0,0.48))',
        }}
      >
        <defs>
          <linearGradient id="bwBody" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F5F5F5" />
            <stop offset="100%" stopColor="#B2B2B2" />
          </linearGradient>
          <linearGradient id="bwSkin" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#DEDEDE" />
            <stop offset="55%" stopColor="#949494" />
            <stop offset="100%" stopColor="#424242" />
          </linearGradient>
          <linearGradient id="bwHair" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#262626" />
            <stop offset="100%" stopColor="#080808" />
          </linearGradient>
        </defs>
        <path
          d="M35 450 C35 335, 100 300, 158 292 L242 292 C300 300, 365 335, 365 450 Z"
          fill="url(#bwBody)"
        />
        <path d="M155 292 Q200 330 245 292" fill="none" stroke="#787878" strokeWidth="6" />
        <rect x="172" y="232" width="56" height="70" rx="22" fill="url(#bwSkin)" />
        <rect x="138" y="102" width="124" height="154" rx="58" fill="url(#bwSkin)" />
        <path
          d="M135 155 C132 95, 168 72, 205 72 C246 72, 268 100, 264 155 C255 125, 232 114, 200 116 C168 118, 145 128, 135 155 Z"
          fill="url(#bwHair)"
        />
        <path
          d="M142 192 C144 238, 170 258, 200 258 C230 258, 256 238, 258 192 C246 210, 224 218, 200 218 C176 218, 154 210, 142 192 Z"
          fill="#1A1A1A"
          opacity="0.9"
        />
        <path d="M158 158 Q172 150 186 157" stroke="#111" strokeWidth="5" fill="none" strokeLinecap="round" />
        <path d="M214 157 Q228 150 242 158" stroke="#111" strokeWidth="5" fill="none" strokeLinecap="round" />
        <circle cx="172" cy="170" r="6" fill="#111" />
        <circle cx="228" cy="170" r="6" fill="#111" />
        <rect x="193" y="316" width="14" height="20" rx="5" fill="#1C1C1C" />
        <circle cx="200" cy="316" r="7" fill="#333" stroke="#777" strokeWidth="2" />
      </svg>
    </div>
  );
};

export const CinemaCameraProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 140 } });
  const rotY = -0.55 + Math.sin(frame * 0.04) * 0.14;
  const floatY = Math.sin(frame * 0.07) * 0.08;
  const blink = Math.floor(frame / 9) % 2 === 0 ? 1 : 0.25;

  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 15, pointerEvents: 'none' }}>
      <ThreeCanvas width={1080} height={1920} camera={{ position: [0, 0.2, 5.8], fov: 40 }}>
        <StudioLights />
        <group
          position={[0, -0.35 + floatY, 0]}
          rotation={[0.14, rotY, 0]}
          scale={interpolate(pop, [0, 1], [0.75, 1.05])}
        >
          {/* Main Camera Body */}
          <mesh position={[0.25, 0, 0]}>
            <boxGeometry args={[1.65, 1.25, 1.15]} />
            <meshStandardMaterial color="#1D1D22" roughness={0.45} metalness={0.35} />
          </mesh>
          {/* Top Handle + Monitor */}
          <mesh position={[0.2, 0.98, 0]}>
            <boxGeometry args={[0.95, 0.52, 0.16]} />
            <meshStandardMaterial color="#25252B" roughness={0.4} metalness={0.4} />
          </mesh>
          <mesh position={[0.2, 0.68, 0]}>
            <cylinderGeometry args={[0.08, 0.08, 0.3, 16]} />
            <meshStandardMaterial color="#55555F" metalness={0.8} roughness={0.25} />
          </mesh>
          {/* Lens Barrel */}
          <mesh position={[-0.95, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.52, 0.56, 0.95, 36]} />
            <meshStandardMaterial color="#18181C" roughness={0.35} metalness={0.5} />
          </mesh>
          {/* Red Accent Ring */}
          <mesh position={[-1.32, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <torusGeometry args={[0.5, 0.04, 16, 40]} />
            <meshStandardMaterial color="#D40028" roughness={0.25} metalness={0.4} />
          </mesh>
          {/* Glossy Red Lens Glass */}
          <mesh position={[-1.42, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <sphereGeometry args={[0.42, 32, 24, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshPhysicalMaterial
              color="#C30026"
              roughness={0.05}
              metalness={0.1}
              clearcoat={1}
              clearcoatRoughness={0.05}
            />
          </mesh>
          {/* Metallic Rails */}
          <mesh position={[-0.1, -0.78, 0.32]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.045, 0.045, 2.5, 16]} />
            <meshStandardMaterial color="#9A9AA4" metalness={0.9} roughness={0.2} />
          </mesh>
          <mesh position={[-0.1, -0.78, -0.32]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.045, 0.045, 2.5, 16]} />
            <meshStandardMaterial color="#9A9AA4" metalness={0.9} roughness={0.2} />
          </mesh>
        </group>
      </ThreeCanvas>

      {/* Blinking REC Indicator */}
      <div
        style={{
          position: 'absolute',
          bottom: 340,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 14,
          fontFamily: 'Cairo, sans-serif',
          fontSize: 34,
          fontWeight: 800,
          color: '#FFFFFF',
          letterSpacing: 3,
        }}
      >
        <span
          style={{
            width: 20,
            height: 20,
            borderRadius: '50%',
            backgroundColor: '#D40028',
            opacity: blink,
            boxShadow: '0 0 18px #D40028',
          }}
        />
        REC
      </div>
    </div>
  );
};

export const CameraLensProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 140 } });
  const rotY = -0.38 + Math.sin(frame * 0.045) * 0.16;

  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 15, pointerEvents: 'none' }}>
      {/* Concentric Thin Editorial Rings */}
      {[420, 580, 740, 900].map((size, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            top: '55%',
            left: '50%',
            width: size,
            height: size,
            marginLeft: -size / 2,
            marginTop: -size / 2,
            borderRadius: '50%',
            border: '1.5px solid rgba(17,17,17,0.12)',
            transform: `scale(${interpolate(pop, [0, 1], [0.75, 1])})`,
          }}
        />
      ))}
      <ThreeCanvas width={1080} height={1920} camera={{ position: [0, 0, 5.4], fov: 40 }}>
        <StudioLights />
        <group
          position={[0, -0.25, 0]}
          rotation={[0.22, rotY, -0.1]}
          scale={interpolate(pop, [0, 1], [0.78, 1.05])}
        >
          {/* Red Inner Ring Backlight */}
          <mesh position={[0, 0, -0.4]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[1.05, 1.05, 0.1, 48]} />
            <meshStandardMaterial color="#C30026" roughness={0.3} />
          </mesh>
          {/* Lens Barrel */}
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.85, 0.92, 1.5, 48]} />
            <meshStandardMaterial color="#1A1A1E" roughness={0.35} metalness={0.55} />
          </mesh>
          {/* Red Grip Band */}
          <mesh position={[0, 0, 0.3]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.88, 0.88, 0.14, 48]} />
            <meshStandardMaterial color="#D40028" roughness={0.25} />
          </mesh>
          {/* Front Glass */}
          <mesh position={[0, 0, 0.72]} rotation={[Math.PI / 2, 0, 0]}>
            <sphereGeometry args={[0.72, 36, 24, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshPhysicalMaterial
              color="#B80022"
              roughness={0.04}
              metalness={0.1}
              clearcoat={1}
              clearcoatRoughness={0.04}
            />
          </mesh>
        </group>
      </ThreeCanvas>
    </div>
  );
};

export const VideoCardProp: React.FC<{ variant: 'close' | '4k' }> = ({ variant }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 150 } });
  const progress = interpolate(frame, [0, 48], [0.08, 0.74], { extrapolateRight: 'clamp' });

  return (
    <div
      style={{
        position: 'absolute',
        top: 660,
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        zIndex: 16,
        transform: `scale(${interpolate(pop, [0, 1], [0.86, 1])})`,
      }}
    >
      <div
        style={{
          width: 720,
          height: 720,
          borderRadius: 36,
          background: 'linear-gradient(145deg, #2B2420, #121010)',
          border: variant === '4k' ? '14px solid #141416' : '2px solid rgba(255,255,255,0.18)',
          boxShadow: '0 32px 80px rgba(0,0,0,0.38)',
          position: 'relative',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(circle at 30% 30%, rgba(217,120,60,0.32), transparent 65%)',
          }}
        />
        <svg width="460" height="480" viewBox="0 0 300 320" style={{ zIndex: 2 }}>
          <path d="M40 320 C45 230, 95 210, 150 210 C205 210, 255 230, 260 320 Z" fill="#E8E4DC" />
          <circle cx="150" cy="130" r="54" fill="#C9A286" />
          <path d="M98 118 C100 72, 130 62, 155 62 C185 62, 204 82, 202 118 C186 96, 120 96, 98 118 Z" fill="#18181A" />
        </svg>

        <div
          style={{
            position: 'absolute',
            top: 32,
            right: 32,
            zIndex: 5,
            backgroundColor: '#D40028',
            color: '#FFFFFF',
            fontFamily: 'Cairo, sans-serif',
            fontWeight: 900,
            fontSize: variant === 'close' ? 36 : 30,
            width: variant === 'close' ? 76 : 96,
            height: variant === 'close' ? 76 : 64,
            borderRadius: variant === 'close' ? '50%' : 14,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 8px 24px rgba(212,0,40,0.45)',
          }}
        >
          {variant === 'close' ? '✕' : '4K'}
        </div>

        {variant === 'close' && (
          <div style={{ position: 'absolute', bottom: 34, left: 40, right: 40, zIndex: 5 }}>
            <div style={{ color: '#FFFFFF', fontFamily: 'Cairo, sans-serif', fontSize: 24, fontWeight: 700, marginBottom: 10 }}>
              0:02
            </div>
            <div style={{ width: '100%', height: 8, borderRadius: 99, backgroundColor: 'rgba(255,255,255,0.28)', overflow: 'hidden' }}>
              <div style={{ width: `${progress * 100}%`, height: '100%', backgroundColor: '#D40028', borderRadius: 99 }} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export const ThreePedestalsProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 130 } });
  const yShift = interpolate(pop, [0, 1], [-1.2, 0]);

  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 15, pointerEvents: 'none' }}>
      <ThreeCanvas width={1080} height={1920} camera={{ position: [0, 0.5, 6.6], fov: 42 }}>
        <StudioLights />
        <group position={[0, -1.25 + yShift, 0]}>
          {/* Left Pedestal (White) + Mic */}
          <mesh position={[-1.45, -0.3, 0]}>
            <cylinderGeometry args={[0.52, 0.56, 2.2, 36]} />
            <meshStandardMaterial color="#E6E2D8" roughness={0.35} />
          </mesh>
          <mesh position={[-1.45, 1.15, 0]}>
            <capsuleGeometry args={[0.22, 0.35, 12, 24]} />
            <meshStandardMaterial color="#C8C8D0" metalness={0.7} roughness={0.25} />
          </mesh>

          {/* Center Pedestal (Crimson) + Hook */}
          <mesh position={[0, 0.05, 0.25]}>
            <cylinderGeometry args={[0.56, 0.6, 2.9, 36]} />
            <meshStandardMaterial color="#C80024" roughness={0.25} metalness={0.15} />
          </mesh>
          <mesh position={[0, 1.95, 0.25]} rotation={[0, 0, Math.PI]}>
            <torusGeometry args={[0.24, 0.06, 16, 32, Math.PI * 1.4]} />
            <meshPhysicalMaterial color="#E00028" clearcoat={1} roughness={0.1} />
          </mesh>

          {/* Right Pedestal (White) + Clapperboard */}
          <mesh position={[1.45, -0.3, 0]}>
            <cylinderGeometry args={[0.52, 0.56, 2.2, 36]} />
            <meshStandardMaterial color="#E6E2D8" roughness={0.35} />
          </mesh>
          <mesh position={[1.45, 1.15, 0]} rotation={[0, -0.2, 0]}>
            <boxGeometry args={[0.72, 0.52, 0.14]} />
            <meshStandardMaterial color="#1E1E24" roughness={0.4} />
          </mesh>
          <mesh position={[1.45, 1.15, 0.09]} rotation={[0, -0.2, 0]}>
            <boxGeometry args={[0.28, 0.2, 0.04]} />
            <meshStandardMaterial color="#D40028" roughness={0.25} />
          </mesh>
        </group>
      </ThreeCanvas>
    </div>
  );
};

export const RedHookProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 12, stiffness: 130 } });
  const swing = Math.sin(frame * 0.08) * 0.08;

  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 15, pointerEvents: 'none' }}>
      <ThreeCanvas width={1080} height={1920} camera={{ position: [0, 0, 5.8], fov: 40 }}>
        <StudioLights />
        <group position={[0, interpolate(pop, [0, 1], [1.4, -0.35]), 0]} rotation={[0, 0.25, swing]}>
          {/* Steel Wire */}
          <mesh position={[0.35, 1.7, 0]}>
            <cylinderGeometry args={[0.018, 0.018, 2.6, 12]} />
            <meshStandardMaterial color="#777777" metalness={0.8} roughness={0.2} />
          </mesh>
          {/* Eyelet */}
          <mesh position={[0.35, 0.45, 0]}>
            <torusGeometry args={[0.14, 0.05, 16, 32]} />
            <meshPhysicalMaterial color="#D40028" clearcoat={1} roughness={0.08} />
          </mesh>
          {/* Vertical Shank */}
          <mesh position={[0.35, -0.15, 0]}>
            <cylinderGeometry args={[0.11, 0.11, 1.1, 24]} />
            <meshPhysicalMaterial color="#D40028" clearcoat={1} roughness={0.08} />
          </mesh>
          {/* Hook Curve */}
          <mesh position={[-0.08, -0.68, 0]} rotation={[0, 0, Math.PI]}>
            <torusGeometry args={[0.43, 0.11, 24, 48, Math.PI * 1.28]} />
            <meshPhysicalMaterial color="#D40028" clearcoat={1} roughness={0.08} />
          </mesh>
        </group>
      </ThreeCanvas>
    </div>
  );
};

export const ClapperboardProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 150 } });
  const clapAngle = interpolate(pop, [0, 1], [0.35, 0.08]);

  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 15, pointerEvents: 'none' }}>
      <ThreeCanvas width={1080} height={1920} camera={{ position: [0, 0.1, 5.6], fov: 40 }}>
        <StudioLights />
        <group
          position={[0, -0.4, 0]}
          rotation={[0.08, -0.22, 0]}
          scale={interpolate(pop, [0, 1], [0.78, 1.05])}
        >
          {/* Main Board */}
          <mesh position={[0, -0.25, 0]}>
            <boxGeometry args={[2.1, 1.4, 0.18]} />
            <meshStandardMaterial color="#1B1B20" roughness={0.45} metalness={0.2} />
          </mesh>
          {/* Red Play Badge */}
          <mesh position={[0.4, -0.25, 0.11]}>
            <boxGeometry args={[0.68, 0.48, 0.05]} />
            <meshStandardMaterial color="#D40028" roughness={0.25} />
          </mesh>
          {/* Top Clapper Arm */}
          <group position={[-1.05, 0.55, 0]} rotation={[0, 0, clapAngle]}>
            <mesh position={[1.05, 0.12, 0]}>
              <boxGeometry args={[2.1, 0.24, 0.18]} />
              <meshStandardMaterial color="#E6E2D8" roughness={0.3} />
            </mesh>
          </group>
        </group>
      </ThreeCanvas>
    </div>
  );
};

export const StudioMicWaveProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 140 } });
  const bars = [0.4, 0.75, 0.55, 0.95, 0.65, 0.85, 0.45, 0.9, 0.6, 0.7, 0.35];

  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 15, pointerEvents: 'none' }}>
      {/* Animated Audio Waveform Behind 3D Mic */}
      <div
        style={{
          position: 'absolute',
          bottom: 240,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 18,
          opacity: 0.42,
        }}
      >
        {bars.map((base, i) => {
          const h = 100 + Math.abs(Math.sin(frame * 0.24 + i * 0.8)) * 280 * base;
          return <div key={i} style={{ width: 18, height: h, borderRadius: 99, backgroundColor: '#FFFFFF' }} />;
        })}
      </div>

      <ThreeCanvas width={1080} height={1920} camera={{ position: [0, 0, 5.6], fov: 40 }}>
        <StudioLights />
        <group position={[0, -0.55 + (1 - pop) * -0.8, 0]} rotation={[0.08, 0.22, 0]}>
          {/* Mic Grille Capsule */}
          <mesh position={[0, 0.45, 0]}>
            <capsuleGeometry args={[0.45, 0.65, 16, 32]} />
            <meshStandardMaterial color="#DCDCE2" metalness={0.85} roughness={0.22} />
          </mesh>
          {/* Lower Dark Collar */}
          <mesh position={[0, -0.05, 0]}>
            <cylinderGeometry args={[0.46, 0.42, 0.45, 32]} />
            <meshStandardMaterial color="#18181C" roughness={0.4} metalness={0.4} />
          </mesh>
          {/* Red Indicator Button */}
          <mesh position={[0, -0.05, 0.44]}>
            <sphereGeometry args={[0.07, 16, 16]} />
            <meshStandardMaterial color="#D40028" emissive="#D40028" emissiveIntensity={0.6} />
          </mesh>
          {/* Stand Pole */}
          <mesh position={[0, -0.9, 0]}>
            <cylinderGeometry args={[0.07, 0.07, 1.4, 16]} />
            <meshStandardMaterial color="#2A2A30" metalness={0.7} roughness={0.3} />
          </mesh>
        </group>
      </ThreeCanvas>
    </div>
  );
};

export const GlossyHeartProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 12, stiffness: 140 } });
  const beat = 1 + Math.sin(frame * 0.18) * 0.04;
  const rotY = Math.sin(frame * 0.05) * 0.22;

  const heartGeo = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0.35);
    shape.bezierCurveTo(0, 0.55, -0.45, 0.9, -0.85, 0.55);
    shape.bezierCurveTo(-1.2, 0.2, -1.0, -0.45, 0, -1.05);
    shape.bezierCurveTo(1.0, -0.45, 1.2, 0.2, 0.85, 0.55);
    shape.bezierCurveTo(0.45, 0.9, 0, 0.55, 0, 0.35);
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.45,
      bevelEnabled: true,
      bevelSegments: 10,
      steps: 2,
      bevelSize: 0.16,
      bevelThickness: 0.18,
    });
    geo.center();
    return geo;
  }, []);

  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 15, pointerEvents: 'none' }}>
      <ThreeCanvas width={1080} height={1920} camera={{ position: [0, 0, 5.4], fov: 40 }}>
        <StudioLights />
        <mesh
          geometry={heartGeo}
          position={[0, -0.35, 0]}
          rotation={[0.08, rotY, 0]}
          scale={interpolate(pop, [0, 1], [0.65, 1.08]) * beat}
        >
          <meshPhysicalMaterial
            color="#D40028"
            roughness={0.08}
            metalness={0.05}
            clearcoat={1}
            clearcoatRoughness={0.06}
          />
        </mesh>
      </ThreeCanvas>
    </div>
  );
};
