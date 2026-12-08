const letters = ["É", "L", "E", "V", "É"];

export function Intro() {
  return (
    <div
      id="intro"
      aria-hidden
      style={{ animationDelay: "1.3s" }}
      className="fixed inset-0 z-100 flex animate-curtain flex-col items-center justify-center gap-6 bg-graphite"
    >
      <span className="flex overflow-hidden pb-2 font-serif text-6xl tracking-logo text-cream italic sm:text-7xl">
        {letters.map((letter, i) => (
          <span key={i} className="inline-block animate-intro-letter" style={{ animationDelay: `${i * 90}ms` }}>
            {letter}
          </span>
        ))}
      </span>
      <span className="h-px w-24 origin-left animate-intro-line bg-caramel" style={{ animationDelay: "500ms" }} />
      <span className="animate-rise text-micro uppercase tracking-eyebrow text-sand/70" style={{ animationDelay: "600ms" }}>
        Estética Avançada
      </span>
    </div>
  );
}
