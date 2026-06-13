'use client';

import {useState} from 'react';
import {CompositionPreview} from '@/components/composition-preview';
import {
  compositionConfig,
  wisprFlowDownloadConfig,
  defaultSampleVideoProps,
  defaultWisprFlowDownloadProps
} from '@/remotion/compositions';

export default function Home() {
  const [compositionId, setCompositionId] = useState<'sample-video' | 'wispr-flow-download'>('wispr-flow-download');
  const [platform, setPlatform] = useState<'mac' | 'windows'>('mac');

  const inputProps = compositionId === 'wispr-flow-download'
    ? { ...defaultWisprFlowDownloadProps, platform }
    : defaultSampleVideoProps;

  return (
    <main className="page-shell">
      <section className="workspace">
        <div className="toolbar" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <p className="eyebrow">Remotion test bench</p>
            <h1 style={{ margin: '4px 0 16px', fontSize: '32px' }}>
              {compositionId === 'wispr-flow-download' ? 'Wispr Flow Onboarding Rebuilder' : 'Sample Video'}
            </h1>

            {/* Selection Controls */}
            <div style={{ display: 'flex', gap: '12px', marginBottom: '8px' }}>
              {/* Composition Toggle */}
              <div style={{ background: '#23272a', padding: '4px', borderRadius: '8px', display: 'flex', gap: '4px', border: '1px solid rgba(255,255,255,0.08)' }}>
                <button
                  onClick={() => setCompositionId('wispr-flow-download')}
                  style={{
                    padding: '6px 14px',
                    borderRadius: '6px',
                    fontSize: '13px',
                    fontWeight: 600,
                    border: 'none',
                    background: compositionId === 'wispr-flow-download' ? '#5fc8b8' : 'transparent',
                    color: compositionId === 'wispr-flow-download' ? '#121415' : '#aab2b7',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                  }}
                >
                  Wispr Flow Onboarding
                </button>
                <button
                  onClick={() => setCompositionId('sample-video')}
                  style={{
                    padding: '6px 14px',
                    borderRadius: '6px',
                    fontSize: '13px',
                    fontWeight: 600,
                    border: 'none',
                    background: compositionId === 'sample-video' ? '#5fc8b8' : 'transparent',
                    color: compositionId === 'sample-video' ? '#121415' : '#aab2b7',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                  }}
                >
                  Default Sample
                </button>
              </div>

              {/* Platform Selector (Only for Wispr Flow) */}
              {compositionId === 'wispr-flow-download' && (
                <div style={{ background: '#23272a', padding: '4px', borderRadius: '8px', display: 'flex', gap: '4px', border: '1px solid rgba(255,255,255,0.08)' }}>
                  <button
                    onClick={() => setPlatform('mac')}
                    style={{
                      padding: '6px 14px',
                      borderRadius: '6px',
                      fontSize: '13px',
                      fontWeight: 600,
                      border: 'none',
                      background: platform === 'mac' ? '#5fc8b8' : 'transparent',
                      color: platform === 'mac' ? '#121415' : '#aab2b7',
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                    }}
                  >
                    macOS dmg
                  </button>
                  <button
                    onClick={() => setPlatform('windows')}
                    style={{
                      padding: '6px 14px',
                      borderRadius: '6px',
                      fontSize: '13px',
                      fontWeight: 600,
                      border: 'none',
                      background: platform === 'windows' ? '#5fc8b8' : 'transparent',
                      color: platform === 'windows' ? '#121415' : '#aab2b7',
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                    }}
                  >
                    Windows exe
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="metrics" aria-label="Composition settings">
            <span>
              {compositionId === 'wispr-flow-download' ? wisprFlowDownloadConfig.width : compositionConfig.width}x
              {compositionId === 'wispr-flow-download' ? wisprFlowDownloadConfig.height : compositionConfig.height}
            </span>
            <span>{compositionId === 'wispr-flow-download' ? wisprFlowDownloadConfig.fps : compositionConfig.fps} fps</span>
            <span>
              {Math.round(
                (compositionId === 'wispr-flow-download' ? wisprFlowDownloadConfig.durationInFrames : compositionConfig.durationInFrames) / 
                (compositionId === 'wispr-flow-download' ? wisprFlowDownloadConfig.fps : compositionConfig.fps)
              )}s
            </span>
          </div>
        </div>
        <CompositionPreview selectedCompositionId={compositionId} inputProps={inputProps} />
      </section>
    </main>
  );
}

