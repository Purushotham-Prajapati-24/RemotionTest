import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {easings, tokens} from '../lib/motion';

type DmgInstallerProps = {
  frame: number;
};

const FINAL_DROP = {x: 480, y: 160};

export function DmgInstaller({frame}: DmgInstallerProps) {
  const {fps} = useVideoConfig();

  const windowOpenScale = spring({
    frame: Math.max(0, frame - 75),
    fps,
    config: {damping: 15, stiffness: 120}
  });

  const windowOpenAt = 75;
  const windowCloseAt = 200;
  const isWindowOpen = frame >= windowOpenAt && frame < windowCloseAt + 5;

  if (!isWindowOpen) {
    return null;
  }

  const isGrabbing = frame >= 95 && frame < 100;
  const isDragging = frame >= 100 && frame < 140;
  const isDropping = frame >= 140 && frame < 155;
  const isLanded = frame >= 155;

  let appIconX = 120;
  let appIconY = 160;
  let iconRotation = 0;
  let iconScale = 1;
  let iconShadow = '0 4px 12px rgba(0,0,0,0.3)';

  if (isGrabbing) {
    const grab = spring({
      frame: frame - 95,
      fps,
      config: {damping: 12, stiffness: 200}
    });
    iconScale = interpolate(grab, [0, 1], [1, 1.08]);
    iconRotation = -3;
  } else if (isDragging) {
    const globalCursorX = interpolate(frame, [100, 140], [420, 780], {
      easing: easings.inOutCubic,
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp'
    });
    appIconX = globalCursorX - 300 - 40;
    appIconY = 160 - 8;
    iconRotation = interpolate(frame, [100, 140], [0, 6], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp'
    });
    iconScale = 1.08;
    iconShadow = '0 16px 36px rgba(0,0,0,0.55)';
  } else if (isDropping) {
    const dropProgress = spring({
      frame: frame - 140,
      fps,
      config: {damping: 10, stiffness: 180}
    });
    appIconX = interpolate(dropProgress, [0, 1], [appIconX, FINAL_DROP.x]);
    appIconY = interpolate(dropProgress, [0, 1], [appIconY, FINAL_DROP.y]);
    iconScale = interpolate(dropProgress, [0, 0.6, 1], [1.08, 0.92, 1]);
    iconRotation = interpolate(dropProgress, [0, 1], [6, 0]);
  } else if (isLanded) {
    appIconX = FINAL_DROP.x;
    appIconY = FINAL_DROP.y;
    const settle = spring({
      frame: Math.max(0, frame - 155),
      fps,
      config: {damping: 14, stiffness: 100}
    });
    iconScale = interpolate(settle, [0, 1], [0.96, 1]);
  }

  const showProgress = frame >= 140 && frame < 185;
  const progressPercent = interpolate(frame, [140, 175], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp'
  });

  const curveFlow = isDragging ? frame % 16 : 0;
  const curveOpacity = isDragging || isDropping ? 0.5 : 0.25;
  const closeHoverProgress = spring({
    frame: Math.max(0, frame - 180),
    fps,
    config: {damping: 14, stiffness: 120}
  });
  const isCloseButtonActive = frame >= 180;
  const closeGlow = isCloseButtonActive
    ? interpolate(closeHoverProgress, [0, 1], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp'
      })
    : 0;

  const appsGlow = isLanded && frame < 200
    ? interpolate(frame, [155, 165, 200], [0, 1, 0.6], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp'
      })
    : 0;

  return (
    <div
      style={{
        position: 'absolute',
        left: '300px',
        top: '180px',
        width: '600px',
        height: '380px',
        background: tokens.colors.surfaceAlt,
        borderRadius: '12px',
        border: '1px solid rgba(244, 240, 232, 0.12)',
        boxShadow: '0 24px 64px rgba(0,0,0,0.6)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        transform: `scale(${windowOpenScale})`,
        opacity: frame >= 200 ? interpolate(frame, [200, 203], [1, 0]) : 1,
        fontFamily: 'system-ui, -apple-system, sans-serif'
      }}
    >
      <div
        style={{
          height: '44px',
          background: tokens.colors.surface,
          borderBottom: `1px solid ${tokens.colors.border}`,
          display: 'flex',
          alignItems: 'center',
          padding: '0 16px',
          position: 'relative'
        }}
      >
        <div style={{display: 'flex', gap: '8px'}}>
          <div
            style={{
              width: '12px',
              height: '12px',
              borderRadius: '50%',
              background: isCloseButtonActive ? '#ff5f56' : '#4f545c',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transform: `scale(${1 + closeGlow * 0.15})`,
              boxShadow: isCloseButtonActive
                ? `0 0 ${8 + closeGlow * 12}px rgba(255, 95, 86, ${0.4 + closeGlow * 0.4})`
                : 'none',
              transition: 'background 0.2s ease'
            }}
          >
            {isCloseButtonActive && (
              <span
                style={{
                  fontSize: '9px',
                  color: '#4c0002',
                  fontWeight: 900,
                  transform: 'translateY(-1px)'
                }}
              >
                ×
              </span>
            )}
          </div>
          <div style={{width: '12px', height: '12px', borderRadius: '50%', background: '#4f545c'}} />
          <div style={{width: '12px', height: '12px', borderRadius: '50%', background: '#4f545c'}} />
        </div>
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            textAlign: 'center',
            fontSize: '14px',
            fontWeight: 600,
            color: tokens.colors.text,
            pointerEvents: 'none'
          }}
        >
          Wispr Flow
        </div>
      </div>

      <div style={{flex: 1, position: 'relative', background: tokens.colors.surfaceAlt}}>
        <svg
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            pointerEvents: 'none'
          }}
        >
          <path
            d="M 170 190 Q 300 150 490 190"
            fill="none"
            stroke="rgba(95, 200, 184, 0.45)"
            strokeWidth="3"
            strokeDasharray="8,8"
            strokeDashoffset={-curveFlow}
            opacity={curveOpacity}
          />
          <path
            d="M 480 180 L 495 190 L 480 200 Z"
            fill={`rgba(95, 200, 184, ${curveOpacity * 0.6 + 0.2})`}
          />
        </svg>

        <div
          style={{
            position: 'absolute',
            top: '70px',
            left: 0,
            right: 0,
            textAlign: 'center',
            fontSize: '18px',
            fontWeight: 600,
            color: tokens.colors.muted
          }}
        >
          Drag Flow to Applications to install
        </div>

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
            zIndex: isDragging || isDropping ? 100 : 2,
            transform: `rotate(${iconRotation}deg) scale(${iconScale})`,
            transformOrigin: 'center'
          }}
        >
          <div
            style={{
              width: '80px',
              height: '80px',
              borderRadius: '18px',
              background: `linear-gradient(135deg, ${tokens.colors.accent} 0%, ${tokens.colors.accentDeep} 100%)`,
              boxShadow: iconShadow,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '1px solid rgba(255,255,255,0.1)'
            }}
          >
            <div style={{display: 'flex', gap: '3px', alignItems: 'center'}}>
              <div style={{width: '4px', height: '18px', background: tokens.colors.textStrong, borderRadius: '2px'}} />
              <div style={{width: '4px', height: '32px', background: tokens.colors.textStrong, borderRadius: '2px'}} />
              <div style={{width: '4px', height: '24px', background: tokens.colors.textStrong, borderRadius: '2px'}} />
              <div style={{width: '4px', height: '14px', background: tokens.colors.textStrong, borderRadius: '2px'}} />
            </div>
          </div>
          <span style={{fontSize: '13px', color: tokens.colors.text, fontWeight: 600}}>
            Wispr Flow.app
          </span>
        </div>

        <div
          style={{
            position: 'absolute',
            left: '440px',
            top: '160px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            width: '100px',
            gap: '12px'
          }}
        >
          {appsGlow > 0 && (
            <div
              style={{
                position: 'absolute',
                top: '-12px',
                left: '-12px',
                right: '-12px',
                bottom: '-12px',
                borderRadius: '24px',
                background: `radial-gradient(circle, rgba(95, 200, 184, ${appsGlow * 0.35}) 0%, transparent 70%)`,
                pointerEvents: 'none'
              }}
            />
          )}
          <div
            style={{
              width: '80px',
              height: '80px',
              borderRadius: '18px',
              background: '#2d3134',
              border: `2px dashed ${isLanded ? `rgba(95, 200, 184, ${0.4 + appsGlow * 0.4})` : 'rgba(244, 240, 232, 0.25)'}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxSizing: 'border-box',
              position: 'relative'
            }}
          >
            <span style={{fontSize: '36px'}}>📁</span>
          </div>
          <span style={{fontSize: '13px', color: tokens.colors.muted, fontWeight: 600}}>
            Applications
          </span>
        </div>
      </div>

      {showProgress && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(18, 20, 21, 0.75)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000
          }}
        >
          <div
            style={{
              width: '380px',
              background: tokens.colors.surfaceAlt,
              borderRadius: '8px',
              border: `1px solid ${tokens.colors.borderStrong}`,
              padding: '24px',
              boxShadow: '0 12px 32px rgba(0,0,0,0.5)'
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '13px',
                color: tokens.colors.text,
                marginBottom: '12px'
              }}
            >
              <span>Copying "Wispr Flow" to "Applications"</span>
              <span style={{color: tokens.colors.muted}}>{Math.round(progressPercent)}%</span>
            </div>
            <div
              style={{
                height: '6px',
                background: tokens.colors.surface,
                borderRadius: '3px',
                overflow: 'hidden',
                position: 'relative'
              }}
            >
              <div
                style={{
                  width: `${progressPercent}%`,
                  height: '100%',
                  background: `linear-gradient(90deg, ${tokens.colors.accent} 0%, ${tokens.colors.accentDeep} 100%)`,
                  boxShadow: '0 0 12px rgba(95, 200, 184, 0.5)'
                }}
              />
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'flex-end',
                marginTop: '16px',
                fontSize: '11px',
                color: '#888'
              }}
            >
              <span>About {Math.max(0, Math.ceil((175 - frame) / 10))} seconds remaining</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
