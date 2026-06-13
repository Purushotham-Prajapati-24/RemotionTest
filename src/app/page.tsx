import {CompositionPreview} from '@/components/composition-preview';
import {compositionConfig, defaultSampleVideoProps} from '@/remotion/compositions';

export default function Home() {
  return (
    <main className="page-shell">
      <section className="workspace">
        <div className="toolbar">
          <div>
            <p className="eyebrow">Remotion test bench</p>
            <h1>Sample video</h1>
          </div>
          <div className="metrics" aria-label="Composition settings">
            <span>{compositionConfig.width}x{compositionConfig.height}</span>
            <span>{compositionConfig.fps} fps</span>
            <span>{Math.round(compositionConfig.durationInFrames / compositionConfig.fps)}s</span>
          </div>
        </div>
        <CompositionPreview inputProps={defaultSampleVideoProps} />
      </section>
    </main>
  );
}
