import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { BlobImage } from "./BlobImage";
import { LazyVideo } from "./LazyVideo";
import { asset } from "../lib/asset";
import { SplitText } from "./SplitText";

export function About() {
  return (
    <Container as="section" id="sobre" className="grid items-center overflow-x-clip gap-20 lg:grid-cols-12 lg:gap-16">
      <div className="relative mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none">
        <BlobImage shape={4} className="aspect-4/5">
          <LazyVideo src={asset("/video/facial-mask.mp4")} className="h-full w-full object-cover" />
        </BlobImage>

        <Reveal className="absolute -right-4 -bottom-10 w-36 sm:-right-10 sm:w-48" delay={200}>
          <BlobImage
            src={asset("/img/detail_serum-stone.jpg")}
            shape={2}
            backdrop="caramel"
            backdropClassName="translate-x-3 -translate-y-3"
            className="aspect-square"
          />
        </Reveal>
      </div>

      <div className="flex flex-col gap-8 lg:col-span-6 lg:col-start-7">
        <Reveal as="span" className="eyebrow">
          Sobre a ÉLEVÉ
        </Reveal>

        <Reveal as="h2" className="text-4xl sm:text-5xl lg:text-6xl" delay={100}>
          <SplitText>Mais que estética: um tempo que é <em className="text-caramel">só seu.</em></SplitText>
        </Reveal>

        <Reveal className="flex max-w-xl flex-col gap-5 text-base leading-8 text-muted" delay={200}>
          <p>
            Cuidar de si não é vaidade, nem luxo. É uma forma de respeito com a mulher que você é e com tudo o
            que você carrega no dia a dia. Você merece um espaço onde possa desacelerar, ser ouvida e sair se
            sentindo bem na própria pele.
          </p>
          <p>
            Desde 2019, no Batel, a ÉLEVÉ une tecnologia, profissionais qualificadas e um atendimento sem pressa.
            Cada protocolo começa com uma avaliação individual, porque nenhuma pele, e nenhuma história, é igual
            à outra.
          </p>
        </Reveal>

        <Reveal className="flex items-center gap-5 border-t border-line pt-8" delay={300}>
          <span className="font-serif text-3xl italic text-caramel">Mariana Costa</span>
          <span className="text-micro uppercase tracking-eyebrow text-muted">Fundadora</span>
        </Reveal>
      </div>
    </Container>
  );
}
