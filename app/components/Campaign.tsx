import { whatsappLink } from "../data/contact";
import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { BlobImage } from "./BlobImage";
import { Button } from "./Button";
import { asset } from "../lib/asset";
import { SplitText } from "./SplitText";

export function Campaign() {
  return (
    <section className="relative overflow-hidden bg-graphite py-24 text-cream lg:py-32">
      <Container className="grid items-center gap-16 lg:grid-cols-12">
        <div className="flex flex-col gap-8 lg:col-span-7">
          <Reveal as="span" className="eyebrow">
            Condição especial de primeira visita
          </Reveal>

          <Reveal as="h2" delay={100} className="text-4xl text-cream sm:text-5xl lg:text-6xl">
            <SplitText>Seu momento de autocuidado <em className="text-sand">começa aqui.</em></SplitText>
          </Reveal>

          <Reveal as="p" delay={200} className="max-w-lg text-base leading-8 text-cream/70">
            Você merece descobrir o que a sua pele precisa, sem pressa e sem compromisso. Agende sua primeira
            avaliação e conheça nossos tratamentos personalizados.
          </Reveal>

          <Reveal delay={300} className="flex flex-col gap-6 border-t border-cream/15 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <span className="font-serif text-4xl text-sand italic">Avaliação gratuita</span>
            <Button arrow href={whatsappLink("Olá! Gostaria de agendar minha avaliação gratuita.")}>
              Quero agendar
            </Button>
          </Reveal>

          <p className="text-xs text-cream/40">
            Campanha fictícia para demonstração. Sujeita às condições definidas pela clínica.
          </p>
        </div>

        <Reveal delay={200} className="relative mx-auto w-full max-w-xs lg:col-span-4 lg:col-start-9 lg:max-w-none">
          <BlobImage
            src={asset("/img/detail_bottle-shadow.jpg")}
            shape={2}
            backdrop="caramel"
            backdropClassName="-translate-x-5 translate-y-6"
            className="aspect-4/5"
          />
        </Reveal>
      </Container>
    </section>
  );
}
