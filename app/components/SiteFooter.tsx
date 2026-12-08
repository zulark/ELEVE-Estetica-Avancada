import { contact, openingHours, whatsappLink } from "../data/contact";
import { navLinks } from "../data/navigation";
import { Container } from "./Container";

const heading = "text-micro uppercase tracking-eyebrow text-caramel-dark";
const link = "text-sm text-graphite/80 transition-colors duration-500 ease-luxe hover:text-caramel";

export function SiteFooter() {
  return (
    <footer className="mt-24 overflow-hidden bg-sand pt-20 lg:mt-32 lg:pt-24">
      <Container className="flex flex-col gap-16">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="flex flex-col gap-5 lg:col-span-4">
            <span className="font-serif text-3xl tracking-logo text-graphite italic">ÉLEVÉ</span>
            <p className="max-w-xs font-serif text-xl leading-relaxed text-graphite/80">
              Sua melhor versão começa com autocuidado.
            </p>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex w-fit items-center gap-2 text-xs font-medium uppercase tracking-button text-caramel-dark"
            >
              Agendar avaliação
              <span aria-hidden className="transition-transform duration-500 ease-luxe group-hover:translate-x-1">
                →
              </span>
            </a>
          </div>

          <nav aria-label="Rodapé" className="flex flex-col gap-4 lg:col-span-2 lg:col-start-6">
            <span className={heading}>Navegue</span>
            <ul className="flex flex-col gap-2">
              {[...navLinks, { href: "#faq", label: "Dúvidas" }].map((item) => (
                <li key={item.href}>
                  <a href={item.href} className={link}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col gap-4 lg:col-span-3">
            <span className={heading}>Visite</span>
            <address className="flex flex-col gap-2 not-italic">
              <span className="text-sm text-graphite/80">
                {contact.address}
                <br />
                {contact.district}
              </span>
              <a href={contact.phoneHref} className={link}>
                {contact.phone}
              </a>
              <a href={`mailto:${contact.email}`} className={link}>
                {contact.email}
              </a>
              <a href={contact.instagramUrl} target="_blank" rel="noopener noreferrer" className={link}>
                {contact.instagram}
              </a>
            </address>
          </div>

          <div className="flex flex-col gap-4 lg:col-span-2">
            <span className={heading}>Horários</span>
            <ul className="flex flex-col gap-2">
              {openingHours.map((item) => (
                <li key={item.days} className="flex flex-col text-sm text-graphite/80">
                  <span>{item.days}</span>
                  <span className="font-serif text-caramel-dark italic">{item.hours}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-graphite/10 pt-8 text-xs leading-6 text-graphite/60 lg:flex-row lg:items-start lg:justify-between lg:gap-16">
          <p className="max-w-2xl">
            A ÉLEVÉ é uma marca fictícia, criada para um projeto de portfólio. Clínica, profissionais, depoimentos,
            preços, endereço e contatos são apenas demonstrativos.
          </p>
          <p className="shrink-0">
            © {new Date().getFullYear()} ÉLEVÉ ·{" "}
            <a
              href="https://github.com/zulark/ELEVE-Estetica-Avancada"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-graphite/30 underline-offset-4 transition-colors duration-500 hover:text-caramel"
            >
              código no GitHub
            </a>
          </p>
        </div>
      </Container>

      <svg viewBox="0 -40 1000 200" aria-hidden className="mt-8 block w-full">
        <text
          x="500"
          y="170"
          textAnchor="middle"
          className="fill-graphite/10 font-serif italic"
          fontSize="240"
          letterSpacing="4"
        >
          ÉLEVÉ
        </text>
      </svg>
    </footer>
  );
}
