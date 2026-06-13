import {Composition} from 'remotion';
import {SampleVideo} from './sample-video';
import {
  compositionConfig,
  defaultSampleVideoProps,
  wisprFlowDownloadConfig,
  defaultWisprFlowDownloadProps
} from './compositions';
import {WisprFlowDownload} from './compositions/WisprFlowDownload';

export function RemotionRoot() {
  return (
    <>
      <Composition
        id={compositionConfig.id}
        component={SampleVideo}
        durationInFrames={compositionConfig.durationInFrames}
        fps={compositionConfig.fps}
        width={compositionConfig.width}
        height={compositionConfig.height}
        defaultProps={defaultSampleVideoProps}
      />
      <Composition
        id={wisprFlowDownloadConfig.id}
        component={WisprFlowDownload}
        durationInFrames={wisprFlowDownloadConfig.durationInFrames}
        fps={wisprFlowDownloadConfig.fps}
        width={wisprFlowDownloadConfig.width}
        height={wisprFlowDownloadConfig.height}
        defaultProps={defaultWisprFlowDownloadProps}
      />
    </>
  );
}

