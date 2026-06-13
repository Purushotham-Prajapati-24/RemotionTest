import React from 'react';
import {interpolate, spring, useVideoConfig} from 'remotion';

type DmgInstallerProps = {
  frame: number;
};

export function DmgInstaller({frame}: DmgInstallerProps) {
  const {fps} = useVideoConfig();

  // Window opening animation (frame 75 to 90)
  const windowOpenScale = spring({
    frame: frame - 75,
    fps,
    config: { damping: 15, stiffness: 120 }
  });

  const isWindowOpen = frame >= 75 && frame < 203;

  if (!isWindowOpen) {
    return null;
  }

  // App icon position
  let appIconX = 120; // local x
  let appIconY = 160; // local y
  let isDragged = false;

  if (frame >= 95 && frame < 140) {
    // App icon drags with cursor
    // Global cursor X goes from 420 to 780. DMG window left is 300.
    // So local cursor X is cursorX - 300.
    const globalCursorX = interpolate(frame, [100, 140], [420, 780]);
    appIconX = globalCursorX - 300 - 40; // centered offset
    isDragged = true;
  } else if (frame >= 140) {
    appIconX = 480; // inside applications folder local coordinates
    appIconY = 160;
  }

  // Copy Progress Dialog (shows from frame 140 to 185)
  const showProgress = frame >= 140 && frame < 185;
  const progressPercent = interpolate(frame, [140, 175], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp'
  });

  return (
    <div
      style={{
        position: 'absolute',
        left: '300px',
        top: '180px',
        width: '600px',
        height: '380px',
        background: '#23272a',
        borderRadius: '12px',
        border: '1px solid rgba(244, 240, 232, 0.12)',
        boxShadow: '0 24px 64px rgba(0,0,0,0.6)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        transform: `scale(${windowOpenScale})`,
        opacity: frame >= 200 ? interpolate(frame, [200, 203], [1, 0]) : 1,
        fontFamily: 'system-ui, -apple-system, sans-serif',
      }}
    >
      {/* Title bar */}
      <div
        style={{
          height: '44px',
          background: '#1c1e20',
          borderBottom: '1px solid rgba(244, 240, 232, 0.08)',
          display: 'flex',
          alignItems: 'center',
          padding: '0 16px',
          position: 'relative',
        }}
      >
        {/* Apple window dots */}
        <div style={{ display: 'flex', gap: '8px' }}>
          <div
            style={{
              width: '12px',
              height: '12px',
              borderRadius: '50%',
              background: frame >= 195 ? '#ff5f56' : '#4f545c',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            {frame >= 195 && (
              <span style={{ fontSize: '9px', color: '#4c0002', fontWeight: 900, transform: 'translateY(-1px)' }}>×</span>
            )}
          </div>
          <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#4f545c' }} />
          <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#4f545c' }} />
        </div>
        {/* Title */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            textAlign: 'center',
            fontSize: '14px',
            fontWeight: 600,
            color: '#f4f0e8',
            pointerEvents: 'none',
          }}
        >
          Wispr Flow
        </div>
      </div>

      {/* Installer Panel content */}
      <div style={{ flex: 1, position: 'relative', background: '#23272a' }}>
        {/* Custom background illustration (connecting curve) */}
        <svg
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            pointerEvents: 'none',
          }}
        >
          <path
            d="M 170 190 Q 300 150 490 190"
            fill="none"
            stroke="rgba(95, 200, 184, 0.25)"
            strokeWidth="3"
            strokeDasharray="8,8"
          />
          {/* Arrow head */}
          <path d="M 480 180 L 495 190 L 480 200 Z" fill="rgba(95, 200, 184, 0.5)" />
        </svg>

        {/* Drag label */}
        <div
          style={{
            position: 'absolute',
            top: '70px',
            left: 0,
            right: 0,
            textAlign: 'center',
            fontSize: '18px',
            fontWeight: 600,
            color: '#aab2b7',
          }}
        >
          Drag Flow to Applications to install
        </div>

        {/* Left Side: Flow app icon */}
        <div
          style={{
            position: 'absolute',
            left: `${appIconX}px`,
            top: `${appIconY}px`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            width: '100px',
            gap: '12px',
            zIndex: isDragged ? 100 : 2,
            transition: isDragged ? 'none' : 'all 0.1s ease',
          }}
        >
          <div
            style={{
              width: '80px',
              height: '80px',
              borderRadius: '18px',
              background: 'linear-gradient(135deg, #5fc8b8 0%, #034f46 100%)',
              boxShadow: isDragged ? '0 12px 32px rgba(0,0,0,0.5)' : '0 4px 12px rgba(0,0,0,0.3)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '1px solid rgba(255,255,255,0.1)',
            }}
          >
            {/* Visual logo mark */}
            <div style={{ display: 'flex', gap: '3px', alignItems: 'center' }}>
              <div style={{ width: '4px', height: '18px', background: '#fff', borderRadius: '2px' }} />
              <div style={{ width: '4px', height: '32px', background: '#fff', borderRadius: '2px' }} />
              <div style={{ width: '4px', height: '24px', background: '#fff', borderRadius: '2px' }} />
              <div style={{ width: '4px', height: '14px', background: '#fff', borderRadius: '2px' }} />
            </div>
          </div>
          <span style={{ fontSize: '13px', color: '#f4f0e8', fontWeight: 600 }}>Wispr Flow.app</span>
        </div>

        {/* Right Side: Applications folder */}
        <div
          style={{
            position: 'absolute',
            left: '440px',
            top: '160px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            width: '100px',
            gap: '12px',
          }}
        >
          <div
            style={{
              width: '80px',
              height: '80px',
              borderRadius: '18px',
              background: '#2d3134',
              border: '2px dashed rgba(244, 240, 232, 0.25)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxSizing: 'border-box',
            }}
          >
            {/* Folder emoji/icon */}
            <span style={{ fontSize: '36px' }}>📁</span>
          </div>
          <span style={{ fontSize: '13px', color: '#aab2b7', fontWeight: 600 }}>Applications</span>
        </div>
      </div>

      {/* Copy Progress Overlay */}
      {showProgress && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(18, 20, 21, 0.75)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
          }}
        >
          <div
            style={{
              width: '380px',
              background: '#23272a',
              borderRadius: '8px',
              border: '1px solid rgba(244, 240, 232, 0.1)',
              padding: '24px',
              boxShadow: '0 12px 32px rgba(0,0,0,0.5)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: '#f4f0e8', marginBottom: '12px' }}>
              <span>Copying "Wispr Flow" to "Applications"</span>
              <span style={{ color: '#aab2b7' }}>{Math.round(progressPercent)}%</span>
            </div>
            {/* Progress Bar Container */}
            <div style={{ height: '6px', background: '#1c1e20', borderRadius: '3px', overflow: 'hidden' }}>
              <div
                style={{
                  width: `${progressPercent}%`,
                  height: '100%',
                  background: 'linear-gradient(90deg, #5fc8b8 0%, #034f46 100%)',
                }}
              />
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '16px', fontSize: '11px', color: '#888' }}>
              <span>About {Math.max(0, Math.ceil((175 - frame) / 10))} seconds remaining</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
