import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import type { Palette } from './EditorialHeader';

export const SubjectCircleProp: React.FC<{ palette: Palette }> = ({ palette }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 140 } });
  const circleScale = interpolate(pop, [0, 1], [0.75, 1]);
  const floatY = Math.sin(frame * 0.07) * 6;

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
      {/* Signature Crimson Red Circle */}
      {palette === 'cream' && (
        <div
          style={{
            position: 'absolute',
            bottom: 90,
            width: 740,
            height: 740,
            borderRadius: '50%',
            background: 'radial-gradient(circle at 38% 35%, #E82734, #C81420)',
            boxShadow: '0 30px 90px rgba(217,30,42,0.28)',
            transform: `scale(${circleScale})`,
          }}
        />
      )}

      {/* High-Contrast Monochrome Creator Bust SVG */}
      <svg
        width="680"
        height="760"
        viewBox="0 0 400 450"
        style={{
          position: 'relative',
          zIndex: 15,
          transform: `translateY(${floatY + (1 - pop) * 50}px)`,
          filter: 'drop-shadow(0 20px 45px rgba(0,0,0,0.45))',
        }}
      >
        <defs>
          <linearGradient id="bwBody" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F4F4F4" />
            <stop offset="100%" stopColor="#B8B8B8" />
          </linearGradient>
          <linearGradient id="bwSkin" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#D8D8D8" />
            <stop offset="55%" stopColor="#9A9A9A" />
            <stop offset="100%" stopColor="#4A4A4A" />
          </linearGradient>
          <linearGradient id="bwHair" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2A2A2A" />
            <stop offset="100%" stopColor="#0A0A0A" />
          </linearGradient>
        </defs>
        {/* Shoulders / Sweatshirt */}
        <path
          d="M35 450 C35 335, 100 300, 158 292 L242 292 C300 300, 365 335, 365 450 Z"
          fill="url(#bwBody)"
        />
        <path
          d="M155 292 Q200 330 245 292"
          fill="none"
          stroke="#7A7A7A"
          strokeWidth="6"
        />
        {/* Neck */}
        <rect x="172" y="232" width="56" height="70" rx="22" fill="url(#bwSkin)" />
        {/* Head */}
        <rect x="138" y="102" width="124" height="154" rx="58" fill="url(#bwSkin)" />
        {/* Hair */}
        <path
          d="M135 155 C132 95, 168 72, 205 72 C246 72, 268 100, 264 155 C255 125, 232 114, 200 116 C168 118, 145 128, 135 155 Z"
          fill="url(#bwHair)"
        />
        {/* Beard & Mustache */}
        <path
          d="M142 192 C144 238, 170 258, 200 258 C230 258, 256 238, 258 192 C246 210, 224 218, 200 218 C176 218, 154 210, 142 192 Z"
          fill="#1B1B1B"
          opacity="0.88"
        />
        {/* Eyes & Brows */}
        <path d="M158 158 Q172 150 186 157" stroke="#111" strokeWidth="5" fill="none" strokeLinecap="round" />
        <path d="M214 157 Q228 150 242 158" stroke="#111" strokeWidth="5" fill="none" strokeLinecap="round" />
        <circle cx="172" cy="170" r="6" fill="#111" />
        <circle cx="228" cy="170" r="6" fill="#111" />
        {/* Lavalier Mic on collar */}
        <rect x="193" y="316" width="14" height="20" rx="5" fill="#1C1C1C" />
        <circle cx="200" cy="316" r="7" fill="#333" stroke="#777" strokeWidth="2" />
      </svg>
    </div>
  );
};

