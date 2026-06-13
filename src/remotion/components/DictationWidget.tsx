import React from 'react';
import {interpolate, spring, useVideoConfig} from 'remotion';

type DictationWidgetProps = {
  frame: number;
};

export function DictationWidget({frame}: DictationWidgetProps) {
  const {fps} = useVideoConfig();

  // Widget starts appearing at frame 215
  const isWidgetVisible = frame >= 215;

  // Fade-in / Slide-up animation
  const entranceSpring = spring({
    frame: frame - 215,
    fps,
    config: { damping: 14, stiffness: 100 }
  });

  if (!isWidgetVisible) {
    return null;
  }

  // Animation timelines:
  // - 215 to 225: Widget fades & slides up.
  // - 225 to 290: Live voice recording (waveform active, rough text typing).
  // - 290 to 310: Processing state (waveform silent, thinking indicator).
  // - 310 to 360: Rewritten polished text displayed (magical rewrite glow).

  const widgetY = interpolate(entranceSpring, [0, 1], [60, 0]);
  const widgetOpacity = entranceSpring;

  const isRecording = frame >= 225 && frame < 290;
  const isProcessing = frame >= 290 && frame < 310;
  const isRewritten = frame >= 310;

  // Waveform heights modulator
  const getWaveHeight = (index: number) => {
    if (!isRecording) return 4; // Flat line/dot when silent
    // Modulate based on index and current frame to simulate voice frequencies
    const offset = index * 0.4;
    const baseWave = Math.sin(frame * 0.35 + offset) * Math.cos(frame * 0.15 - offset);
    const height = Math.abs(baseWave) * 28 + 6;
    return height;
  };

  // Raw transcription typing text
  const rawSpeechText = "uh write an email to john saying i'll be late for the meeting";
  const rawTextLength = Math.floor(
    interpolate(frame, [225, 285], [0, rawSpeechText.length], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp'
    })
  );
  const currentRawText = rawSpeechText.slice(0, rawTextLength);

  // Polished rewrite text
  const polishedText = "Hi John,\n\nJust letting you know I'll be running late for our meeting today.";
  const polishedOpacity = spring({
    frame: frame - 310,
    fps,
    config: { damping: 16, stiffness: 90 }
  });

  // Glowing shimmer effect during rewrite (frame 310 to 325)
  const shimmerOpacity = interpolate(frame, [310, 316, 325], [0, 0.8, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp'
  });

  return (
    <div
      style={{
        position: 'absolute',
        left: '150px',
        right: '150px',
        top: '220px',
        opacity: widgetOpacity,
        transform: `translateY(${widgetY}px)`,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        fontFamily: 'system-ui, -apple-system, sans-serif',
      }}
    >
      {/* Dynamic Glow background */}
      {isRewritten && (
        <div
          style={{
            position: 'absolute',
            inset: '-10px',
            background: 'radial-gradient(circle, rgba(95, 200, 184, 0.24) 0%, transparent 70%)',
            borderRadius: '24px',
            pointerEvents: 'none',
            opacity: polishedOpacity,
          }}
        />
      )}

      {/* Floating dictation pill */}
      <div
        style={{
          width: '100%',
          minHeight: '80px',
          background: 'rgba(28, 30, 32, 0.75)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderRadius: '24px',
          border: isRewritten 
            ? '1.5px solid rgba(95, 200, 184, 0.4)' 
            : '1.5px solid rgba(244, 240, 232, 0.08)',
          boxShadow: isRewritten
            ? '0 12px 40px rgba(95, 200, 184, 0.12), 0 8px 24px rgba(0, 0, 0, 0.4)'
            : '0 8px 32px rgba(0, 0, 0, 0.4)',
          display: 'flex',
          alignItems: 'center',
          padding: '20px 24px',
          boxSizing: 'border-box',
          gap: '20px',
          position: 'relative',
          transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        {/* Glowing Rewrite Shimmer layer */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: '24px',
            boxShadow: '0 0 30px #5fc8b8',
            opacity: shimmerOpacity,
            border: '2px solid #5fc8b8',
            pointerEvents: 'none',
          }}
        />

        {/* Mic Widget */}
        <div
          style={{
            width: '44px',
            height: '44px',
            borderRadius: '50%',
            background: isRewritten 
              ? 'rgba(95, 200, 184, 0.1)' 
              : 'rgba(95, 200, 184, 0.25)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            flexShrink: 0,
          }}
        >
          {/* Pulsing ring */}
          {isRecording && (
            <div
              style={{
                position: 'absolute',
                inset: '-4px',
                borderRadius: '50%',
                border: '2px solid rgba(95, 200, 184, 0.4)',
                transform: `scale(${1 + 0.15 * Math.sin(frame * 0.4)})`,
                opacity: 0.8,
              }}
            />
          )}

          {/* Mic icon */}
          <div
            style={{
              width: '12px',
              height: '18px',
              borderRadius: '6px',
              border: '2.5px solid #5fc8b8',
              position: 'relative',
              boxSizing: 'border-box',
            }}
          >
            {/* Mic stand bottom */}
            <div
              style={{
                position: 'absolute',
                bottom: '-6px',
                left: '50%',
                width: '14px',
                height: '8px',
                borderBottom: '2.5px solid #5fc8b8',
                borderLeft: '2.5px solid #5fc8b8',
                borderRight: '2.5px solid #5fc8b8',
                borderBottomLeftRadius: '8px',
                borderBottomRightRadius: '8px',
                transform: 'translateX(-50%)',
                boxSizing: 'border-box',
              }}
            />
            <div
              style={{
                position: 'absolute',
                bottom: '-9px',
                left: '50%',
                width: '2.5px',
                height: '4px',
                background: '#5fc8b8',
                transform: 'translateX(-50%)',
              }}
            />
          </div>
        </div>

        {/* Dynamic Waveform Spectrum */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '3px',
            width: '74px',
            height: '40px',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          {Array.from({ length: 9 }).map((_, i) => {
            const h = getWaveHeight(i);
            return (
              <div
                key={i}
                style={{
                  width: '3.5px',
                  height: `${h}px`,
                  borderRadius: '2px',
                  background: isRewritten ? 'rgba(95, 200, 184, 0.4)' : '#5fc8b8',
                  transition: 'height 0.08s ease',
                }}
              />
            );
          })}
        </div>

        {/* Text Area */}
        <div style={{ flex: 1, position: 'relative' }}>
          {/* 1. Spoken draft */}
          {!isRewritten && (
            <div
              style={{
                fontSize: '18px',
                color: '#f4f0e8',
                lineHeight: 1.4,
                fontStyle: 'italic',
                opacity: isProcessing ? 0.4 : 0.85,
                transition: 'opacity 0.2s ease',
                whiteSpace: 'pre-wrap',
                fontWeight: 500,
              }}
            >
              {currentRawText}
              {/* Blinking cursor caret */}
              {isRecording && Math.floor(frame / 6) % 2 === 0 && (
                <span style={{ display: 'inline-block', width: '2px', height: '18px', background: '#5fc8b8', marginLeft: '2px', verticalAlign: 'middle' }}>|</span>
              )}
            </div>
          )}

          {/* 2. Processing State */}
          {isProcessing && (
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '15px',
                fontWeight: 600,
                color: '#5fc8b8',
              }}
            >
              {/* Little custom loader dots */}
              <div style={{ display: 'flex', gap: '4px' }}>
                <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#5fc8b8', transform: `translateY(${Math.sin(frame * 0.4) * 3}px)` }} />
                <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#5fc8b8', transform: `translateY(${Math.sin(frame * 0.4 + 1) * 3}px)` }} />
                <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#5fc8b8', transform: `translateY(${Math.sin(frame * 0.4 + 2) * 3}px)` }} />
              </div>
              <span>Formatting speech...</span>
            </div>
          )}

          {/* 3. Polished rewrite (fades in) */}
          {isRewritten && (
            <div
              style={{
                fontSize: '19px',
                color: '#ffffff',
                lineHeight: 1.4,
                fontWeight: 600,
                opacity: polishedOpacity,
                whiteSpace: 'pre-wrap',
              }}
            >
              {polishedText}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
