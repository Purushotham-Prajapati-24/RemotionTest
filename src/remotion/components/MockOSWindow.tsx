import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {easings, tokens} from '../lib/motion';

type MockOSWindowProps = {
  children: React.ReactNode;
  frame: number;
  platform: 'mac' | 'windows';
};

type CursorState = {
  x: number;
  y: number;
  click: number;
};

const easingOpts = {easing: easings.inOutCubic, extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};

function macCursorAt(frame: number): CursorState {
  if (frame < 45) return {x: 900, y: 700, click: 0};
  if (frame < 65) {
    return {
      x: interpolate(frame, [45, 65], [900, 220], easingOpts),
      y: interpolate(frame, [45, 65], [700, 250], easingOpts),
      click: 0
    };
  }
  if (frame < 75) {
    return {x: 220, y: 250, click: 1};
  }
  if (frame < 95) {
    return {
      x: interpolate(frame, [75, 95], [220, 420], easingOpts),
      y: interpolate(frame, [75, 95], [250, 480], easingOpts),
      click: 0
    };
  }
  if (frame < 140) {
    return {
      x: interpolate(frame, [95, 140], [420, 780], easingOpts),
      y: interpolate(frame, [95, 140], [480, 480], easingOpts),
      click: 0
    };
  }
  if (frame < 155) return {x: 780, y: 480, click: 0};
  if (frame < 200) {
    return {
      x: interpolate(frame, [155, 200], [780, 312], easingOpts),
      y: interpolate(frame, [155, 200], [480, 232], easingOpts),
      click: 0
    };
  }
  if (frame < 203) {
    return {x: 312, y: 232, click: 2};
  }
  return {
    x: interpolate(frame, [203, 245], [312, 1100], easingOpts),
    y: interpolate(frame, [203, 245], [232, 720], easingOpts),
    click: 0
  };
}

function windowsCursorAt(frame: number): CursorState {
  if (frame < 45) return {x: 950, y: 700, click: 0};
  if (frame < 65) {
    return {
      x: interpolate(frame, [45, 65], [950, 220], easingOpts),
      y: interpolate(frame, [45, 65], [700, 250], easingOpts),
      click: 0
    };
  }
  if (frame < 75) {
    return {x: 220, y: 250, click: 1};
  }
  if (frame < 105) {
    return {
      x: interpolate(frame, [75, 105], [220, 680], easingOpts),
      y: interpolate(frame, [75, 105], [250, 560], easingOpts),
      click: 0
    };
  }
  if (frame < 108) {
    return {x: 680, y: 560, click: 2};
  }
  return {
    x: interpolate(frame, [108, 145], [680, 1100], easingOpts),
    y: interpolate(frame, [108, 145], [560, 720], easingOpts),
    click: 0
  };
}

