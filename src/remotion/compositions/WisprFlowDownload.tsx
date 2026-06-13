import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {OnboardingSidebar} from '../components/OnboardingSidebar';
import {MockOSWindow} from '../components/MockOSWindow';
import {DmgInstaller} from '../components/DmgInstaller';
import {WindowsInstaller} from '../components/WindowsInstaller';
import {DictationWidget} from '../components/DictationWidget';
import type {WisprFlowDownloadProps} from '../compositions';

export function WisprFlowDownload({platform, version}: WisprFlowDownloadProps) {
  const frame = useCurrentFrame();

  // Determine active onboarding step
  let activeStep: 1 | 2 | 3 = 1;
  if (frame >= 45 && frame < 215) {
    activeStep = 2;
  } else if (frame >= 215) {
    activeStep = 3;
  }

  return (
    <AbsoluteFill
      style={{
        background: '#121415',
        display: 'flex',
        flexDirection: 'row',
        width: '100%',
        height: '100%',
        boxSizing: 'border-box',
      }}
    >
      {/* Left panel: Onboarding Steps Sidebar (35% width) */}
      <div style={{ width: '35%', height: '100%', flexShrink: 0 }}>
        <OnboardingSidebar activeStep={activeStep} platform={platform} version={version} />
      </div>

      {/* Right panel: Desktop Simulator Frame (65% width) */}
      <div style={{ width: '65%', height: '100%', flexGrow: 1, padding: '24px', boxSizing: 'border-box' }}>
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: '16px',
            overflow: 'hidden',
            boxShadow: '0 32px 80px rgba(0, 0, 0, 0.6), 0 0 1px rgba(255, 255, 255, 0.1)',
            border: '1px solid rgba(255, 255, 255, 0.06)',
            boxSizing: 'border-box',
          }}
        >
          <MockOSWindow frame={frame} platform={platform}>
            {platform === 'mac' ? (
              <DmgInstaller frame={frame} />
            ) : (
              <WindowsInstaller frame={frame} />
            )}
            <DictationWidget frame={frame} />
          </MockOSWindow>
        </div>
      </div>
    </AbsoluteFill>
  );
}
