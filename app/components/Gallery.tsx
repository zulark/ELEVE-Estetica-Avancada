import { amenities } from "../data/gallery";
import BentoGrid from "./BentoGrid";
import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

export function Gallery() {
  return (
    <Container as="section" id="estrutura" className="flex flex-col gap-12">
      <SectionHeader
        eyebrow="Nossa estrutura"
        title={
          <>
            Um espaço feito para <em className="text-caramel">acolher</em>
          </>
        }
        description="Cada detalhe foi pensado para que você se sinta bem desde o momento em que chega."
      />

      <BentoGrid />

      <ul className="grid gap-x-10 gap-y-4 pt-4 sm:grid-cols-2 lg:grid-cols-3">
        {amenities.map((item, i) => (
          <Reveal as="li" key={item} delay={(i % 3) * 100} className="flex items-center gap-4 text-sm text-muted">
            <span aria-hidden className="h-px w-6 shrink-0 bg-caramel/60" />
            {item}
          </Reveal>
        ))}
      </ul>
    </Container>
  );
}
