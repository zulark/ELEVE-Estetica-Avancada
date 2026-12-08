
import { ServiceCard } from "./components/ServiceCard";
import { servicesData } from "./data/services";
import { CrewCard } from "./components/CrewCard";
import { CrewData } from "./data/crew";
import BentoGrid from "./components/BentoGrid";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-1 flex-col items-center bg-[#F8F6F2] font-sans text-[#34332E]">
      <main className="flex w-full max-w-[1600px] flex-1 flex-col gap-24 px-6 py-12 sm:px-10 sm:py-16 lg:gap-32 lg:px-20 lg:py-20">

        <header className="flex max-w-2xl flex-col gap-3">
          <h1 className="font-playfair text-5xl font-medium italic tracking-[0.04em] text-[#38372F] sm:text-6xl lg:text-7xl">
            ÉLEVÉ
          </h1>
          <span className="text-sm font-medium uppercase tracking-[0.35em] text-[#9A8D78]">
            Estética Avançada
          </span>
        </header>

        <section className="flex flex-col gap-12">
          <BentoGrid />

          <div className="mx-auto max-w-3xl text-center">
            <p className="font-cormorant text-2xl leading-relaxed text-[#69665E] sm:text-3xl">
              Somos uma clínica de estética avançada que trabalha com tratamentos
              faciais e corporais, combinando tecnologia, atendimento
              personalizado e cuidado com a beleza natural.
            </p>
          </div>
        </section>

        <section className="flex flex-col gap-12">
          <div className="flex flex-col gap-3 border-b border-[#DED9D0] pb-6">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#A18E72]">
              Experiências e tratamentos
            </span>
            <h2 className="font-cormorant text-4xl font-medium text-[#38372F] sm:text-5xl">
              Nossos Serviços
            </h2>
            <p className="max-w-xl text-md leading-7 text-[#89847B]">
              Tratamentos cuidadosamente selecionados para realçar sua beleza
              natural e proporcionar bem-estar.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {servicesData.map((service) => (
              <ServiceCard key={service.id} {...service} />
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-12">
          <div className="flex flex-col gap-3 border-b border-[#DED9D0] pb-6">
            <span className="text-sm font-semibold uppercase tracking-[0.3em] text-[#A18E72]">
              Excelência e cuidado
            </span>
            <h2 className="font-cormorant text-4xl font-medium text-[#38372F] sm:text-5xl">
              Nossa Equipe
            </h2>
            <p className="max-w-xl text-sm leading-7 text-[#89847B]">
              Profissionais dedicados a oferecer uma experiência única,
              com atenção a cada detalhe.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {CrewData.map((item) => (
              <CrewCard key={item.id} {...item} />
            ))}
          </div>
        </section>

      </main>
    </div>
  );
}
