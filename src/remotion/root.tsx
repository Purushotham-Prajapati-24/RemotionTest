import {Composition} from 'remotion';
import {SampleVideo} from './sample-video';
import {compositionConfig, defaultSampleVideoProps} from './compositions';

export function RemotionRoot() {
  return (
    <Composition
      id={compositionConfig.id}
      component={SampleVideo}
      durationInFrames={compositionConfig.durationInFrames}
      fps={compositionConfig.fps}
      width={compositionConfig.width}
      height={compositionConfig.height}
      defaultProps={defaultSampleVideoProps}
    />
  );
}
