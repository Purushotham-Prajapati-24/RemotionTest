'use client';

import {Player} from '@remotion/player';
import {SampleVideo, type SampleVideoProps} from '@/remotion/sample-video';
import {compositionConfig} from '@/remotion/compositions';

type CompositionPreviewProps = {
  inputProps: SampleVideoProps;
};

export function CompositionPreview({inputProps}: CompositionPreviewProps) {
  return (
    <div className="preview-grid">
      <div className="player-frame">
        <Player
          component={SampleVideo}
          inputProps={inputProps}
          durationInFrames={compositionConfig.durationInFrames}
          fps={compositionConfig.fps}
          compositionWidth={compositionConfig.width}
          compositionHeight={compositionConfig.height}
          controls
          loop
          style={{width: '100%'}}
        />
      </div>
      <aside className="side-panel">
        <h2>Render target</h2>
        <dl>
          <div>
            <dt>Composition ID</dt>
            <dd>{compositionConfig.id}</dd>
          </div>
          <div>
            <dt>Duration</dt>
            <dd>{compositionConfig.durationInFrames} frames</dd>
          </div>
          <div>
            <dt>Output command</dt>
            <dd className="command">npm run remotion:render</dd>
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
