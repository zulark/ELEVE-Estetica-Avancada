import { contact, openingHours, whatsappLink } from "../data/contact";
import { ContactForm } from "./ContactForm";
import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { SplitText } from "./SplitText";

const channels = [
  { label: "WhatsApp", value: contact.whatsapp, href: whatsappLink() },
  { label: "Telefone", value: contact.phone, href: contact.phoneHref },
  { label: "E-mail", value: contact.email, href: `mailto:${contact.email}` },
  { label: "Instagram", value: contact.instagram, href: contact.instagramUrl },
];

export function Contact() {
  return (
    <Container as="section" id="contato" className="flex flex-col gap-16">
      <div className="grid gap-16 lg:grid-cols-12">
        <div className="flex flex-col gap-12 lg:col-span-5">
          <Reveal className="flex flex-col gap-6">
            <span className="eyebrow">Contato</span>
            <h2 className="text-4xl sm:text-5xl">
              <SplitText>Vamos marcar o seu <em className="text-caramel">momento?</em></SplitText>
            </h2>
            <p className="max-w-md text-base leading-7 text-muted">
              Escolha o canal que for mais confortável para você. A gente responde com calma e sem robôs.
            </p>
          </Reveal>

          <Reveal as="dl" delay={100} className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
            {channels.map((item) => (
              <div key={item.label} className="flex flex-col gap-1 border-t border-line pt-4">
                <dt className="text-micro uppercase tracking-eyebrow text-muted">{item.label}</dt>
                <dd>
                  <a
                    href={item.href}
                    {...(item.href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                    className="text-base text-graphite transition-colors duration-500 ease-luxe hover:text-caramel"
                  >
                    {item.value}
                  </a>
                </dd>
              </div>
            ))}
          </Reveal>

          <Reveal delay={200} className="flex flex-col gap-4">
            <span className="text-micro uppercase tracking-eyebrow text-muted">Horários</span>
            <ul className="flex flex-col">
              {openingHours.map((item) => (
                <li key={item.days} className="flex items-baseline justify-between border-b border-line py-3 text-sm">
                  <span className="text-graphite">{item.days}</span>
                  <span className="font-serif text-base text-caramel italic">{item.hours}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={150} className="min-w-0 rounded-3xl bg-ivory p-6 ring-1 ring-line sm:p-12 lg:col-span-6 lg:col-start-7">
          <h3 className="mb-2 text-2xl sm:text-3xl">Agende pelo site</h3>
          <p className="mb-10 text-sm leading-7 text-muted">
            Preencha em menos de um minuto. A mensagem chega pronta no nosso WhatsApp.
          </p>
          <ContactForm />
        </Reveal>
      </div>

      <Reveal className="relative h-96 overflow-hidden rounded-3xl bg-sand lg:h-120">
        <iframe
          title={`Mapa: ${contact.address}, ${contact.district}`}
          src={contact.mapEmbed}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          style={{ top: "-9rem", height: "calc(100% + 9rem)" }}
          className="absolute inset-x-0 w-full border-0 grayscale sepia-30 contrast-90"
        />
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-caramel/15 mix-blend-multiply" />

        <div className="absolute bottom-4 left-4 flex max-w-xs flex-col gap-3 rounded-2xl bg-cream/95 p-6 shadow-lg shadow-graphite/10 backdrop-blur-sm sm:bottom-8 sm:left-8">
          <span className="font-serif text-2xl text-graphite italic">ÉLEVÉ</span>
          <p className="text-sm leading-6 text-muted">
            {contact.address}
            <br />
            {contact.district}
          </p>
          <a
            href={contact.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 text-xs font-medium uppercase tracking-button text-caramel"
          >
            Como chegar
            <span aria-hidden className="transition-transform duration-500 ease-luxe group-hover:translate-x-1">
              →
            </span>
          </a>
        </div>
      </Reveal>
    </Container>
  );
}
