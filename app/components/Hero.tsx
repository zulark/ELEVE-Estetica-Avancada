import { whatsappLink } from "../data/contact";
import { Container } from "./Container";
import { Button } from "./Button";
import { BlobImage } from "./BlobImage";
import { asset } from "../lib/asset";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 pb-16 lg:pt-36 lg:pb-24">
      <Container className="grid items-center gap-16 lg:grid-cols-11 lg:gap-20">
        <div className="flex flex-col gap-8 lg:col-span-6">
          <span className="eyebrow animate-rise" style={{ animationDelay: "calc(var(--intro-offset) + 200ms)" }}>
            Batel · Curitiba
          </span>

          <h1 className="animate-rise text-5xl leading-none sm:text-6xl lg:text-7xl xl:text-8xl" style={{ animationDelay: "calc(var(--intro-offset) + 350ms)" }}>
            Realce sua <em className="text-caramel">beleza natural.</em>
          </h1>

          <p className="max-w-md animate-rise text-base leading-8 text-muted lg:text-lg" style={{ animationDelay: "calc(var(--intro-offset) + 500ms)" }}>
            Cuidado, tecnologia e sofisticação em cada detalhe. Tratamentos faciais e corporais pensados
            para você, a partir de uma avaliação individual.
          </p>

          <div className="flex animate-rise flex-wrap items-center gap-x-10 gap-y-6" style={{ animationDelay: "calc(var(--intro-offset) + 650ms)" }}>
            <Button arrow href={whatsappLink()}>
              Agendar avaliação
            </Button>
            <Button variant="link" href="#tratamentos">
              Conhecer tratamentos
            </Button>
          </div>

          <dl className="mt-6 flex animate-rise gap-10 border-t border-line pt-8 sm:gap-14" style={{ animationDelay: "calc(var(--intro-offset) + 800ms)" }}>
            {[
              ["2019", "desde"],
              ["6", "tratamentos"],
              ["8+", "anos de experiência"],
            ].map(([value, label]) => (
              <div key={label} className="flex flex-col gap-1">
                <dt className="order-2 text-micro uppercase tracking-eyebrow text-muted">{label}</dt>
                <dd className="font-serif text-3xl text-graphite">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-sm lg:col-span-5 lg:mr-0 lg:max-w-md">
          <BlobImage
            src={asset("/img/header_2.jpg")}
            alt="Sala de atendimento da ÉLEVÉ, com arcos iluminados e tons neutros"
            shape={1}
            className="aspect-4/5"
            maskClassName="animate-unveil"
            style={{ animationDelay: "calc(var(--intro-offset) + 100ms)" }}
          />

          <div
            className="absolute -bottom-8 -left-6 w-32 animate-rise sm:-left-14 sm:w-44"
            style={{ animationDelay: "calc(var(--intro-offset) + 1100ms)" }}
          >
            <BlobImage
              src={asset("/img/texture_silk.jpg")}
              shape={3}
              backdrop="caramel"
              backdropClassName="-translate-x-3 translate-y-3"
              className="aspect-square"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