export const CinemaCameraProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 150 } });
  const floatY = Math.sin(frame * 0.08) * 10;
  const blink = Math.floor(frame / 10) % 2 === 0 ? 1 : 0.25;

  return (
    <div
      style={{
        position: 'absolute',
        top: 670,
        left: 0,
        right: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        zIndex: 15,
        transform: `translateY(${floatY}px) scale(${interpolate(pop, [0, 1], [0.82, 1])})`,
      }}
    >
      <svg width="560" height="440" viewBox="0 0 420 330" style={{ filter: 'drop-shadow(0 32px 60px rgba(0,0,0,0.65))' }}>
        <defs>
          <linearGradient id="camBody" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3B3B40" />
            <stop offset="100%" stopColor="#141418" />
          </linearGradient>
          <radialGradient id="redLens" cx="40%" cy="35%" r="60%">
            <stop offset="0%" stopColor="#FF5A65" />
            <stop offset="55%" stopColor="#C81020" />
            <stop offset="100%" stopColor="#3A040A" />
          </radialGradient>
        </defs>
        {/* Top Monitor */}
        <rect x="165" y="25" width="110" height="68" rx="10" fill="#2A2A2E" stroke="#4A4A52" strokeWidth="3" />
        <rect x="208" y="93" width="24" height="22" fill="#1E1E22" />
        {/* Camera Body */}
        <rect x="145" y="112" width="195" height="145" rx="22" fill="url(#camBody)" stroke="#4E4E56" strokeWidth="2" />
        {/* Rails */}
        <rect x="65" y="268" width="245" height="10" rx="5" fill="#787882" />
        {/* Lens Barrel */}
        <rect x="75" y="132" width="85" height="106" rx="12" fill="#242428" />
        <ellipse cx="75" cy="185" rx="34" ry="54" fill="#141418" stroke="#D91E2A" strokeWidth="4" />
        <ellipse cx="75" cy="185" rx="24" ry="40" fill="url(#redLens)" />
        <ellipse cx="68" cy="170" rx="8" ry="12" fill="rgba(255,255,255,0.45)" />
        {/* Side REC LED */}
        <circle cx="295" cy="212" r="8" fill="#D91E2A" opacity={blink} />
        <rect x="220" y="145" width="90" height="42" rx="8" fill="#18181C" />
      </svg>

      {/* Blinking REC Indicator */}
      <div
        style={{
          marginTop: 28,
          display: 'flex',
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
            width: 22,
            height: 22,
            borderRadius: '50%',
            backgroundColor: '#D91E2A',
            opacity: blink,
            boxShadow: '0 0 18px #D91E2A',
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
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 150 } });
  const rot = Math.sin(frame * 0.05) * 4;

  return (
    <div
      style={{
        position: 'absolute',
        top: 640,
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 15,
      }}
    >
      {/* Concentric Editorial Rings */}
      {[420, 560, 700].map((size, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            width: size,
            height: size,
            borderRadius: '50%',
            border: '1.5px solid rgba(17,17,17,0.14)',
            transform: `scale(${interpolate(pop, [0, 1], [0.7, 1])})`,
          }}
        />
      ))}
      <svg
        width="480"
        height="480"
        viewBox="0 0 360 360"
        style={{
          transform: `rotate(${rot}deg) scale(${interpolate(pop, [0, 1], [0.8, 1])})`,
          filter: 'drop-shadow(0 28px 50px rgba(0,0,0,0.28))',
        }}
      >
        <defs>
          <radialGradient id="lensGlass" cx="42%" cy="38%" r="55%">
            <stop offset="0%" stopColor="#FF4C58" />
            <stop offset="55%" stopColor="#B80D1A" />
            <stop offset="100%" stopColor="#1B0508" />
          </radialGradient>
        </defs>
        <circle cx="180" cy="180" r="155" fill="#1C1C20" />
        <circle cx="180" cy="180" r="138" fill="none" stroke="#D91E2A" strokeWidth="5" />
        <circle cx="180" cy="180" r="118" fill="#2A2A30" stroke="#4A4A52" strokeWidth="3" />
        <circle cx="180" cy="180" r="95" fill="url(#lensGlass)" />
        <ellipse cx="148" cy="145" rx="22" ry="14" transform="rotate(-25 148 145)" fill="rgba(255,255,255,0.42)" />
      </svg>
    </div>
  );
};

