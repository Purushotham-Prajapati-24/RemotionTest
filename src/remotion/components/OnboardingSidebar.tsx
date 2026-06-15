import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {easings, tokens} from '../lib/motion';

type OnboardingSidebarProps = {
  activeStep: 1 | 2 | 3;
  platform: 'mac' | 'windows';
  version: string;
};

const STEP_ENTRANCE = [10, 30, 50];
const STEP_COMPLETE = [45, 215, 360];

export function OnboardingSidebar({activeStep, platform, version}: OnboardingSidebarProps) {
  const {fps} = useVideoConfig();
  const frame = useCurrentFrame();
  const filename = platform === 'mac' ? `Flow-${version}.dmg` : `Wispr Flow Setup-${version}.exe`;
  const logoPulse = 1 + 0.025 * Math.sin(frame * 0.06);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        height: '100%',
        padding: '80px 60px',
        color: tokens.colors.text,
        fontFamily: 'system-ui, -apple-system, sans-serif',
        borderRight: `1px solid ${tokens.colors.border}`,
        boxSizing: 'border-box',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: '-180px',
          left: '-160px',
          width: '480px',
          height: '480px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(95, 200, 184, 0.10) 0%, transparent 65%)',
          pointerEvents: 'none'
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '-220px',
          right: '-140px',
          width: '520px',
          height: '520px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(3, 79, 70, 0.18) 0%, transparent 65%)',
          pointerEvents: 'none'
        }}
      />

      <div style={{position: 'relative'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '80px'}}>
          <div
            style={{
              width: '28px',
              height: '28px',
              borderRadius: '6px',
              background: `linear-gradient(135deg, ${tokens.colors.accent} 0%, ${tokens.colors.accentDeep} 100%)`,
              transform: `scale(${logoPulse})`,
              boxShadow: '0 0 24px rgba(95, 200, 184, 0.25)'
            }}
          />
          <span style={{fontSize: '32px', fontWeight: 700, letterSpacing: '-0.5px'}}>Flow</span>
        </div>

        <h1
          style={{
            fontSize: '54px',
            lineHeight: 1.1,
            fontWeight: 800,
            marginBottom: '60px',
            letterSpacing: '-1.5px',
            color: tokens.colors.textStrong
          }}
        >
          Open Wispr Flow in 3 steps:
        </h1>

        <div style={{display: 'flex', flexDirection: 'column'}}>
          {[1, 2, 3].map((stepNum) => (
            <StepRow
              key={stepNum}
              stepNum={stepNum as 1 | 2 | 3}
              activeStep={activeStep}
              fps={fps}
              filename={filename}
              platform={platform}
            />
          ))}
        </div>

        <p style={{fontSize: '16px', color: '#888', marginTop: '40px'}}>
          Not working?{' '}
          <span
            style={{
              color: tokens.colors.accent,
              cursor: 'pointer',
              textDecoration: 'underline',
              textUnderlineOffset: '4px'
            }}
          >
            Try again
          </span>
          .
        </p>
      </div>

      <Footer />
    </div>
  );
}

type StepRowProps = {
  stepNum: 1 | 2 | 3;
  activeStep: 1 | 2 | 3;
  fps: number;
  filename: string;
  platform: 'mac' | 'windows';
};

