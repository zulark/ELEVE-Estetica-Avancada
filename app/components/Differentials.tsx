import type { ReactNode } from "react";
import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { SplitText } from "./SplitText";

const icon = "h-8 w-8 stroke-caramel";

const items: { title: string; text: string; icon: ReactNode }[] = [
  {
    title: "Avaliação individual",
    text: "Antes de qualquer procedimento, entendemos sua pele, sua rotina e o que você deseja sentir.",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" strokeWidth="1" className={icon}>
        <circle cx="16" cy="13" r="6" />
        <path d="M6 28c1.5-5 5.5-8 10-8s8.5 3 10 8" />
      </svg>
    ),
  },
  {
    title: "Tecnologia de ponta",
    text: "Equipamentos modernos e protocolos atualizados, escolhidos com critério para cada tratamento.",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" strokeWidth="1" className={icon}>
        <path d="M16 4v6M16 22v6M4 16h6M22 16h6M7.5 7.5l4 4M20.5 20.5l4 4M24.5 7.5l-4 4M11.5 20.5l-4 4" />
        <circle cx="16" cy="16" r="3" />
      </svg>
    ),
  },
  {
    title: "Profissionais qualificadas",
    text: "Uma equipe especializada, que explica cada etapa e acompanha sua evolução de perto.",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" strokeWidth="1" className={icon}>
        <circle cx="16" cy="12" r="7" />
        <path d="M11 18l-2 10 7-3 7 3-2-10" />
      </svg>
    ),
  },
  {
    title: "Um tempo sem pressa",
    text: "Horários agendados e salas individuais, para que este momento seja inteiramente seu.",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" strokeWidth="1" className={icon}>
        <path d="M16 27s-10-6-10-13a5.5 5.5 0 0 1 10-3 5.5 5.5 0 0 1 10 3c0 7-10 13-10 13z" />
      </svg>
    ),
  },
];

export function Differentials() {
  return (
    <section className="bg-ivory py-24 lg:py-32">
      <Container className="flex flex-col gap-16">
        <Reveal className="mx-auto flex max-w-2xl flex-col items-center gap-5 text-center">
          <span className="eyebrow">Por que a ÉLEVÉ</span>
          <h2 className="text-4xl sm:text-5xl">
            <SplitText>O cuidado que você <em className="text-caramel">merece</em></SplitText>
          </h2>
        </Reveal>

        <div className="grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => (
            <Reveal key={item.title} delay={i * 120} className="flex flex-col gap-5 border-t border-line pt-8">
              {item.icon}
              <h3 className="text-2xl">{item.title}</h3>
              <p className="text-sm leading-7 text-muted">{item.text}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
