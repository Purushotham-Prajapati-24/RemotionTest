import React from 'react';
import {interpolate} from 'remotion';

type OnboardingSidebarProps = {
  activeStep: 1 | 2 | 3;
  platform: 'mac' | 'windows';
  version: string;
};

export function OnboardingSidebar({activeStep, platform, version}: OnboardingSidebarProps) {
  const filename = platform === 'mac' ? `Flow-${version}.dmg` : `Wispr Flow Setup-${version}.exe`;

  const getStepStyle = (stepNum: number) => {
    const isActive = activeStep === stepNum;
    return {
      display: 'flex',
      alignItems: 'flex-start',
      gap: '24px',
      opacity: isActive ? 1 : 0.35,
      transition: 'opacity 0.5s ease',
      transform: isActive ? 'translateX(10px)' : 'translateX(0px)',
      marginBottom: '40px',
    };
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        height: '100%',
        padding: '80px 60px',
        color: '#f4f0e8',
        fontFamily: 'system-ui, -apple-system, sans-serif',
        borderRight: '1px solid rgba(244, 240, 232, 0.08)',
        boxSizing: 'border-box',
      }}
    >
      <div>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '80px' }}>
          <div
            style={{
              width: '28px',
              height: '28px',
              borderRadius: '6px',
              background: 'linear-gradient(135deg, #5fc8b8 0%, #034f46 100%)',
            }}
          />
          <span style={{ fontSize: '32px', fontWeight: 700, letterSpacing: '-0.5px' }}>Flow</span>
        </div>

        {/* Heading */}
        <h1
          style={{
            fontSize: '54px',
            lineHeight: 1.1,
            fontWeight: 800,
            marginBottom: '60px',
            letterSpacing: '-1.5px',
            color: '#ffffff',
          }}
        >
          Open Wispr Flow in 3 steps:
        </h1>

        {/* Steps */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={getStepStyle(1)}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                border: '2px solid #5fc8b8',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '18px',
                fontWeight: 700,
                color: '#5fc8b8',
                background: activeStep === 1 ? 'rgba(95, 200, 180, 0.1)' : 'transparent',
              }}
            >
              1
            </div>
            <div>
              <div style={{ fontSize: '24px', fontWeight: 600 }}>Open your Downloads</div>
              <div style={{ fontSize: '16px', color: '#aab2b7', marginTop: '6px' }}>
                Locate the downloaded installation file on your system
              </div>
            </div>
          </div>

          <div style={getStepStyle(2)}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                border: '2px solid #5fc8b8',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '18px',
                fontWeight: 700,
                color: '#5fc8b8',
                background: activeStep === 2 ? 'rgba(95, 200, 180, 0.1)' : 'transparent',
              }}
            >
              2
            </div>
            <div>
              <div style={{ fontSize: '24px', fontWeight: 600 }}>
                Double-click <span style={{ color: '#ffffff', textDecoration: 'underline' }}>{filename}</span>
              </div>
              <div style={{ fontSize: '16px', color: '#aab2b7', marginTop: '6px' }}>
                {platform === 'mac'
                  ? 'Drag the Flow app into your Applications folder'
                  : 'Follow the quick installation setup wizard'}
              </div>
            </div>
          </div>

          <div style={getStepStyle(3)}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                border: '2px solid #5fc8b8',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '18px',
                fontWeight: 700,
                color: '#5fc8b8',
                background: activeStep === 3 ? 'rgba(95, 200, 180, 0.1)' : 'transparent',
              }}
            >
              3
            </div>
            <div>
              <div style={{ fontSize: '24px', fontWeight: 600 }}>Wait for it to launch</div>
              <div style={{ fontSize: '16px', color: '#aab2b7', marginTop: '6px' }}>
                Start using voice dictation anywhere with simple shortcuts
              </div>
            </div>
          </div>
        </div>

        <p style={{ fontSize: '16px', color: '#888', marginTop: '40px' }}>
          Not working?{' '}
          <span style={{ color: '#5fc8b8', cursor: 'pointer', textDecoration: 'underline' }}>
            Try again
          </span>
          .
        </p>
      </div>

      {/* Footer Mobile Widgets */}
      <div style={{ display: 'flex', gap: '30px', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div
            style={{
              width: '64px',
              height: '64px',
              background: '#ffffff',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 12px rgba(0,0,0,0.5)',
            }}
          >
            {/* Mock QR Code */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '4px', width: '44px', height: '44px' }}>
              {Array.from({ length: 16 }).map((_, i) => (
                <div key={i} style={{ background: (i % 3 === 0 || i % 7 === 1 || i === 0 || i === 15) ? '#121415' : '#fff' }} />
              ))}
            </div>
          </div>
          <div>
            <div style={{ fontSize: '15px', fontWeight: 600, color: '#ffffff' }}>Get Flow for</div>
            <div style={{ fontSize: '15px', fontWeight: 600, color: '#ffffff' }}>your phone</div>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '12px 20px',
            background: 'rgba(244, 240, 232, 0.04)',
            border: '1px solid rgba(244, 240, 232, 0.08)',
            borderRadius: '40px',
          }}
        >
          {/* Android Icon Mock */}
          <div style={{ width: '16px', height: '16px', borderRadius: '50%', background: '#5fc8b8' }} />
          <span style={{ fontSize: '14px', fontWeight: 600, color: '#f4f0e8' }}>Android Waitlist</span>
        </div>
      </div>
    </div>
  );
}
