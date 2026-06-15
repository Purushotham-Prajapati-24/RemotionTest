import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig
} from 'remotion';
import {easings, tokens} from './lib/motion';

export type SampleVideoProps = {
  title: string;
  subtitle: string;
  accentColor: string;
};

export function SampleVideo({title, subtitle, accentColor}: SampleVideoProps) {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const entrance = spring({
    frame,
    fps,
    config: {damping: 18, stiffness: 90}
  });
  const progress = interpolate(frame, [0, durationInFrames - 1], [0, 1], {
    easing: easings.inOutCubic
  });
  const sweepProgress = interpolate(frame, [0, durationInFrames - 1], [0, 1], {
    easing: easings.inOutCubic
  });
  const sweep = interpolate(sweepProgress, [0, 1], [-35, 35]);
  const subtitleOpacity = interpolate(frame, [24, 42], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easings.outCubic
  });

  return (
    <AbsoluteFill
      style={{
        background: tokens.colors.bg,
        color: tokens.colors.text,
        fontFamily: 'Arial, Helvetica, sans-serif',
        overflow: 'hidden'
      }}
    >
      <AbsoluteFill
        style={{
          background:
            `radial-gradient(circle at 18% 18%, rgba(95, 200, 184, 0.22), transparent 24%), linear-gradient(135deg, ${tokens.colors.bg} 0%, #1f2427 55%, #27251e 100%)`
        }}
      />
      <DotGrid />
      <div
        style={{
          position: 'absolute',
          inset: 80,
          border: `2px solid ${tokens.colors.borderStrong}`,
          opacity: interpolate(entrance, [0, 1], [0, 1])
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: 120,
          right: 120,
          top: 196,
          transform: `translateY(${interpolate(entrance, [0, 1], [70, 0])}px)`,
          opacity: entrance
        }}
      >
        <div
          style={{
            width: 118,
            height: 12,
            marginBottom: 56,
            background: accentColor,
            transformOrigin: 'left',
            transform: `scaleX(${interpolate(entrance, [0, 1], [0, 1], {easing: easings.outCubic})})`
          }}
        />
        <h1
          style={{
            margin: 0,
            maxWidth: 1220,
            fontSize: 140,
            lineHeight: 0.92,
            letterSpacing: 0,
            fontWeight: 800
          }}
        >
          {title}
        </h1>
        <p
          style={{
            margin: '44px 0 0',
            maxWidth: 900,
            color: tokens.colors.muted,
            fontSize: 48,
            lineHeight: 1.15,
            opacity: subtitleOpacity,
            transform: `translateY(${interpolate(subtitleOpacity, [0, 1], [16, 0])}px)`
          }}
        >
          {subtitle}
        </p>
      </div>
      <div
        style={{
          position: 'absolute',
          left: 120,
          right: 120,
          bottom: 110,
          height: 8,
          background: 'rgba(244, 240, 232, 0.14)',
          borderRadius: 4,
          overflow: 'hidden'
        }}
      >
        <div
          style={{
            width: `${progress * 100}%`,
            height: '100%',
            background: accentColor,
            boxShadow: '0 0 12px rgba(230, 180, 80, 0.5)'
          }}
        />
      </div>
      <div
        style={{
          position: 'absolute',
          right: 155,
          top: 130,
          width: 220,
          height: 220,
          border: `18px solid ${accentColor}`,
          opacity: 0.85,
          transform: `rotate(${sweep}deg) scale(${interpolate(entrance, [0, 1], [0.75, 1])})`,
          borderRadius: 8
        }}
      />
    </AbsoluteFill>
  );
}

function DotGrid() {
  const frame = useCurrentFrame();
  const dots = [];
  const spacing = 80;
  const cols = Math.ceil(1920 / spacing) + 2;
  const rows = Math.ceil(1080 / spacing) + 2;
  for (let i = 0; i < cols; i++) {
    for (let j = 0; j < rows; j++) {
      const phase = (i * 0.3 + j * 0.4 + frame * 0.015) % (Math.PI * 2);
      const alpha = 0.04 + 0.06 * Math.abs(Math.sin(phase));
      dots.push(
        <div
          key={`${i}-${j}`}
          style={{
            position: 'absolute',
            left: i * spacing,
            top: j * spacing,
            width: 3,
            height: 3,
            borderRadius: '50%',
            background: tokens.colors.text,
            opacity: alpha
          }}
        />
      );
    }
  }
  return <div style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>{dots}</div>;
}
