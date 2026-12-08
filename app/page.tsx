import { ServiceCard } from "./components/ServiceCard";
import { servicesData } from "./data/services";
import { CrewCard } from "./components/CrewCard";
import { CrewData } from "./data/crew";
import BentoGrid from "./components/BentoGrid";
import { Reveal } from "./components/Reveal";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-24 px-6 py-12 sm:px-10 sm:py-16 lg:gap-32 lg:px-16 lg:py-20">

      <header className="flex flex-col gap-3">
        <h1 className="text-5xl italic tracking-[0.04em] sm:text-6xl lg:text-7xl">ÉLEVÉ</h1>
        <span className="text-xs uppercase tracking-eyebrow text-caramel">Estética Avançada</span>
      </header>

      <section className="flex flex-col gap-12">
        <BentoGrid />
        <Reveal as="p" className="mx-auto max-w-3xl text-center font-serif text-2xl leading-relaxed text-muted sm:text-3xl">
          Somos uma clínica de estética avançada que trabalha com tratamentos
          faciais e corporais, combinando tecnologia, atendimento
          personalizado e cuidado com a beleza natural.
        </Reveal>
      </section>

      <section className="flex flex-col gap-12">
        <Reveal className="flex flex-col gap-4 border-b border-line pb-8">
          <span className="eyebrow">Experiências e tratamentos</span>
          <h2 className="text-4xl sm:text-5xl">Nossos Serviços</h2>
          <p className="max-w-xl text-sm leading-7 text-muted">
            Tratamentos cuidadosamente selecionados para realçar sua beleza
            natural e proporcionar bem-estar.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {servicesData.map((service, i) => (
            <Reveal key={service.id} delay={(i % 3) * 120}>
              <ServiceCard {...service} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-12">
        <Reveal className="flex flex-col gap-4 border-b border-line pb-8">
          <span className="eyebrow">Excelência e cuidado</span>
          <h2 className="text-4xl sm:text-5xl">Nossa Equipe</h2>
          <p className="max-w-xl text-sm leading-7 text-muted">
            Profissionais dedicados a oferecer uma experiência única,
            com atenção a cada detalhe.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {CrewData.map((item, i) => (
            <Reveal key={item.id} delay={(i % 3) * 120}>
              <CrewCard {...item} />
            </Reveal>
          ))}
        </div>
      </section>

    </main>
  );
}
