"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { steps, type Option } from "../data/concierge";
import { servicesData } from "../data/services";
import { whatsappLink } from "../data/contact";
import { asset } from "../lib/asset";
import { formatDuration } from "./ServiceList";

type Message = { from: "bot" | "user"; text: string };

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export function Concierge() {
  const [open, setOpen] = useState(false);
  const [hint, setHint] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [options, setOptions] = useState<Option[]>([]);
  const [typing, setTyping] = useState(false);
  const [result, setResult] = useState<{ service: string; firstTime: boolean } | null>(null);
  const serviceRef = useRef<string | undefined>(undefined);
  const startedRef = useRef(false);
  const runRef = useRef(0);
  const logRef = useRef<HTMLDivElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const say = useCallback(async (texts: string[], run: number) => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    for (const text of texts) {
      if (run !== runRef.current) return false;
      setTyping(true);
      await sleep(reduce ? 0 : Math.min(1400, 500 + text.length * 14));
      if (run !== runRef.current) return false;
      setTyping(false);
      setMessages((list) => [...list, { from: "bot", text }]);
      await sleep(reduce ? 0 : 250);
    }
    return true;
  }, []);

  const playStep = useCallback(
    async (id: string) => {
      const run = runRef.current;
      setOptions([]);
      const step = steps[id];
      if (await say(step.messages, run)) setOptions(step.options);
    },
    [say],
  );

  const restart = useCallback(() => {
    runRef.current++;
    serviceRef.current = undefined;
    setMessages([]);
    setOptions([]);
    setTyping(false);
    setResult(null);
    playStep("start");
  }, [playStep]);

  const choose = async (option: Option) => {
    setOptions([]);
    setMessages((list) => [...list, { from: "user", text: option.label }]);
    if (option.service) serviceRef.current = option.service;

    if (option.next !== "result") {
      await sleep(300);
      playStep(option.next ?? "start");
      return;
    }

    const run = runRef.current;
    const firstTime = option.label.includes("primeira");
    const service = servicesData.find((item) => item.id === serviceRef.current);
    const lines = service
      ? [
          `Pelo que você me contou, eu começaria por ${service.title}.`,
          firstTime
            ? "E como seria a sua primeira vez, a avaliação inicial é por nossa conta."
            : "Antes de começar, a equipe confirma na avaliação se esse é mesmo o melhor caminho para você.",
        ]
      : [
          "Sem problema, é para isso que existe a avaliação.",
          "A nossa equipe analisa a sua pele com calma e monta um plano só seu. E a primeira avaliação é gratuita.",
        ];
    await sleep(300);
    if (await say(lines, run)) setResult({ service: serviceRef.current ?? "avaliacao", firstTime });
  };

  const show = useCallback(() => {
    setOpen(true);
    setHint(false);
    if (!startedRef.current) {
      startedRef.current = true;
      playStep("start");
    }
  }, [playStep]);

  const hide = () => {
    setOpen(false);
    launcherRef.current?.focus();
  };

  useEffect(() => {
    const fromHash = () => {
      if (window.location.hash !== "#concierge") return;
      history.replaceState(null, "", window.location.pathname + window.location.search);
      show();
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);

    const on = setTimeout(() => setHint(true), 4000);
    const off = setTimeout(() => setHint(false), 11000);
    return () => {
      window.removeEventListener("hashchange", fromHash);
      clearTimeout(on);
      clearTimeout(off);
    };
  }, [show]);

  useEffect(() => {
    if (!open) return;
    panelRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") hide();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing, options, result]);

  const recommended = result && servicesData.find((item) => item.id === result.service);
  const message = recommended
    ? `Olá! Fiz o quiz no site e me indicaram ${recommended.title}.${result.firstTime ? " Seria a minha primeira vez." : ""} Gostaria de agendar uma avaliação.`
    : "Olá! Fiz o quiz no site e gostaria de agendar a minha avaliação gratuita.";

  return (
    <>
      <div className="fixed right-5 bottom-23 z-30 flex items-center gap-3 sm:right-8 sm:bottom-26">
        <span
          className={`pointer-events-none hidden rounded-full bg-ivory px-4 py-2 text-xs tracking-wide text-graphite shadow-sm ring-1 ring-line transition-all duration-700 ease-luxe sm:block ${
            hint && !open ? "translate-x-0 opacity-100" : "translate-x-2 opacity-0"
          }`}
        >
          Qual tratamento é para mim?
        </span>
        <button
          ref={launcherRef}
          type="button"
          onClick={show}
          aria-label="Abrir concierge: descubra seu tratamento"
          aria-expanded={open}
          aria-controls="concierge"
          style={{ animationDelay: "calc(var(--intro-offset) + 1.7s)" }}
          className="flex h-14 w-14 animate-rise items-center justify-center rounded-full bg-ivory text-caramel shadow-lg ring-1 shadow-graphite/10 ring-line transition-colors duration-500 ease-luxe hover:bg-sand"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden className="h-6 w-6">
            <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 4v-4H6.5A2.5 2.5 0 0 1 4 13.5z" />
            <path d="M12 6.8l.9 1.9 2 .3-1.45 1.4.35 2-1.8-.95-1.8.95.35-2L9.1 9l2-.3z" />
          </svg>
        </button>
      </div>

      <div
        id="concierge"
        ref={panelRef}
        role="dialog"
        aria-modal="false"
        aria-label="Concierge ÉLEVÉ"
        tabIndex={-1}
        className={`fixed inset-0 z-50 flex origin-bottom-right flex-col bg-cream outline-none transition-all duration-500 ease-luxe sm:inset-auto sm:right-8 sm:bottom-8 sm:h-160 sm:max-h-11/12 sm:w-100 sm:overflow-hidden sm:rounded-3xl sm:shadow-2xl sm:ring-1 sm:shadow-graphite/15 sm:ring-line ${
          open ? "visible scale-100 opacity-100" : "invisible translate-y-4 scale-95 opacity-0"
        }`}
      >
        <header className="flex items-center gap-4 border-b border-line bg-ivory px-6 py-5">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-blob-2 bg-caramel font-serif text-lg text-cream italic">
            É
          </span>
          <div className="flex min-w-0 flex-1 flex-col">
            <span className="truncate font-serif text-lg text-graphite">Concierge ÉLEVÉ</span>
            <span className="truncate text-micro uppercase tracking-eyebrow text-muted">Assistente virtual</span>
          </div>
          <button
            type="button"
            onClick={restart}
            aria-label="Recomeçar conversa"
            title="Recomeçar"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-muted transition-colors duration-500 hover:bg-sand hover:text-caramel"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden className="h-4 w-4">
              <path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4.5h4.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            type="button"
            onClick={hide}
            aria-label="Fechar concierge"
            className="relative h-9 w-9 shrink-0 rounded-full transition-colors duration-500 hover:bg-sand"
          >
            <span className="absolute top-1/2 left-1/2 h-px w-4 -translate-1/2 rotate-45 bg-graphite" />
            <span className="absolute top-1/2 left-1/2 h-px w-4 -translate-1/2 -rotate-45 bg-graphite" />
          </button>
        </header>

        <div ref={logRef} className="flex flex-1 flex-col gap-3 overflow-y-auto px-5 py-6" aria-live="polite">
          {messages.map((item, i) => (
            <p
              key={i}
              className={`max-w-5/6 animate-rise rounded-3xl px-5 py-3 text-sm leading-6 ${
                item.from === "bot"
                  ? "self-start rounded-bl-md bg-ivory text-graphite ring-1 ring-line"
                  : "self-end rounded-br-md bg-caramel text-cream"
              }`}
              style={{ animationDuration: "0.6s" }}
            >
              {item.text}
            </p>
          ))}

          {typing && (
            <span aria-label="Digitando" className="flex gap-1 self-start rounded-3xl rounded-bl-md bg-ivory px-5 py-4 ring-1 ring-line">
              {[0, 150, 300].map((delay) => (
                <span key={delay} className="h-1.5 w-1.5 animate-bounce rounded-full bg-caramel/60" style={{ animationDelay: `${delay}ms` }} />
              ))}
            </span>
          )}

          {result && (
            <div className="mt-2 flex shrink-0 animate-rise flex-col gap-4 overflow-hidden rounded-3xl bg-ivory ring-1 ring-line">
              <img
                src={recommended ? recommended.icon : asset("/img/detail_bottle-shadow.jpg")}
                alt=""
                className="h-40 w-full object-cover"
              />
              <div className="flex flex-col gap-2 px-5 pb-5">
                <span className="text-micro uppercase tracking-eyebrow text-caramel">Indicado para você</span>
                <span className="font-serif text-2xl text-graphite">
                  {recommended ? recommended.title : "Avaliação personalizada"}
                </span>
                <span className="text-sm text-muted">
                  {recommended
                    ? `${formatDuration(recommended)} · a partir de ${recommended.price}`
                    : "Gratuita na primeira visita"}
                </span>
                <a
                  href={whatsappLink(message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-3 inline-flex items-center justify-center gap-3 rounded-full bg-caramel px-6 py-3 text-xs font-medium uppercase tracking-button text-cream transition-colors duration-500 ease-luxe hover:bg-caramel-dark"
                >
                  Agendar pelo WhatsApp
                  <span aria-hidden className="transition-transform duration-500 ease-luxe group-hover:translate-x-1">
                    →
                  </span>
                </a>
              </div>
            </div>
          )}
        </div>

        <div className={`flex flex-wrap justify-end gap-2 border-t border-line px-5 transition-all duration-500 ${options.length ? "py-5" : "py-0"}`}>
          {options.map((option, i) => (
            <button
              key={option.label}
              type="button"
              onClick={() => choose(option)}
              style={{ animationDelay: `${i * 70}ms`, animationDuration: "0.6s" }}
              className="animate-rise rounded-full border border-caramel/40 px-4 py-2 text-sm text-caramel-dark transition-colors duration-500 ease-luxe hover:border-caramel hover:bg-caramel hover:text-cream"
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
