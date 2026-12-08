import { ServiceList } from "./components/ServiceList";
import { servicesData } from "./data/services";
import { CrewCard } from "./components/CrewCard";
import type { BlobShape } from "./components/BlobImage";
import { CrewData } from "./data/crew";
import { whatsappLink } from "./data/contact";
import BentoGrid from "./components/BentoGrid";
import { Reveal } from "./components/Reveal";
import { Container } from "./components/Container";
import { SectionHeader } from "./components/SectionHeader";
import { Button } from "./components/Button";
import { Hero } from "./components/Hero";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col gap-24 pb-24 lg:gap-32 lg:pb-32">
      <Hero />

      <Container as="section" id="sobre" className="flex flex-col gap-12">
        <BentoGrid />
        <Reveal as="p" className="mx-auto max-w-3xl text-center font-serif text-2xl leading-relaxed text-muted sm:text-3xl">
          Somos uma clínica de estética avançada que trabalha com tratamentos
          faciais e corporais, combinando tecnologia, atendimento
          personalizado e cuidado com a beleza natural.
        </Reveal>
      </Container>

      <Container as="section" id="tratamentos" className="flex flex-col gap-12">
        <SectionHeader
          eyebrow="Experiências e tratamentos"
          title="Nossos Serviços"
          description="Tratamentos cuidadosamente selecionados para realçar sua beleza natural e proporcionar bem-estar."
          action={<Button variant="link" arrow href={whatsappLink()}>Agendar avaliação</Button>}
        />

        <ServiceList services={servicesData} />
      </Container>

      <Container as="section" id="equipe" className="flex flex-col gap-12">
        <SectionHeader
          eyebrow="Excelência e cuidado"
          title="Nossa Equipe"
          description="Profissionais dedicados a oferecer uma experiência única, com atenção a cada detalhe."
        />

        <div className="grid grid-cols-1 gap-x-10 gap-y-20 sm:grid-cols-2 lg:grid-cols-3">
          {CrewData.map((item, i) => (
            <Reveal key={item.id} delay={(i % 3) * 120} className={i % 3 === 1 ? "lg:mt-24" : ""}>
              <CrewCard {...item} shape={((i % 4) + 1) as BlobShape} />
            </Reveal>
          ))}
        </div>

        <Reveal className="flex justify-center pt-4">
          <Button arrow href={whatsappLink()}>Agende com nossa equipe</Button>
        </Reveal>
      </Container>

    </main>
  );
}
