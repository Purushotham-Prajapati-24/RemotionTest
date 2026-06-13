import React from 'react';
import {interpolate, spring, useVideoConfig} from 'remotion';

type WindowsInstallerProps = {
  frame: number;
};

export function WindowsInstaller({frame}: WindowsInstallerProps) {
  const {fps} = useVideoConfig();

  // Window opening animation (frame 75 to 90)
  const windowOpenScale = spring({
    frame: frame - 75,
    fps,
    config: { damping: 15, stiffness: 120 }
  });

  const isWindowOpen = frame >= 75 && frame < 200;

  if (!isWindowOpen) {
    return null;
  }

  // Installation triggered at frame 106 (when cursor clicks)
  const isInstalling = frame >= 106;

  // Installation Progress (fills from 106 to 180)
  const progressPercent = interpolate(frame, [106, 180], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp'
  });

  const isComplete = progressPercent >= 100;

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
        boxShadow: '0 20px 48px rgba(0,0,0,0.5)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        transform: `scale(${windowOpenScale})`,
        opacity: frame >= 195 ? interpolate(frame, [195, 200], [1, 0]) : 1,
        fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif',
      }}
    >
      {/* Title bar */}
      <div
        style={{
          height: '36px',
          background: '#111111',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 12px',
          borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
        }}
      >
        <span style={{ fontSize: '12px', color: '#fff', fontWeight: 600 }}>Wispr Flow Setup</span>
        <div style={{ display: 'flex', gap: '16px', color: '#888', fontSize: '14px' }}>
          <span>‒</span>
          <span>▢</span>
          <span style={{ cursor: 'pointer' }}>✕</span>
        </div>
      </div>

      {/* Content Area */}
      <div style={{ flex: 1, padding: '24px', position: 'relative', display: 'flex', flexDirection: 'column' }}>
        {/* Logo and Welcome */}
        <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
          <div
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '8px',
              background: 'linear-gradient(135deg, #5fc8b8 0%, #034f46 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {/* Visual logo mark */}
            <div style={{ display: 'flex', gap: '2px', alignItems: 'center' }}>
              <div style={{ width: '2.5px', height: '10px', background: '#fff', borderRadius: '1px' }} />
              <div style={{ width: '2.5px', height: '20px', background: '#fff', borderRadius: '1px' }} />
              <div style={{ width: '2.5px', height: '15px', background: '#fff', borderRadius: '1px' }} />
              <div style={{ width: '2.5px', height: '8px', background: '#fff', borderRadius: '1px' }} />
            </div>
          </div>
          <div>
            <h3 style={{ margin: 0, fontSize: '18px', fontWeight: 600, color: '#ffffff' }}>
              Wispr Flow Setup Wizard
            </h3>
            <p style={{ margin: '4px 0 0', fontSize: '12px', color: '#a0a0a0' }}>
              Version {wisprFlowVersion(frame)}
            </p>
          </div>
        </div>

        {/* Dynamic Body Content */}
        <div style={{ flex: 1, color: '#e0e0e0', fontSize: '13px', lineHeight: '1.5' }}>
          {!isInstalling ? (
            <div>
              <p style={{ marginBottom: '14px' }}>
                Welcome to the Wispr Flow Setup Wizard. This will install Wispr Flow on your computer.
              </p>
              <p style={{ color: '#a0a0a0' }}>
                Click "Install" to begin the installation process.
              </p>
            </div>
          ) : !isComplete ? (
            <div>
              <p style={{ marginBottom: '14px' }}>Installing files... Please wait.</p>
              {/* Progress bar */}
              <div style={{ height: '6px', background: '#262626', borderRadius: '3px', overflow: 'hidden', margin: '20px 0 10px' }}>
                <div
                  style={{
                    width: `${progressPercent}%`,
                    height: '100%',
                    background: '#5fc8b8',
                    borderRadius: '3px',
                  }}
                />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#888' }}>
                <span>Copying main executables...</span>
                <span>{Math.round(progressPercent)}%</span>
              </div>
            </div>
          ) : (
            <div>
              <p style={{ color: '#5fc8b8', fontWeight: 600, marginBottom: '10px', fontSize: '15px' }}>
                ✓ Installation Completed!
              </p>
              <p style={{ color: '#a0a0a0' }}>
                Wispr Flow has been successfully installed. It will launch automatically.
              </p>
            </div>
          )}
        </div>

        {/* Divider */}
        <div style={{ height: '1px', background: 'rgba(255, 255, 255, 0.05)', margin: '16px -24px' }} />

        {/* Footer buttons */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
          <button
            style={{
              padding: '6px 20px',
              fontSize: '12px',
              border: '1px solid rgba(255,255,255,0.1)',
              background: 'transparent',
              color: '#888',
              borderRadius: '4px',
              cursor: 'not-allowed',
            }}
            disabled
          >
            Cancel
          </button>
          <button
            style={{
              padding: '6px 24px',
              fontSize: '12px',
              border: 'none',
              background: isComplete ? '#262626' : !isInstalling ? '#5fc8b8' : 'rgba(95,200,180,0.15)',
              color: !isInstalling ? '#121415' : '#888',
              fontWeight: 600,
              borderRadius: '4px',
              cursor: 'default',
            }}
          >
            {isComplete ? 'Finish' : !isInstalling ? 'Install' : 'Installing...'}
          </button>
        </div>
      </div>
    </div>
  );
}

function wisprFlowVersion(frame: number) {
  return '1.5.789';
}
