import { ServiceCard } from "./components/ServiceCard";
import { servicesData } from "./data/services";
import { CrewCard } from "./components/CrewCard";
import { CrewData } from "./data/crew";
import { whatsappLink } from "./data/contact";
import BentoGrid from "./components/BentoGrid";
import { Reveal } from "./components/Reveal";
import { Container } from "./components/Container";
import { SectionHeader } from "./components/SectionHeader";
import { Button } from "./components/Button";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col gap-24 py-12 sm:py-16 lg:gap-32 lg:py-20">

      <Container as="header" className="flex flex-col gap-3">
        <h1 className="text-5xl italic tracking-[0.04em] sm:text-6xl lg:text-7xl">ÉLEVÉ</h1>
        <span className="text-xs uppercase tracking-eyebrow text-caramel">Estética Avançada</span>
      </Container>

      <Container as="section" className="flex flex-col gap-12">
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

        <div className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {servicesData.map((service, i) => (
            <Reveal key={service.id} delay={(i % 3) * 120}>
              <ServiceCard {...service} />
            </Reveal>
          ))}
        </div>
      </Container>

      <Container as="section" id="equipe" className="flex flex-col gap-12">
        <SectionHeader
          eyebrow="Excelência e cuidado"
          title="Nossa Equipe"
          description="Profissionais dedicados a oferecer uma experiência única, com atenção a cada detalhe."
        />

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {CrewData.map((item, i) => (
            <Reveal key={item.id} delay={(i % 3) * 120}>
              <CrewCard {...item} />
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