function StepRow({stepNum, activeStep, fps, filename, platform}: StepRowProps) {
  const frame = useCurrentFrame();
  const entranceProgress = spring({
    frame: Math.max(0, frame - STEP_ENTRANCE[stepNum - 1]),
    fps,
    config: {damping: 16, stiffness: 90}
  });
  const entranceOpacity = entranceProgress;
  const entranceX = interpolate(entranceProgress, [0, 1], [24, 0], {
    easing: easings.outCubic
  });

  const isActive = activeStep === stepNum;
  const isComplete = stepNum < activeStep;
  const completedAt = STEP_COMPLETE[stepNum - 1];
  const completionProgress = spring({
    frame: Math.max(0, frame - completedAt),
    fps,
    config: {damping: 16, stiffness: 90}
  });

  const targetOpacity = isActive ? 1 : isComplete ? 0.55 : 0.32;
  const opacity = entranceOpacity * interpolate(
    completionProgress,
    [0, 1],
    [1, targetOpacity],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}
  );

  const targetX = isActive ? 10 : 0;
  const xOffset = entranceX + interpolate(
    completionProgress,
    [0, 1],
    [0, targetX],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}
  );

  const circlePulse = isActive ? 1 + 0.06 * Math.sin(frame * 0.18) : 1;
  const circleScale = interpolate(entranceProgress, [0, 1], [0.5, 1], {
    easing: easings.outCubic
  }) * circlePulse;

  const checkScale = isComplete ? completionProgress : 0;

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: '24px',
        opacity,
        transform: `translateX(${xOffset}px)`,
        marginBottom: '40px'
      }}
    >
      <div
        style={{
          width: '36px',
          height: '36px',
          borderRadius: '50%',
          border: `2px solid ${isActive || isComplete ? tokens.colors.accent : tokens.colors.muted}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '18px',
          fontWeight: 700,
          color: tokens.colors.accent,
          background: isActive ? tokens.colors.accentSoft : 'transparent',
          boxShadow: isActive ? '0 0 24px rgba(95, 200, 184, 0.35)' : 'none',
          transform: `scale(${circleScale})`,
          position: 'relative',
          flexShrink: 0
        }}
      >
        <span style={{opacity: checkScale > 0.5 ? 0 : 1}}>{stepNum}</span>
        {isComplete && (
          <svg
            viewBox="0 0 24 24"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              transform: `scale(${checkScale})`
            }}
          >
            <path
              d="M6 12.5L10 16.5L18 7.5"
              fill="none"
              stroke={tokens.colors.accent}
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </div>
      <div>
        <div style={{fontSize: '24px', fontWeight: 600, color: tokens.colors.textStrong}}>
          {stepNum === 1 && 'Open your Downloads'}
          {stepNum === 2 && (
            <>
              Double-click <span style={{textDecoration: 'underline'}}>{filename}</span>
            </>
          )}
          {stepNum === 3 && 'Wait for it to launch'}
        </div>
        <div style={{fontSize: '16px', color: tokens.colors.muted, marginTop: '6px'}}>
          {stepNum === 1 && 'Locate the downloaded installation file on your system'}
          {stepNum === 2 &&
            (platform === 'mac'
              ? 'Drag the Flow app into your Applications folder'
              : 'Follow the quick installation setup wizard')}
          {stepNum === 3 && 'Start using voice dictation anywhere with simple shortcuts'}
        </div>
      </div>
    </div>
  );
}

function Footer() {
  const frame = useCurrentFrame();
  const pulse = 0.5 + 0.5 * Math.sin(frame * 0.08);

  return (
    <div style={{display: 'flex', gap: '30px', alignItems: 'center', position: 'relative'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: '16px'}}>
        <div
          style={{
            width: '64px',
            height: '64px',
            background: tokens.colors.textStrong,
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 12px rgba(0,0,0,0.5)',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: `linear-gradient(120deg, transparent 0%, transparent ${40 + pulse * 10}%, rgba(95, 200, 184, 0.4) 50%, transparent ${60 + pulse * 10}%, transparent 100%)`,
              mixBlendMode: 'screen'
            }}
          />
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '4px',
              width: '44px',
              height: '44px',
              position: 'relative'
            }}
          >
            {Array.from({length: 16}).map((_, i) => (
              <div
                key={i}
                style={{
                  background: i % 3 === 0 || i % 7 === 1 || i === 0 || i === 15
                    ? tokens.colors.bg
                    : tokens.colors.textStrong
                }}
              />
            ))}
          </div>
        </div>
        <div>
          <div style={{fontSize: '15px', fontWeight: 600, color: tokens.colors.textStrong}}>
            Get Flow for
          </div>
          <div style={{fontSize: '15px', fontWeight: 600, color: tokens.colors.textStrong}}>
            your phone
          </div>
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          padding: '12px 20px',
          background: 'rgba(244, 240, 232, 0.04)',
          border: `1px solid ${tokens.colors.border}`,
          borderRadius: '40px'
        }}
      >
        <div
          style={{
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            background: tokens.colors.accent,
            boxShadow: `0 0 ${6 + pulse * 6}px ${tokens.colors.accent}`
          }}
        />
        <span style={{fontSize: '14px', fontWeight: 600, color: tokens.colors.text}}>
          Android Waitlist
        </span>
      </div>
    </div>
  );
}
