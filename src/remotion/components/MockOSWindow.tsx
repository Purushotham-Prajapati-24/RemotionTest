import React from 'react';
import {interpolate, spring, useVideoConfig} from 'remotion';

type MockOSWindowProps = {
  children: React.ReactNode;
  frame: number;
  platform: 'mac' | 'windows';
};

export function MockOSWindow({children, frame, platform}: MockOSWindowProps) {
  const {fps} = useVideoConfig();

  // Define cursor paths
  let cursorX = 900;
  let cursorY = 700;
  let isClicked = false;
  let isDragging = false;

  if (platform === 'mac') {
    if (frame < 45) {
      cursorX = 900;
      cursorY = 700;
    } else if (frame >= 45 && frame < 65) {
      // Move to download file
      cursorX = interpolate(frame, [45, 65], [900, 220]);
      cursorY = interpolate(frame, [45, 65], [700, 250]);
    } else if (frame >= 65 && frame < 75) {
      // Double click ripple frame range
      cursorX = 220;
      cursorY = 250;
      isClicked = frame === 66 || frame === 67 || frame === 71 || frame === 72; // double ripple
    } else if (frame >= 75 && frame < 95) {
      // Move to DMG App Icon
      cursorX = interpolate(frame, [75, 95], [220, 420]);
      cursorY = interpolate(frame, [75, 95], [250, 480]);
    } else if (frame >= 95 && frame < 100) {
      // Grab icon
      cursorX = 420;
      cursorY = 480;
      isDragging = true;
    } else if (frame >= 100 && frame < 140) {
      // Drag to applications folder
      cursorX = interpolate(frame, [100, 140], [420, 780]);
      cursorY = interpolate(frame, [100, 140], [480, 480]);
      isDragging = true;
    } else if (frame >= 140 && frame < 155) {
      // Drop and wait
      cursorX = 780;
      cursorY = 480;
    } else if (frame >= 155 && frame < 200) {
      // Move to top close button of DMG
      cursorX = interpolate(frame, [155, 175], [780, 312]);
      cursorY = interpolate(frame, [155, 175], [480, 232]);
    } else if (frame >= 200 && frame < 210) {
      // Click close
      cursorX = 312;
      cursorY = 232;
      isClicked = frame === 201;
    } else {
      // Move cursor away
      cursorX = interpolate(frame, [210, 240], [312, 1000]);
      cursorY = interpolate(frame, [210, 240], [232, 700]);
    }
  } else {
    // Windows Timeline
    if (frame < 45) {
      cursorX = 950;
      cursorY = 700;
    } else if (frame >= 45 && frame < 65) {
      // Move to downloaded setup.exe
      cursorX = interpolate(frame, [45, 65], [950, 220]);
      cursorY = interpolate(frame, [45, 65], [700, 250]);
    } else if (frame >= 65 && frame < 75) {
      // Double click setup.exe
      cursorX = 220;
      cursorY = 250;
      isClicked = frame === 66 || frame === 67 || frame === 71 || frame === 72;
    } else if (frame >= 75 && frame < 105) {
      // Move to Install button
      cursorX = interpolate(frame, [75, 105], [220, 680]);
      cursorY = interpolate(frame, [75, 105], [250, 560]);
    } else if (frame >= 105 && frame < 115) {
      // Click Install
      cursorX = 680;
      cursorY = 560;
      isClicked = frame === 106;
    } else {
      // Move cursor away
      cursorX = interpolate(frame, [115, 145], [680, 1000]);
      cursorY = interpolate(frame, [115, 145], [560, 700]);
    }
  }

  // Click ripple scale
  const rippleScale = spring({
    frame: isClicked ? 1 : 0,
    fps,
    config: { damping: 12, stiffness: 100 }
  });

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: '#121415',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Mock OS Bar */}
      {platform === 'mac' ? (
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
            zIndex: 10,
          }}
        >
          {/* Apple Logo */}
          <span style={{ fontSize: '14px', color: '#fff' }}></span>
          <span style={{ fontWeight: 700, color: '#fff' }}>Finder</span>
          <span>File</span>
          <span>Edit</span>
          <span>View</span>
          <span>Go</span>
          <span>Window</span>
          <span>Help</span>
          <div style={{ marginLeft: 'auto', display: 'flex', gap: '14px' }}>
            <span>9:41 AM</span>
          </div>
        </div>
      ) : (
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
            zIndex: 10,
          }}
        >
          <span style={{ color: '#fff', fontWeight: 600 }}>File Explorer</span>
          <span>Home</span>
          <span>Share</span>
          <span>View</span>
        </div>
      )}

      {/* OS Desktop Grid Content */}
      <div style={{ flex: 1, position: 'relative', background: '#1c1e20' }}>
        {/* Subtle glowing elements in desktop background */}
        <div
          style={{
            position: 'absolute',
            width: '600px',
            height: '600px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(95, 200, 184, 0.08) 0%, transparent 70%)',
            top: '-10%',
            right: '-10%',
          }}
        />
        <div
          style={{
            position: 'absolute',
            width: '500px',
            height: '500px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(3, 79, 70, 0.12) 0%, transparent 70%)',
            bottom: '-10%',
            left: '-10%',
          }}
        />

        {/* Desktop grid wrapper */}
        {children}

        {/* Download File Icon (Show at frame 40+) */}
        {frame >= 40 && frame < (platform === 'mac' ? 200 : 115) && (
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
              opacity: frame < 45 ? interpolate(frame, [40, 45], [0, 1]) : 1,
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
                justifyContent: 'center',
              }}
            >
              {/* Corner fold */}
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  right: 0,
                  width: '14px',
                  height: '14px',
                  background: '#1c1e20',
                  borderBottomLeftRadius: '4px',
                  borderLeft: '1px solid rgba(244, 240, 232, 0.15)',
                  borderBottom: '1px solid rgba(244, 240, 232, 0.15)',
                }}
              />
              <div
                style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '6px',
                  background: 'linear-gradient(135deg, #5fc8b8 0%, #034f46 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '10px',
                  color: '#fff',
                  fontWeight: 700,
                }}
              >
                F
              </div>
            </div>
            <span
              style={{
                fontSize: '11px',
                color: '#f4f0e8',
                fontWeight: 600,
                textShadow: '0 2px 4px rgba(0,0,0,0.8)',
                background: 'rgba(0,0,0,0.4)',
                padding: '2px 6px',
                borderRadius: '4px',
              }}
            >
              {platform === 'mac' ? 'Flow.dmg' : 'FlowSetup.exe'}
            </span>
          </div>
        )}

        {/* Cursor Click Ripple */}
        {isClicked && (
          <div
            style={{
              position: 'absolute',
              left: cursorX,
              top: cursorY,
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              border: '2px solid rgba(95, 200, 184, 0.8)',
              background: 'rgba(95, 200, 184, 0.2)',
              transform: `translate(-50%, -50%) scale(${rippleScale})`,
              opacity: interpolate(rippleScale, [0, 1], [1, 0]),
              pointerEvents: 'none',
              zIndex: 9998,
            }}
          />
        )}

        {/* Cursor Arrow */}
        <div
          style={{
            position: 'absolute',
            left: cursorX,
            top: cursorY,
            width: '22px',
            height: '22px',
            transform: isDragging ? 'translate(-2px, -2px) scale(0.95)' : 'translate(0, 0)',
            zIndex: 9999,
            pointerEvents: 'none',
            filter: 'drop-shadow(0px 2px 4px rgba(0,0,0,0.4))',
            transition: 'transform 0.1s ease',
          }}
        >
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
            <path
              d="M4 3L4 20.3L9.1 15.2H17.8L4 3Z"
              fill={isDragging ? '#5fc8b8' : '#ffffff'}
              stroke="#000000"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>

      {/* Mock Windows Taskbar */}
      {platform === 'windows' && (
        <div
          style={{
            height: '40px',
            background: 'rgba(16, 16, 16, 0.98)',
            borderTop: '1px solid rgba(255, 255, 255, 0.04)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            zIndex: 10,
          }}
        >
          {/* Start button and icons */}
          <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
            {/* Windows icon */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2px', width: '14px', height: '14px' }}>
              <div style={{ background: '#5fc8b8' }} />
              <div style={{ background: '#5fc8b8' }} />
              <div style={{ background: '#5fc8b8' }} />
              <div style={{ background: '#5fc8b8' }} />
            </div>
            {/* Folder explorer icon */}
            <div style={{ width: '16px', height: '14px', background: '#e0b034', borderRadius: '2px' }} />
            {/* Edge icon */}
            <div style={{ width: '14px', height: '14px', borderRadius: '50%', border: '2.5px solid #2880b0' }} />
          </div>

          <div style={{ position: 'absolute', right: '16px', color: '#a0a0a0', fontSize: '11px' }}>
            9:41 AM <br /> 6/14/2026
          </div>
        </div>
      )}
    </div>
  );
}
