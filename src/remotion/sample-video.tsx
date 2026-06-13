import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig
} from 'remotion';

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
    config: {
      damping: 18,
      stiffness: 90
    }
  });
  const progress = interpolate(frame, [0, durationInFrames - 1], [0, 1]);
  const sweep = interpolate(frame, [0, durationInFrames - 1], [-35, 35]);
  const subtitleOpacity = interpolate(frame, [24, 42], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp'
  });

  return (
    <AbsoluteFill
      style={{
        background: '#121415',
        color: '#f4f0e8',
        fontFamily: 'Arial, Helvetica, sans-serif',
        overflow: 'hidden'
      }}
    >
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(circle at 18% 18%, rgba(95, 200, 184, 0.22), transparent 24%), linear-gradient(135deg, #121415 0%, #1f2427 55%, #27251e 100%)'
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 80,
          border: '2px solid rgba(244, 240, 232, 0.16)'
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
            background: accentColor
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
            color: '#aab2b7',
            fontSize: 48,
            lineHeight: 1.15,
            opacity: subtitleOpacity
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
          background: 'rgba(244, 240, 232, 0.14)'
        }}
      >
        <div
          style={{
            width: `${progress * 100}%`,
            height: '100%',
            background: accentColor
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
          transform: `rotate(${sweep}deg) scale(${interpolate(entrance, [0, 1], [0.75, 1])})`
        }}
      />
    </AbsoluteFill>
  );
}
