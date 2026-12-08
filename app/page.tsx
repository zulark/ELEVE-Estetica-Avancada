import { ServiceList } from "./components/ServiceList";
import { servicesData } from "./data/services";
import { CrewCard } from "./components/CrewCard";
import type { BlobShape } from "./components/BlobImage";
import { CrewData } from "./data/crew";
import { whatsappLink } from "./data/contact";
import { Reveal } from "./components/Reveal";
import { Container } from "./components/Container";
import { SectionHeader } from "./components/SectionHeader";
import { Button } from "./components/Button";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Differentials } from "./components/Differentials";
import { Results } from "./components/Results";
import { VideoBand } from "./components/VideoBand";
import { Testimonials } from "./components/Testimonials";
import { Gallery } from "./components/Gallery";
import { Campaign } from "./components/Campaign";
import { Faq } from "./components/Faq";
import { Contact } from "./components/Contact";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col gap-24 lg:gap-32">
      <Hero />

      <About />

      <Differentials />

      <Container as="section" id="tratamentos" className="flex flex-col gap-12">
        <SectionHeader
          eyebrow="Experiências e tratamentos"
          title="Nossos Serviços"
          description="Tratamentos cuidadosamente selecionados para realçar sua beleza natural e proporcionar bem-estar."
          action={<Button variant="link" arrow href={whatsappLink()}>Agendar avaliação</Button>}
        />

        <ServiceList services={servicesData} />

        <Reveal className="flex flex-col items-start gap-4 rounded-3xl bg-sand/60 px-8 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-10">
          <p className="font-serif text-2xl text-graphite">
            Não sabe por onde começar? <em className="text-caramel">A gente te ajuda.</em>
          </p>
          <Button variant="outline" size="sm" arrow href="#concierge">
            Descobrir meu tratamento
          </Button>
        </Reveal>
      </Container>

      <Results />

      <VideoBand />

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

      <Testimonials />

      <Gallery />

      <Campaign />

      <Faq />

      <Contact />
    </main>
  );
}
