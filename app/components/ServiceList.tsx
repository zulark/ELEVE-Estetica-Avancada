"use client";

import { useState } from "react";

export type Service = {
  id: string;
  title: string;
  description: string;
  duration?: string;
  duration_min?: string;
  duration_max?: string;
  price: string;
  icon: string;
};

function formatDuration({ duration, duration_min, duration_max }: Service) {
  if (duration_min && duration_max) return `${duration_min}–${duration_max} min`;
  if (duration && /^\d+$/.test(duration)) return `${duration} min`;
  return duration ?? "";
}

export function ServiceList({ services }: { services: Service[] }) {
  const [active, setActive] = useState(0);

  return (
    <div className="grid gap-16 lg:grid-cols-[5fr_7fr] lg:gap-24">
      <div className="relative hidden lg:block">
        <div className="sticky top-24">
          <div className="relative mx-auto aspect-3/4 w-full max-w-md">
            <div className="absolute -inset-6 animate-spin-slow rounded-full border border-caramel/25" />
            <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-arch border border-caramel/40" />
            <div className="relative h-full overflow-hidden rounded-arch bg-sand">
              {services.map((service, i) => (
                <img
                  key={service.id}
                  src={service.icon}
                  alt=""
                  className={`absolute inset-0 h-full w-full object-cover transition-all duration-1000 ease-luxe ${
                    i === active ? "scale-100 opacity-100" : "scale-105 opacity-0"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <ol className="border-t border-line">
        {services.map((service, i) => (
          <li
            key={service.id}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            tabIndex={0}
            className="group grid cursor-default grid-cols-[auto_1fr] gap-x-6 border-b border-line py-8 outline-none sm:gap-x-10 lg:py-10"
          >
            <span
              className={`pt-2 font-serif text-sm italic transition-colors duration-500 ease-luxe ${
                i === active ? "text-caramel" : "text-muted/60"
              }`}
            >
              {String(i + 1).padStart(2, "0")}
            </span>

            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                <h3
                  className={`text-3xl transition-transform duration-700 ease-luxe sm:text-4xl ${
                    i === active ? "lg:translate-x-2" : ""
                  }`}
                >
                  {service.title}
                </h3>
                <span className="font-serif text-xl text-caramel">
                  <span className="mr-2 font-sans text-micro uppercase tracking-eyebrow">a partir de</span>
                  {service.price}
                </span>
              </div>

              <div className="flex gap-5">
                <img
                  src={service.icon}
                  alt=""
                  className="aspect-3/4 w-20 shrink-0 rounded-arch object-cover lg:hidden"
                />
                <div className="flex flex-col gap-3">
                  <p className="max-w-lg text-sm leading-7 text-muted">{service.description}</p>
                  <span className="text-xs tracking-wide text-muted/80">{formatDuration(service)}</span>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
