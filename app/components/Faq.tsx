import { faq } from "../data/faq";
import { whatsappLink } from "../data/contact";
import { Button } from "./Button";
import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { SplitText } from "./SplitText";

export function Faq() {
  return (
    <Container as="section" id="faq" className="grid gap-12 lg:grid-cols-12 lg:gap-16">
      <Reveal className="flex flex-col gap-6 lg:sticky lg:top-32 lg:col-span-4 lg:self-start">
        <span className="eyebrow">Dúvidas frequentes</span>
        <h2 className="text-4xl sm:text-5xl">
          <SplitText>Antes de <em className="text-caramel">você vir</em></SplitText>
        </h2>
        <p className="max-w-sm text-base leading-7 text-muted">
          Reunimos o que mais nos perguntam. Se a sua dúvida não estiver aqui, é só chamar.
        </p>
        <div>
          <Button variant="link" arrow href={whatsappLink("Olá! Tenho uma dúvida sobre os tratamentos.")}>
            Falar com a equipe
          </Button>
        </div>
      </Reveal>

      <div className="border-t border-line lg:col-span-7 lg:col-start-6">
        {faq.map((item, i) => (
          <Reveal key={item.question} delay={i * 80}>
            <details className="group border-b border-line" name="faq">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-7">
                <span className="flex items-baseline gap-5">
                  <span className="font-serif text-sm text-caramel italic">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-serif text-xl text-graphite transition-colors duration-500 ease-luxe group-hover:text-caramel sm:text-2xl">
                    {item.question}
                  </span>
                </span>
                <span
                  aria-hidden
                  className="relative h-8 w-8 shrink-0 rounded-full border border-line transition-all duration-500 ease-luxe group-open:rotate-45 group-open:border-caramel group-open:bg-caramel"
                >
                  <span className="absolute top-1/2 left-1/2 h-px w-3 -translate-1/2 bg-graphite transition-colors duration-500 group-open:bg-cream" />
                  <span className="absolute top-1/2 left-1/2 h-3 w-px -translate-1/2 bg-graphite transition-colors duration-500 group-open:bg-cream" />
                </span>
              </summary>
              <p className="max-w-xl pb-8 pl-10 text-base leading-8 text-muted">{item.answer}</p>
            </details>
          </Reveal>
        ))}
      </div>
    </Container>
  );
}
