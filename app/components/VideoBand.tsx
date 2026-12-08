import { LazyVideo } from "./LazyVideo";
import { Reveal } from "./Reveal";
import { asset } from "../lib/asset";
import { SplitText } from "./SplitText";

export function VideoBand() {
  return (
    <section className="relative flex h-128 items-center justify-center overflow-hidden lg:h-160">
      <LazyVideo src={asset("/video/facial-device.mp4")} className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-caramel/40 mix-blend-multiply" />
      <div className="absolute inset-0 bg-graphite/40" />

      <Reveal className="relative flex max-w-3xl flex-col items-center gap-6 px-6 text-center">
        <span className="text-xs uppercase tracking-eyebrow text-cream/80">Você merece</span>
        <p className="font-serif text-4xl leading-tight text-cream sm:text-5xl lg:text-6xl">
          <SplitText>Sentir-se bem na própria pele <em>não é luxo.</em> É cuidado.</SplitText>
        </p>
      </Reveal>
    </section>
  );
}
