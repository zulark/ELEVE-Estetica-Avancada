"use client";

import { useState, useSyncExternalStore, type FormEvent } from "react";
import { whatsappLink } from "../data/contact";
import { servicesData } from "../data/services";

const weekdaySlots = ["09:00", "10:30", "13:00", "14:30", "16:00", "17:30"];
const saturdaySlots = ["09:00", "10:30", "12:00"];

function nextOpenDays(count: number) {
  const days: Date[] = [];
  const day = new Date();
  day.setHours(0, 0, 0, 0);
  while (days.length < count) {
    day.setDate(day.getDate() + 1);
    if (day.getDay() !== 0) days.push(new Date(day));
  }
  return days;
}

const noDays: Date[] = [];
let cachedDays: Date[] | null = null;
const subscribe = () => () => {};
const getDays = () => (cachedDays ??= nextOpenDays(12));
const getServerDays = () => noDays;

const weekday = (date: Date) => date.toLocaleDateString("pt-BR", { weekday: "short" }).replace(".", "");
const fullDate = (date: Date) => date.toLocaleDateString("pt-BR", { weekday: "long", day: "2-digit", month: "2-digit" });

const field =
  "w-full border-b border-line bg-transparent py-3 text-base text-graphite outline-none transition-colors duration-500 ease-luxe placeholder:text-muted/60 focus:border-caramel";

const label = "text-micro uppercase tracking-eyebrow text-muted";

export function ContactForm() {
  const days = useSyncExternalStore(subscribe, getDays, getServerDays);
  const [dayIndex, setDayIndex] = useState(0);
  const [slot, setSlot] = useState<string | null>(null);

  const selected = days[dayIndex];
  const slots = selected?.getDay() === 6 ? saturdaySlots : weekdaySlots;

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const service = String(data.get("service") ?? "");
    const note = String(data.get("message") ?? "").trim();

    const lines = [
      `Olá! Meu nome é ${name}.`,
      service ? `Tenho interesse em: ${service}.` : "Gostaria de agendar uma avaliação.",
      selected && slot ? `Gostaria de agendar para ${fullDate(selected)}, às ${slot}.` : "",
      note && `\n${note}`,
    ].filter(Boolean);

    window.open(whatsappLink(lines.join("\n")), "_blank", "noopener,noreferrer");
  };

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-8">
      <label className="flex flex-col gap-1">
        <span className={label}>Seu nome</span>
        <input name="name" required autoComplete="given-name" placeholder="Como podemos te chamar?" className={field} />
      </label>

      <label className="flex flex-col gap-1">
        <span className={label}>Tratamento de interesse</span>
        <span className="relative">
          <select name="service" defaultValue="" className={`${field} cursor-pointer appearance-none pr-8`}>
            <option value="">Ainda não sei, quero uma avaliação</option>
            {servicesData.map((service) => (
              <option key={service.id} value={service.title}>
                {service.title}
              </option>
            ))}
          </select>
          <span aria-hidden className="pointer-events-none absolute top-1/2 right-1 -translate-y-1/2 text-caramel">
            ↓
          </span>
        </span>
      </label>

      <fieldset className="flex min-w-0 flex-col gap-4">
        <legend className={`${label} mb-4`}>Dia e horário de preferência</legend>
        <div className="-mx-1 flex snap-x gap-2 overflow-x-auto px-1 pb-2">
          {days.length === 0 &&
            Array.from({ length: 6 }, (_, i) => <span key={i} className="h-20 w-16 shrink-0 animate-pulse rounded-2xl bg-sand/60" />)}
          {days.map((date, i) => (
            <button
              key={date.toISOString()}
              type="button"
              aria-pressed={dayIndex === i}
              aria-label={fullDate(date)}
              onClick={() => {
                setDayIndex(i);
                setSlot(null);
              }}
              className={`flex h-20 w-16 shrink-0 snap-start flex-col items-center justify-center gap-1 rounded-2xl border transition-colors duration-500 ease-luxe ${
                dayIndex === i
                  ? "border-caramel bg-caramel text-cream"
                  : "border-line text-graphite hover:border-caramel hover:text-caramel"
              }`}
            >
              <span className="text-micro uppercase tracking-eyebrow opacity-70">{weekday(date)}</span>
              <span className="font-serif text-2xl">{date.getDate()}</span>
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {slots.map((time) => (
            <button
              key={time}
              type="button"
              aria-pressed={slot === time}
              onClick={() => setSlot(slot === time ? null : time)}
              className={`rounded-full border px-4 py-2 text-xs tracking-wide transition-colors duration-500 ease-luxe ${
                slot === time
                  ? "border-caramel bg-caramel text-cream"
                  : "border-line text-graphite hover:border-caramel hover:text-caramel"
              }`}
            >
              {time}
            </button>
          ))}
        </div>
        <span className="text-xs text-muted">
          {selected && slot
            ? `Sugestão: ${fullDate(selected)}, às ${slot}. A equipe confirma a disponibilidade.`
            : "Opcional. A equipe confirma a disponibilidade pelo WhatsApp."}
        </span>
      </fieldset>

      <label className="flex flex-col gap-1">
        <span className={label}>Mensagem (opcional)</span>
        <textarea name="message" rows={3} placeholder="Conte um pouco do que você procura" className={`${field} resize-none`} />
      </label>

      <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          className="group inline-flex items-center justify-center gap-3 rounded-full bg-caramel px-8 py-4 text-xs font-medium uppercase tracking-button text-cream transition-colors duration-500 ease-luxe hover:bg-caramel-dark"
        >
          Enviar pelo WhatsApp
          <span aria-hidden className="transition-transform duration-500 ease-luxe group-hover:translate-x-1">
            →
          </span>
        </button>
        <span className="text-xs text-muted">Abre o WhatsApp com a mensagem pronta.</span>
      </div>
    </form>
  );
}
