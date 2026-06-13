'use client';

import {Player} from '@remotion/player';
import {SampleVideo, type SampleVideoProps} from '@/remotion/sample-video';
import {WisprFlowDownload} from '@/remotion/compositions/WisprFlowDownload';
import {
  compositionConfig,
  wisprFlowDownloadConfig,
  type WisprFlowDownloadProps
} from '@/remotion/compositions';

type CompositionPreviewProps = {
  selectedCompositionId: 'sample-video' | 'wispr-flow-download';
  inputProps: SampleVideoProps | WisprFlowDownloadProps;
};

export function CompositionPreview({selectedCompositionId, inputProps}: CompositionPreviewProps) {
  const isWisprFlow = selectedCompositionId === 'wispr-flow-download';
  const currentComponent = isWisprFlow ? WisprFlowDownload : SampleVideo;
  const config = isWisprFlow ? wisprFlowDownloadConfig : compositionConfig;

  return (
    <div className="preview-grid">
      <div className="player-frame">
        <Player
          component={currentComponent as any}
          inputProps={inputProps}
          durationInFrames={config.durationInFrames}
          fps={config.fps}
          compositionWidth={config.width}
          compositionHeight={config.height}
          controls
          loop
          style={{width: '100%', borderRadius: '8px', overflow: 'hidden'}}
        />
      </div>
      <aside className="side-panel">
        <h2>Render target</h2>
        <dl>
          <div>
            <dt>Composition ID</dt>
            <dd>{config.id}</dd>
          </div>
          <div>
            <dt>Duration</dt>
            <dd>{config.durationInFrames} frames ({Math.round(config.durationInFrames / config.fps)}s)</dd>
          </div>
          <div>
            <dt>Output command</dt>
            <dd className="command" style={{ fontSize: '11px', whiteSpace: 'nowrap' }}>
              {isWisprFlow 
                ? `npx remotion render src/remotion/index.ts ${config.id} out/wispr-flow-${(inputProps as WisprFlowDownloadProps).platform}.mp4 --props='{"platform":"${(inputProps as WisprFlowDownloadProps).platform}"}'`
                : 'npm run remotion:render'
              }
            </dd>
          </div>
          <div>
            <dt>Studio command</dt>
            <dd className="command">npm run remotion:studio</dd>
          </div>
        </dl>
      </aside>
    </div>
  );
}