export function MockOSWindow({children, frame, platform}: MockOSWindowProps) {
  const {fps} = useVideoConfig();
  const cursor = platform === 'mac' ? macCursorAt(frame) : windowsCursorAt(frame);

  const fileIconHiddenAt = platform === 'mac' ? 200 : 115;
  const isFileIconVisible = frame >= 40 && frame < fileIconHiddenAt;

  const fileIconEntrance = spring({
    frame: Math.max(0, frame - 40),
    fps,
    config: {damping: 12, stiffness: 140}
  });
  const fileIconOpacity = interpolate(fileIconEntrance, [0, 1], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp'
  });
  const fileIconScale = interpolate(fileIconEntrance, [0, 1], [0.6, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easings.outCubic
  });

  const isDragging = platform === 'mac' && frame >= 95 && frame < 140;
  const isClicking = cursor.click > 0;

  const primaryRippleScale = spring({
    frame: isClicking ? Math.max(0, frame - 65) : 0,
    fps,
    config: {damping: 12, stiffness: 100}
  });
  const secondaryRippleScale = spring({
    frame: cursor.click > 0 ? Math.max(0, frame - 70) : 0,
    fps,
    config: {damping: 12, stiffness: 100}
  });

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: tokens.colors.bg,
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column'
      }}
    >
      {platform === 'mac' ? <MacMenuBar /> : <WindowsMenuBar />}

      <div style={{flex: 1, position: 'relative', background: tokens.colors.surface}}>
        <FloatingOrb
          size={620}
          color="rgba(95, 200, 184, 0.08)"
          x="-10%"
          y="-15%"
          driftX={26}
          driftY={18}
          period={8}
          phase={0}
        />
        <FloatingOrb
          size={520}
          color="rgba(3, 79, 70, 0.12)"
          x="-12%"
          y="60%"
          driftX={-22}
          driftY={-16}
          period={11}
          phase={Math.PI}
        />
        <FloatingOrb
          size={380}
          color="rgba(95, 200, 184, 0.05)"
          x="80%"
          y="35%"
          driftX={-18}
          driftY={20}
          period={13}
          phase={Math.PI / 2}
        />

        {children}

        {isFileIconVisible && (
          <div
            style={{
              position: 'absolute',
              left: '180px',
              top: '180px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              width: '80px',
              textAlign: 'center',
              gap: '8px',
              opacity: fileIconOpacity,
              transform: `scale(${fileIconScale})`
            }}
          >
            <div
              style={{
                width: '60px',
                height: '68px',
                background: '#2d3134',
                border: '1px solid rgba(244, 240, 232, 0.15)',
                borderRadius: '6px',
                position: 'relative',
                boxShadow: '0 8px 16px rgba(0,0,0,0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  right: 0,
                  width: '14px',
                  height: '14px',
                  background: tokens.colors.surface,
                  borderBottomLeftRadius: '4px',
                  borderLeft: '1px solid rgba(244, 240, 232, 0.15)',
                  borderBottom: '1px solid rgba(244, 240, 232, 0.15)'
                }}
              />
              <div
                style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '6px',
                  background: `linear-gradient(135deg, ${tokens.colors.accent} 0%, ${tokens.colors.accentDeep} 100%)`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '10px',
                  color: tokens.colors.textStrong,
                  fontWeight: 700
                }}
              >
                F
              </div>
            </div>
            <span
              style={{
                fontSize: '11px',
                color: tokens.colors.text,
                fontWeight: 600,
                textShadow: '0 2px 4px rgba(0,0,0,0.8)',
                background: 'rgba(0,0,0,0.4)',
                padding: '2px 6px',
                borderRadius: '4px'
              }}
            >
              {platform === 'mac' ? 'Flow.dmg' : 'FlowSetup.exe'}
            </span>
          </div>
        )}

        {isClicking && (
          <>
            <Ripple
              x={cursor.x}
              y={cursor.y}
              scale={primaryRippleScale}
              delay={0}
            />
            {cursor.click >= 2 && (
              <Ripple
                x={cursor.x}
                y={cursor.y}
                scale={secondaryRippleScale}
                delay={5}
              />
            )}
          </>
        )}

        <CursorArrow x={cursor.x} y={cursor.y} dragging={isDragging} />
      </div>

      {platform === 'windows' && <WindowsTaskbar />}
    </div>
  );
}

function Ripple({x, y, scale, delay}: {x: number; y: number; scale: number; delay: number}) {
  const opacity = interpolate(scale, [0, 1], [0.9, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp'
  });
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: '44px',
        height: '44px',
        borderRadius: '50%',
        border: '2px solid rgba(95, 200, 184, 0.8)',
        background: 'rgba(95, 200, 184, 0.18)',
        transform: `translate(-50%, -50%) scale(${0.4 + scale * 0.8})`,
        opacity: opacity * (delay === 0 ? 1 : 0.7),
        pointerEvents: 'none',
        zIndex: 9998
      }}
    />
  );
}

function CursorArrow({x, y, dragging}: {x: number; y: number; dragging: boolean}) {
  const scale = dragging ? 0.92 : 1;
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: '22px',
        height: '22px',
        transform: `translate(-2px, -2px) scale(${scale})`,
        zIndex: 9999,
        pointerEvents: 'none',
        filter: dragging
          ? 'drop-shadow(0 0 8px rgba(95, 200, 184, 0.8)) drop-shadow(0px 2px 4px rgba(0,0,0,0.4))'
          : 'drop-shadow(0px 2px 4px rgba(0,0,0,0.4))'
      }}
    >
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{width: '100%', height: '100%'}}>
        <path
          d="M4 3L4 20.3L9.1 15.2H17.8L4 3Z"
          fill={dragging ? tokens.colors.accent : tokens.colors.textStrong}
          stroke="#000000"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

