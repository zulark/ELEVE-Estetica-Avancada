"use client";

import { useEffect, useState } from "react";
import { navLinks } from "../data/navigation";
import { whatsappLink } from "../data/contact";
import { Container } from "./Container";
import { Button } from "./Button";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = scrolled || open;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-700 ease-luxe ${
          solid ? "border-line bg-cream/85 backdrop-blur-md" : "border-transparent bg-transparent"
        }`}
      >
        <Container
          className={`flex items-center justify-between transition-all duration-700 ease-luxe ${
            solid ? "h-16" : "h-20 lg:h-24"
          }`}
        >
          <a href="#" className="flex items-baseline gap-3" onClick={() => setOpen(false)}>
            <span className="font-serif text-2xl italic tracking-logo lg:text-3xl">ÉLEVÉ</span>
            <span className="hidden text-micro uppercase tracking-eyebrow text-caramel sm:inline">
              Estética Avançada
            </span>
          </a>

          <nav className="hidden items-center gap-10 lg:flex">
            {navLinks.map((link) => (
              <Button key={link.href} variant="link" href={link.href}>
                {link.label}
              </Button>
            ))}
            <Button size="sm" href={whatsappLink()}>
              Agendar
            </Button>
          </nav>

          <button
            type="button"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="relative h-10 w-10 lg:hidden"
          >
            <span
              className={`absolute left-2 h-px w-6 bg-graphite transition-all duration-500 ease-luxe ${
                open ? "top-5 rotate-45" : "top-4"
              }`}
            />
            <span
              className={`absolute left-2 h-px w-6 bg-graphite transition-all duration-500 ease-luxe ${
                open ? "top-5 -rotate-45" : "top-6"
              }`}
            />
          </button>
        </Container>
      </header>

      <div
        id="mobile-menu"
        className={`fixed inset-x-0 top-16 bottom-0 z-40 bg-cream transition-opacity duration-500 ease-luxe lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <Container as="nav" className="flex h-full flex-col justify-between py-12">
          <ul className="flex flex-col gap-6">
            {navLinks.map((link, i) => (
              <li
                key={link.href}
                className={`transition-all duration-700 ease-luxe ${
                  open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                }`}
                style={{ transitionDelay: open ? `${150 + i * 80}ms` : "0ms" }}
              >
                <a href={link.href} onClick={() => setOpen(false)} className="font-serif text-5xl">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <Button arrow href={whatsappLink()} className="w-full">
            Agendar avaliação
          </Button>
        </Container>
      </div>
    </>
  );
}