export const VideoCardProp: React.FC<{ variant: 'close' | '4k' }> = ({ variant }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 150 } });
  const progress = interpolate(frame, [0, 42], [0.1, 0.72], { extrapolateRight: 'clamp' });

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
          boxShadow: '0 32px 80px rgba(0,0,0,0.35)',
          position: 'relative',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'center',
        }}
      >
        {/* Warm studio ambient glow inside card */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(circle at 30% 30%, rgba(217,120,60,0.28), transparent 65%)',
          }}
        />
        {/* Stylized creator silhouette inside card */}
        <svg width="460" height="480" viewBox="0 0 300 320" style={{ zIndex: 2 }}>
          <path d="M40 320 C45 230, 95 210, 150 210 C205 210, 255 230, 260 320 Z" fill="#E8E4DC" />
          <circle cx="150" cy="130" r="54" fill="#C9A286" />
          <path d="M98 118 C100 72, 130 62, 155 62 C185 62, 204 82, 202 118 C186 96, 120 96, 98 118 Z" fill="#18181A" />
        </svg>

        {/* Top-Right Badge: Red X or 4K */}
        <div
          style={{
            position: 'absolute',
            top: 32,
            right: 32,
            zIndex: 5,
            backgroundColor: '#D91E2A',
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
            boxShadow: '0 8px 24px rgba(217,30,42,0.45)',
          }}
        >
          {variant === 'close' ? '✕' : '4K'}
        </div>

        {/* Bottom Progress Bar for close variant */}
        {variant === 'close' && (
          <div
            style={{
              position: 'absolute',
              bottom: 34,
              left: 40,
              right: 40,
              zIndex: 5,
            }}
          >
            <div
              style={{
                color: '#FFFFFF',
                fontFamily: 'Cairo, sans-serif',
                fontSize: 24,
                fontWeight: 700,
                marginBottom: 10,
              }}
            >
              0:02
            </div>
            <div
              style={{
                width: '100%',
                height: 8,
                borderRadius: 99,
                backgroundColor: 'rgba(255,255,255,0.28)',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${progress * 100}%`,
                  height: '100%',
                  backgroundColor: '#D91E2A',
                  borderRadius: 99,
                }}
              />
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

  const items = [
    { label: 'الصوت', color: '#E8E4DC', icon: 'mic', delay: 2, height: 340 },
    { label: 'الهوك', color: '#D91E2A', icon: 'hook', delay: 0, height: 430 },
    { label: 'السرد', color: '#E8E4DC', icon: 'clap', delay: 4, height: 340 },
  ];

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 0,
        left: 40,
        right: 40,
        height: 860,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'flex-end',
        gap: 32,
        zIndex: 15,
      }}
    >
      {items.map((item, idx) => {
        const p = spring({ frame: Math.max(0, frame - item.delay), fps, config: { damping: 14, stiffness: 140 } });
        const y = interpolate(p, [0, 1], [180, 0]);
        return (
          <div
            key={idx}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              transform: `translateY(${y}px)`,
            }}
          >
            {/* Floating Icon Above Pedestal */}
            <div style={{ marginBottom: 24, fontSize: 96, filter: 'drop-shadow(0 16px 28px rgba(0,0,0,0.5))' }}>
              {item.icon === 'hook' ? (
                <svg width="110" height="150" viewBox="0 0 100 140">
                  <path
                    d="M50 10 L50 85 C50 115, 18 115, 18 85 C18 72, 26 65, 32 72"
                    fill="none"
                    stroke="#D91E2A"
                    strokeWidth="14"
                    strokeLinecap="round"
                  />
                  <circle cx="50" cy="14" r="9" fill="none" stroke="#D91E2A" strokeWidth="6" />
                </svg>
              ) : item.icon === 'mic' ? (
                <svg width="100" height="130" viewBox="0 0 100 130">
                  <rect x="30" y="12" width="40" height="65" rx="20" fill="#B8B8C0" stroke="#444" strokeWidth="4" />
                  <rect x="44" y="82" width="12" height="32" fill="#444" />
                  <rect x="25" y="110" width="50" height="10" rx="5" fill="#D91E2A" />
                </svg>
              ) : (
                <svg width="120" height="110" viewBox="0 0 120 110">
                  <rect x="12" y="34" width="96" height="64" rx="8" fill="#1E1E24" stroke="#FFF" strokeWidth="3" />
                  <rect x="12" y="14" width="96" height="22" rx="5" fill="#D91E2A" transform="rotate(-10 12 34)" />
                  <polygon points="52,54 52,80 74,67" fill="#D91E2A" />
                </svg>
              )}
            </div>
            {/* Cylindrical Pedestal */}
            <div
              style={{
                width: 220,
                height: item.height,
                borderTopLeftRadius: 28,
                borderTopRightRadius: 28,
                background:
                  item.color === '#D91E2A'
                    ? 'linear-gradient(90deg, #A1111C, #E82734 45%, #8C0D16)'
                    : 'linear-gradient(90deg, #BDB8AE, #F2EFE9 45%, #9E988E)',
                boxShadow: '0 -10px 40px rgba(0,0,0,0.45)',
              }}
            />
          </div>
        );
      })}
    </div>
  );
};

export const RedHookProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 12, stiffness: 130 } });
  const swing = Math.sin(frame * 0.08) * 3;

  return (
    <div
      style={{
        position: 'absolute',
        top: 480,
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        zIndex: 15,
        transformOrigin: 'top center',
        transform: `rotate(${swing}deg) translateY(${(1 - pop) * -140}px)`,
      }}
    >
      <svg width="360" height="760" viewBox="0 0 240 500" style={{ filter: 'drop-shadow(0 24px 40px rgba(0,0,0,0.22))' }}>
        <defs>
          <linearGradient id="hookGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FF525E" />
            <stop offset="50%" stopColor="#D91E2A" />
            <stop offset="100%" stopColor="#850B14" />
          </linearGradient>
        </defs>
        {/* Hanging Wire */}
        <line x1="145" y1="0" x2="145" y2="165" stroke="#555" strokeWidth="4" />
        {/* Hook */}
        <circle cx="145" cy="180" r="18" fill="none" stroke="url(#hookGrad)" strokeWidth="14" />
        <path
          d="M145 198 L145 360 C145 435, 55 435, 55 355 C55 315, 76 290, 95 315"
          fill="none"
          stroke="url(#hookGrad)"
          strokeWidth="34"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
};

export const ClapperboardProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 160 } });
  const clapAngle = interpolate(pop, [0, 1], [-24, -6]);

  return (
    <div
      style={{
        position: 'absolute',
        top: 720,
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        zIndex: 15,
        transform: `scale(${interpolate(pop, [0, 1], [0.82, 1])})`,
      }}
    >
      <svg width="580" height="460" viewBox="0 0 360 280" style={{ filter: 'drop-shadow(0 30px 60px rgba(0,0,0,0.6))' }}>
        <g transform={`rotate(${clapAngle} 40 78)`}>
          <rect x="40" y="34" width="280" height="38" rx="6" fill="#1C1C22" stroke="#FFF" strokeWidth="3" />
          <polygon points="75,34 105,34 85,72 55,72" fill="#FFF" />
          <polygon points="145,34 175,34 155,72 125,72" fill="#FFF" />
          <polygon points="215,34 245,34 225,72 195,72" fill="#FFF" />
        </g>
        <rect x="40" y="76" width="280" height="175" rx="14" fill="#1A1A20" stroke="#555" strokeWidth="3" />
        <rect x="200" y="135" width="90" height="60" rx="12" fill="#D91E2A" />
        <polygon points="236,152 236,178 260,165" fill="#FFFFFF" />
      </svg>
    </div>
  );
};

export const StudioMicWaveProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 150 } });
  const bars = [0.4, 0.75, 0.55, 0.95, 0.65, 0.85, 0.45, 0.9, 0.6, 0.7, 0.35];

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 820,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 15,
      }}
    >
      {/* Animated Audio Waveform Behind Mic */}
      <div
        style={{
          position: 'absolute',
          display: 'flex',
          alignItems: 'center',
          gap: 18,
          opacity: 0.45,
        }}
      >
        {bars.map((base, i) => {
          const h = 110 + Math.abs(Math.sin(frame * 0.24 + i * 0.8)) * 280 * base;
          return (
            <div
              key={i}
              style={{
                width: 18,
                height: h,
                borderRadius: 99,
                backgroundColor: '#FFFFFF',
              }}
            />
          );
        })}
      </div>

      {/* 3D Studio Microphone */}
      <svg
        width="340"
        height="620"
        viewBox="0 0 220 400"
        style={{
          zIndex: 18,
          transform: `translateY(${(1 - pop) * 90}px)`,
          filter: 'drop-shadow(0 28px 50px rgba(0,0,0,0.45))',
        }}
      >
        <rect x="60" y="30" width="100" height="175" rx="50" fill="#E6E6EA" stroke="#333" strokeWidth="6" />
        <rect x="60" y="130" width="100" height="75" rx="14" fill="#1C1C20" />
        <circle cx="110" cy="166" r="10" fill="#D91E2A" />
        <path d="M40 140 C40 235, 180 235, 180 140" fill="none" stroke="#888" strokeWidth="10" />
        <rect x="102" y="230" width="16" height="170" fill="#222" />
      </svg>
    </div>
  );
};

export const GlossyHeartProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 12, stiffness: 140 } });
  const beat = 1 + Math.sin(frame * 0.18) * 0.035;

  return (
    <div
      style={{
        position: 'absolute',
        top: 670,
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        zIndex: 15,
        transform: `scale(${interpolate(pop, [0, 1], [0.7, 1]) * beat})`,
      }}
    >
      <svg width="560" height="520" viewBox="0 0 320 300" style={{ filter: 'drop-shadow(0 36px 65px rgba(217,30,42,0.38))' }}>
        <defs>
          <radialGradient id="heartGrad" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FF6B75" />
            <stop offset="45%" stopColor="#D91E2A" />
            <stop offset="100%" stopColor="#7E0710" />
          </radialGradient>
        </defs>
        <path
          d="M160 272 C160 272, 28 190, 28 100 C28 54, 65 24, 106 24 C132 24, 150 38, 160 56 C170 38, 188 24, 214 24 C255 24, 292 54, 292 100 C292 190, 160 272, 160 272 Z"
          fill="url(#heartGrad)"
        />
        <ellipse cx="98" cy="82" rx="28" ry="14" transform="rotate(-35 98 82)" fill="rgba(255,255,255,0.45)" />
      </svg>
    </div>
  );
};