function FloatingOrb({
  size,
  color,
  x,
  y,
  driftX,
  driftY,
  period,
  phase
}: {
  size: number;
  color: string;
  x: string;
  y: string;
  driftX: number;
  driftY: number;
  period: number;
  phase: number;
}) {
  const frame = useCurrentFrame();
  const t = (frame / 30) * (Math.PI * 2) / period + phase;
  const dx = Math.sin(t) * driftX;
  const dy = Math.cos(t * 0.7) * driftY;
  return (
    <div
      style={{
        position: 'absolute',
        width: size,
        height: size,
        borderRadius: '50%',
        background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
        top: y,
        left: x,
        transform: `translate(${dx}px, ${dy}px)`,
        pointerEvents: 'none'
      }}
    />
  );
}

function MacMenuBar() {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        height: '28px',
        background: 'rgba(18, 20, 21, 0.95)',
        borderBottom: '1px solid rgba(244, 240, 232, 0.06)',
        display: 'flex',
        alignItems: 'center',
        padding: '0 18px',
        fontSize: '12px',
        fontWeight: 500,
        color: 'rgba(244, 240, 232, 0.7)',
        gap: '18px',
        zIndex: 10
      }}
    >
      <svg viewBox="0 0 24 24" style={{width: '14px', height: '14px'}}>
        <path
          fill={tokens.colors.textStrong}
          d="M17.05 12.04c-.03-2.93 2.39-4.34 2.5-4.41-1.36-1.99-3.49-2.26-4.24-2.29-1.81-.18-3.53 1.06-4.45 1.06-.92 0-2.34-1.03-3.84-1-1.98.03-3.8 1.15-4.82 2.92-2.05 3.55-.52 8.81 1.48 11.69.98 1.42 2.14 3.01 3.67 2.95 1.48-.06 2.04-.95 3.83-.95 1.79 0 2.29.95 3.85.92 1.59-.03 2.6-1.44 3.57-2.86 1.13-1.64 1.59-3.23 1.62-3.31-.04-.02-3.11-1.19-3.14-4.72zM14.31 3.86c.82-1 1.37-2.38 1.22-3.76-1.18.05-2.61.79-3.46 1.78-.76.88-1.42 2.29-1.24 3.65 1.32.1 2.66-.67 3.48-1.67z"
        />
      </svg>
      <span style={{fontWeight: 700, color: tokens.colors.textStrong}}>Finder</span>
      <span>File</span>
      <span>Edit</span>
      <span>View</span>
      <span>Go</span>
      <span>Window</span>
      <span>Help</span>
      <div style={{marginLeft: 'auto', display: 'flex', gap: '14px'}}>
        <span>{`9:41 AM`}</span>
      </div>
    </div>
  );
}

function WindowsMenuBar() {
  return (
    <div
      style={{
        height: '32px',
        background: 'rgba(20, 20, 20, 0.95)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
        display: 'flex',
        alignItems: 'center',
        padding: '0 16px',
        fontSize: '12px',
        color: '#a0a0a0',
        gap: '16px',
        zIndex: 10
      }}
    >
      <span style={{color: tokens.colors.textStrong, fontWeight: 600}}>File Explorer</span>
      <span>Home</span>
      <span>Share</span>
      <span>View</span>
    </div>
  );
}

function WindowsTaskbar() {
  return (
    <div
      style={{
        height: '40px',
        background: 'rgba(16, 16, 16, 0.98)',
        borderTop: '1px solid rgba(255, 255, 255, 0.04)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        zIndex: 10
      }}
    >
      <div style={{display: 'flex', gap: '20px', alignItems: 'center'}}>
        <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2px', width: '14px', height: '14px'}}>
          <div style={{background: tokens.colors.accent}} />
          <div style={{background: tokens.colors.accent}} />
          <div style={{background: tokens.colors.accent}} />
          <div style={{background: tokens.colors.accent}} />
        </div>
        <div style={{width: '16px', height: '14px', background: tokens.colors.warn, borderRadius: '2px'}} />
        <div style={{width: '14px', height: '14px', borderRadius: '50%', border: '2.5px solid #2880b0'}} />
      </div>
      <div style={{position: 'absolute', right: '16px', color: '#a0a0a0', fontSize: '11px'}}>
        9:41 AM <br /> 6/14/2026
      </div>
    </div>
  );
}
