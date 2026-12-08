import { testimonials } from "../data/testimonials";
import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

export function Testimonials() {
  return (
    <Container as="section" id="depoimentos" className="flex flex-col gap-16">
      <SectionHeader
        align="center"
        eyebrow="Depoimentos"
        title={
          <>
            Quem viveu, <em className="text-caramel">sentiu</em>
          </>
        }
      />

      <div className="grid gap-14 md:grid-cols-3 md:gap-10 lg:gap-16">
        {testimonials.map((item, i) => (
          <Reveal as="figure" key={item.name} delay={i * 120} className="flex flex-col gap-6">
            <span aria-hidden className="font-serif text-7xl leading-none text-caramel/40">
              “
            </span>
            <span role="img" aria-label="5 de 5 estrelas" className="-mt-6 text-sm tracking-widest text-caramel">
              ★★★★★
            </span>
            <blockquote className="font-serif text-xl leading-relaxed text-graphite lg:text-2xl">
              {item.text}
            </blockquote>
            <figcaption className="mt-auto flex flex-col gap-1 border-t border-line pt-5">
              <span className="text-sm text-graphite">{item.name}</span>
              <span className="text-micro uppercase tracking-eyebrow text-muted">
                Cliente fictícia · {item.treatment}
              </span>
            </figcaption>
          </Reveal>
        ))}
      </div>
    </Container>
  );
}
