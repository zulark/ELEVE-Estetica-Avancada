import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { SkinReveal } from "./SkinReveal";
import { asset } from "../lib/asset";
import { SplitText } from "./SplitText";

const steps = [
  { title: "Avaliação", text: "Análise da pele, do histórico e dos seus objetivos." },
  { title: "Higienização e extração", text: "Remoção profunda de impurezas, com técnica e delicadeza." },
  { title: "Renovação", text: "Peeling suave para uniformizar textura e tom, quando indicado." },
  { title: "Hidratação e proteção", text: "Ativos calmantes e orientação de cuidados para casa." },
];

function Step({ index, title, text, align }: { index: number; title: string; text: string; align: "left" | "right" }) {
  return (
    <Reveal
      as="li"
      delay={index * 120}
      className={`flex flex-col gap-2 rounded-b-2xl border-t border-line bg-cream/75 px-4 pt-5 pb-4 backdrop-blur-sm rounded-2xl ${align === "right" ? "lg:items-end lg:text-right" : ""}`}
    >
      <span className="font-serif text-sm text-caramel italic">{String(index + 1).padStart(2, "0")}</span>
      <h3 className="text-xl">{title}</h3>
      <p className="max-w-xs text-sm leading-7 text-muted">{text}</p>
    </Reveal>
  );
}

export function Results() {
  return (
    <section id="resultados" className="relative overflow-hidden py-8">
      <img src={asset("/img/topo-lines.svg")} alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover" />

      <Container className="relative flex flex-col gap-14">
        <Reveal className="mx-auto flex max-w-2xl flex-col items-center gap-5 bg-cream/75 px-5 py-6 text-center backdrop-blur-sm rounded-2xl">
          <span className="eyebrow">Como funciona</span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl">
            <SplitText>Uma pele que <em className="text-caramel">respira</em> de novo</SplitText>
          </h2>
          <p className="max-w-lg text-base leading-8 text-muted">
            Passe o cursor, ou o dedo, sobre o rosto e trate a pele você mesma. Um exemplo do que a limpeza de
            pele com peeling faz por uma pele com acne leve e oleosidade.
          </p>
        </Reveal>

        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <ol className="order-2 flex flex-col gap-10 lg:order-1 lg:col-span-3">
            {steps.slice(0, 2).map((step, i) => (
              <Step key={step.title} index={i} align="right" {...step} />
            ))}
          </ol>

          <Reveal className="order-1 lg:order-2 lg:col-span-6" delay={150}>
            <SkinReveal
              before={asset("/img/result_before.jpg")}
              after={asset("/img/result_after.jpg")}
              alt="Simulação de pele com acne leve"
              className="mx-auto aspect-3/4 w-full max-w-md mask-radial-from-55% mask-radial-to-72%"
            />
          </Reveal>

          <ol className="order-3 flex flex-col gap-10 lg:col-span-3">
            {steps.slice(2).map((step, i) => (
              <Step key={step.title} index={i + 2} align="left" {...step} />
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
