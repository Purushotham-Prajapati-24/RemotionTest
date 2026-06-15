import React from 'react';
import {interpolate, spring, useVideoConfig} from 'remotion';
import {easings, tokens} from '../lib/motion';

type WindowsInstallerProps = {
  frame: number;
};

export function WindowsInstaller({frame}: WindowsInstallerProps) {
  const {fps} = useVideoConfig();

  const windowOpenScale = spring({
    frame: Math.max(0, frame - 75),
    fps,
    config: {damping: 15, stiffness: 120}
  });

  const isWindowOpen = frame >= 75 && frame < 200;
  if (!isWindowOpen) {
    return null;
  }

  const isInstalling = frame >= 106;
  const isComplete = frame >= 180;

  const rawProgress = interpolate(frame, [106, 178], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easings.inOutCubic
  });
  const progressPercent = Math.round(rawProgress * 100);

  const checkScale = spring({
    frame: Math.max(0, frame - 178),
    fps,
    config: {damping: 10, stiffness: 180}
  });
  const successGlow = isComplete
    ? interpolate(frame, [180, 200], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: easings.outCubic
      })
    : 0;
  const successRipple = isComplete
    ? interpolate(frame, [180, 200], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp'
      })
    : 0;

  const buttonShimmer = isInstalling && !isComplete ? (frame * 6) % 200 : 0;

  return (
    <div
      style={{
        position: 'absolute',
        left: '350px',
        top: '200px',
        width: '500px',
        height: '350px',
        background: '#1a1a1a',
        borderRadius: '8px',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        boxShadow: isComplete
          ? `0 20px 48px rgba(0,0,0,0.5), 0 0 ${40 + successGlow * 40}px rgba(95, 200, 184, ${successGlow * 0.3})`
          : '0 20px 48px rgba(0,0,0,0.5)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        transform: `scale(${windowOpenScale})`,
        opacity: frame >= 195 ? interpolate(frame, [195, 200], [1, 0]) : 1,
        fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif'
      }}
    >
      <div
        style={{
          height: '36px',
          background: '#111111',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 12px',
          borderBottom: '1px solid rgba(255, 255, 255, 0.05)'
        }}
      >
        <span style={{fontSize: '12px', color: tokens.colors.textStrong, fontWeight: 600}}>
          Wispr Flow Setup
        </span>
        <div style={{display: 'flex', gap: '16px', color: '#888', fontSize: '14px'}}>
          <span>‒</span>
          <span>▢</span>
          <span>✕</span>
        </div>
      </div>

      <div
        style={{
          flex: 1,
          padding: '24px',
          position: 'relative',
          display: 'flex',
          flexDirection: 'column'
        }}
      >
        <div style={{display: 'flex', gap: '20px', marginBottom: '20px'}}>
          <div
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '8px',
              background: `linear-gradient(135deg, ${tokens.colors.accent} 0%, ${tokens.colors.accentDeep} 100%)`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: isComplete ? `0 0 24px rgba(95, 200, 184, ${successGlow * 0.6})` : 'none'
            }}
          >
            <div style={{display: 'flex', gap: '2px', alignItems: 'center'}}>
              <div style={{width: '2.5px', height: '10px', background: tokens.colors.textStrong, borderRadius: '1px'}} />
              <div style={{width: '2.5px', height: '20px', background: tokens.colors.textStrong, borderRadius: '1px'}} />
              <div style={{width: '2.5px', height: '15px', background: tokens.colors.textStrong, borderRadius: '1px'}} />
              <div style={{width: '2.5px', height: '8px', background: tokens.colors.textStrong, borderRadius: '1px'}} />
            </div>
          </div>
          <div>
            <h3 style={{margin: 0, fontSize: '18px', fontWeight: 600, color: tokens.colors.textStrong}}>
              Wispr Flow Setup Wizard
            </h3>
            <p style={{margin: '4px 0 0', fontSize: '12px', color: '#a0a0a0'}}>
              Version 1.5.789
            </p>
          </div>
        </div>

        <div style={{flex: 1, color: '#e0e0e0', fontSize: '13px', lineHeight: 1.5}}>
          {!isInstalling ? (
            <div>
              <p style={{marginBottom: '14px'}}>
                Welcome to the Wispr Flow Setup Wizard. This will install Wispr Flow on your computer.
              </p>
              <p style={{color: '#a0a0a0'}}>
                Click "Install" to begin the installation process.
              </p>
            </div>
          ) : !isComplete ? (
            <div>
              <p style={{marginBottom: '14px'}}>Installing files... Please wait.</p>
              <div
                style={{
                  height: '6px',
                  background: '#262626',
                  borderRadius: '3px',
                  overflow: 'hidden',
                  margin: '20px 0 10px',
                  position: 'relative'
                }}
              >
                <div
                  style={{
                    width: `${progressPercent}%`,
                    height: '100%',
                    background: tokens.colors.accent,
                    borderRadius: '3px',
                    boxShadow: '0 0 12px rgba(95, 200, 184, 0.5)'
                  }}
                />
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '11px',
                  color: '#888'
                }}
              >
                <span>{installStageLabel(progressPercent)}</span>
                <span>{progressPercent}%</span>
              </div>
            </div>
          ) : (
            <div style={{position: 'relative', minHeight: '90px'}}>
              {successRipple > 0 && (
                <div
                  style={{
                    position: 'absolute',
                    top: 8,
                    left: 0,
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    border: `2px solid ${tokens.colors.accent}`,
                    transform: `scale(${1 + successRipple * 2.5})`,
                    opacity: 1 - successRipple,
                    pointerEvents: 'none'
                  }}
                />
              )}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  marginBottom: '10px'
                }}
              >
                <div
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    background: tokens.colors.accent,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transform: `scale(${checkScale})`,
                    boxShadow: `0 0 ${20 * successGlow}px rgba(95, 200, 184, ${successGlow * 0.6})`
                  }}
                >
                  <svg viewBox="0 0 24 24" style={{width: '18px', height: '18px'}}>
                    <path
                      d="M5 12.5L10 17.5L19 7.5"
                      fill="none"
                      stroke={tokens.colors.bg}
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <p
                  style={{
                    color: tokens.colors.accent,
                    fontWeight: 600,
                    margin: 0,
                    fontSize: '15px'
                  }}
                >
                  Installation Completed!
                </p>
              </div>
              <p style={{color: '#a0a0a0', margin: 0}}>
                Wispr Flow has been successfully installed. It will launch automatically.
              </p>
            </div>
          )}
        </div>

        <div style={{height: '1px', background: 'rgba(255, 255, 255, 0.05)', margin: '16px -24px'}} />

        <div style={{display: 'flex', justifyContent: 'flex-end', gap: '10px'}}>
          <button
            style={{
              padding: '6px 20px',
              fontSize: '12px',
              border: '1px solid rgba(255,255,255,0.1)',
              background: 'transparent',
              color: '#888',
              borderRadius: '4px',
              cursor: 'not-allowed'
            }}
            disabled
          >
            Cancel
          </button>
          <div
            style={{
              position: 'relative',
              padding: '6px 24px',
              fontSize: '12px',
              border: 'none',
              background: isComplete
                ? '#262626'
                : !isInstalling
                ? tokens.colors.accent
                : 'rgba(95,200,180,0.15)',
              color: !isInstalling ? tokens.colors.bg : '#888',
              fontWeight: 600,
              borderRadius: '4px',
              overflow: 'hidden',
              cursor: 'default'
            }}
          >
            {isInstalling && !isComplete && (
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: `linear-gradient(90deg, transparent 0%, transparent ${buttonShimmer - 30}%, rgba(95, 200, 184, 0.5) ${buttonShimmer}%, transparent ${buttonShimmer + 30}%, transparent 100%)`,
                  pointerEvents: 'none'
                }}
              />
            )}
            <span style={{position: 'relative'}}>
              {isComplete ? 'Finish' : !isInstalling ? 'Install' : 'Installing...'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function installStageLabel(p: number): string {
  if (p < 30) return 'Copying main executables...';
  if (p < 60) return 'Registering components...';
  if (p < 90) return 'Installing dependencies...';
  return 'Finalizing setup...';
}
