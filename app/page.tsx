import { ServiceCard } from "./components/ServiceCard";
import { servicesData } from "./data/services";
import { CrewCard } from "./components/CrewCard";
import { CrewData } from "./data/crew";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-center bg-background text-foreground font-sans">
      <main className="flex w-full max-w-5xl flex-1 flex-col gap-16 px-6 py-20 sm:px-12">
        <header className="flex max-w-2xl flex-col gap-4">
          <h1 className="font-main text-4xl font-semibold tracking-tight sm:text-5xl">
            ÉLEVÉ Estética Avançada
          </h1>
          <p className="text-base leading-relaxed opacity-85">
            Somos uma clínica de estética avançada que trabalha com tratamentos
            faciais e corporais, combinando tecnologia, atendimento
            personalizado e cuidado com a beleza natural.
          </p>
        </header>

        <section className="flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <h2 className="font-main text-3xl font-semibold">Serviços</h2>
            <p className="max-w-xl text-sm opacity-75">
              Estes são os principais tratamentos que oferecemos.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-6 md:grid-cols-2">
            {servicesData.map((service) => (
              <ServiceCard key={service.id} {...service} />
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-main text-3xl font-semibold">Nossa Equipe</h2>

          <div className="grid grid-cols-3 gap3 sm:grid-cols-1">
            {CrewData.map((item) => (
              <CrewCard key={item.id} {...item} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
