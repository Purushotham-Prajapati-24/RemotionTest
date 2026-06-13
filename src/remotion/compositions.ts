import type {SampleVideoProps} from './sample-video';

export const compositionConfig = {
  id: 'sample-video',
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 150
} as const;

export const defaultSampleVideoProps: SampleVideoProps = {
  title: 'Next Remotion Lab',
  subtitle: 'Preview in Next.js. Render with Remotion.',
  accentColor: '#e6b450'
};
