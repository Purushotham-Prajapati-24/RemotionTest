import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {easings, tokens} from '../lib/motion';

type DictationWidgetProps = {
  frame: number;
};

const RAW_SPEECH = "uh write an email to john saying i'll be late for the meeting";
const POLISHED_TEXT = "Hi John,\n\nJust letting you know I'll be running late for our meeting today.";

export function DictationWidget({frame}: DictationWidgetProps) {
  const {fps} = useVideoConfig();

  const isWidgetVisible = frame >= 215;

  const entranceSpring = spring({
    frame: Math.max(0, frame - 215),
    fps,
    config: {damping: 14, stiffness: 100}
  });

  if (!isWidgetVisible) {
    return null;
  }

  const widgetY = interpolate(entranceSpring, [0, 1], [60, 0], {
    easing: easings.outCubic
  });
  const widgetOpacity = entranceSpring;

  const isRecording = frame >= 225 && frame < 290;
  const isProcessing = frame >= 290 && frame < 310;
  const isRewritten = frame >= 310;

  const rawTextLength = Math.floor(
    interpolate(frame, [225, 285], [0, RAW_SPEECH.length], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: easings.outCubic
    })
  );
  const currentRawText = RAW_SPEECH.slice(0, rawTextLength);

  const polishedChars = Math.floor(
    interpolate(frame, [312, 348], [0, POLISHED_TEXT.length], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: easings.outCubic
    })
  );
  const currentPolishedText = POLISHED_TEXT.slice(0, polishedChars);
  const showCaret = isRewritten && polishedChars < POLISHED_TEXT.length && Math.floor(frame / 5) % 2 === 0;

  const flashOpacity = interpolate(frame, [310, 314, 320], [0, 0.55, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp'
  });
  const gradientSweep = isRewritten ? ((frame - 310) * 4) % 240 - 60 : -200;

  const typingGlow = isRewritten
    ? interpolate(frame, [310, 318], [0, 0.45], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp'
      })
    : 0;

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
        fontFamily: 'system-ui, -apple-system, sans-serif'
      }}
    >
      {isRewritten && (
        <div
          style={{
            position: 'absolute',
            inset: '-10px',
            background: `radial-gradient(circle, rgba(95, 200, 184, ${0.18 + typingGlow * 0.2}) 0%, transparent 70%)`,
            borderRadius: '24px',
            pointerEvents: 'none'
          }}
        />
      )}

      <div
        style={{
          width: '100%',
          minHeight: '80px',
          background: 'rgba(28, 30, 32, 0.75)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderRadius: '24px',
          border: isRewritten
            ? `1.5px solid rgba(95, 200, 184, ${0.4 + typingGlow * 0.4})`
            : `1.5px solid ${tokens.colors.border}`,
          boxShadow: isRewritten
            ? `0 12px 40px rgba(95, 200, 184, ${0.12 + typingGlow * 0.18}), 0 8px 24px rgba(0, 0, 0, 0.4)`
            : '0 8px 32px rgba(0, 0, 0, 0.4)',
          display: 'flex',
          alignItems: 'center',
          padding: '20px 24px',
          boxSizing: 'border-box',
          gap: '20px',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `linear-gradient(90deg, transparent 0%, transparent ${gradientSweep}%, rgba(95, 200, 184, 0.25) ${gradientSweep + 30}%, transparent ${gradientSweep + 60}%, transparent 100%)`,
            mixBlendMode: 'screen',
            pointerEvents: 'none'
          }}
        />

        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: tokens.colors.textStrong,
            opacity: flashOpacity,
            mixBlendMode: 'overlay',
            pointerEvents: 'none'
          }}
        />

        <MicWidget isRecording={isRecording} isRewritten={isRewritten} frame={frame} />

        <Waveform isRecording={isRecording} isRewritten={isRewritten} frame={frame} />

        <div style={{flex: 1, position: 'relative', minHeight: '32px'}}>
          {!isRewritten && !isProcessing && (
            <div
              style={{
                fontSize: '18px',
                color: tokens.colors.text,
                lineHeight: 1.4,
                fontStyle: 'italic',
                opacity: 0.85,
                whiteSpace: 'pre-wrap',
                fontWeight: 500
              }}
            >
              {currentRawText}
              {isRecording && Math.floor(frame / 6) % 2 === 0 && (
                <span
                  style={{
                    display: 'inline-block',
                    width: '2px',
                    height: '18px',
                    background: tokens.colors.accent,
                    marginLeft: '2px',
                    verticalAlign: 'middle'
                  }}
                />
              )}
            </div>
          )}

          {isProcessing && (
            <ProcessingIndicator frame={frame} />
          )}

          {isRewritten && (
            <div
              style={{
                fontSize: '19px',
                color: tokens.colors.textStrong,
                lineHeight: 1.4,
                fontWeight: 600,
                whiteSpace: 'pre-wrap'
              }}
            >
              {currentPolishedText}
              {showCaret && (
                <span
                  style={{
                    display: 'inline-block',
                    width: '2px',
                    height: '19px',
                    background: tokens.colors.accent,
                    marginLeft: '2px',
                    verticalAlign: 'middle',
                    boxShadow: '0 0 8px rgba(95, 200, 184, 0.8)'
                  }}
                />
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function MicWidget({isRecording, isRewritten, frame}: {isRecording: boolean; isRewritten: boolean; frame: number}) {
  const ringPulse = isRecording ? 1 + 0.18 * Math.sin(frame * 0.4) : 1;
  const ringOpacity = isRecording ? 0.7 : 0;
  return (
    <div
      style={{
        width: '44px',
        height: '44px',
        borderRadius: '50%',
        background: isRewritten ? 'rgba(95, 200, 184, 0.1)' : 'rgba(95, 200, 184, 0.25)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        flexShrink: 0
      }}
    >
      {isRecording && (
        <div
          style={{
            position: 'absolute',
            inset: '-4px',
            borderRadius: '50%',
            border: '2px solid rgba(95, 200, 184, 0.4)',
            transform: `scale(${ringPulse})`,
            opacity: ringOpacity
          }}
        />
      )}

      <div
        style={{
          width: '12px',
          height: '18px',
          borderRadius: '6px',
          border: `2.5px solid ${tokens.colors.accent}`,
          position: 'relative',
          boxSizing: 'border-box'
        }}
      >
        <div
          style={{
            position: 'absolute',
            bottom: '-6px',
            left: '50%',
            width: '14px',
            height: '8px',
            borderBottom: `2.5px solid ${tokens.colors.accent}`,
            borderLeft: `2.5px solid ${tokens.colors.accent}`,
            borderRight: `2.5px solid ${tokens.colors.accent}`,
            borderBottomLeftRadius: '8px',
            borderBottomRightRadius: '8px',
            transform: 'translateX(-50%)',
            boxSizing: 'border-box'
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: '-9px',
            left: '50%',
            width: '2.5px',
            height: '4px',
            background: tokens.colors.accent,
            transform: 'translateX(-50%)'
          }}
        />
      </div>
    </div>
  );
}

function Waveform({isRecording, isRewritten, frame}: {isRecording: boolean; isRewritten: boolean; frame: number}) {
  const bars = 9;
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '3px',
        width: '74px',
        height: '40px',
        justifyContent: 'center',
        flexShrink: 0
      }}
    >
      {Array.from({length: bars}).map((_, i) => {
        const offset = i * 0.45;
        const phase = frame * 0.32;
        const wave =
          Math.sin(phase + offset) * 0.55 +
          Math.sin(phase * 1.9 + offset * 1.7) * 0.3 +
          Math.sin(phase * 3.1 + offset * 0.6) * 0.15;
        const height = isRecording ? Math.abs(wave) * 28 + 5 : 4;
        const color = isRewritten
          ? 'rgba(95, 200, 184, 0.45)'
          : isRecording
          ? tokens.colors.accent
          : 'rgba(95, 200, 184, 0.35)';
        return (
          <div
            key={i}
            style={{
              width: '3.5px',
              height: `${height}px`,
              borderRadius: '2px',
              background: color,
              boxShadow: isRecording ? `0 0 6px rgba(95, 200, 184, 0.4)` : 'none'
            }}
          />
        );
      })}
    </div>
  );
}

function ProcessingIndicator({frame}: {frame: number}) {
  return (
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
        color: tokens.colors.accent
      }}
    >
      <div style={{display: 'flex', gap: '4px'}}>
        <div
          style={{
            width: '6px',
            height: '6px',
            borderRadius: '50%',
            background: tokens.colors.accent,
            transform: `translateY(${Math.sin(frame * 0.4) * 3}px)`
          }}
        />
        <div
          style={{
            width: '6px',
            height: '6px',
            borderRadius: '50%',
            background: tokens.colors.accent,
            transform: `translateY(${Math.sin(frame * 0.4 + 1) * 3}px)`
          }}
        />
        <div
          style={{
            width: '6px',
            height: '6px',
            borderRadius: '50%',
            background: tokens.colors.accent,
            transform: `translateY(${Math.sin(frame * 0.4 + 2) * 3}px)`
          }}
        />
      </div>
      <span>Formatting speech...</span>
    </div>
  );
}
