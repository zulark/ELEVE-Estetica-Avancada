export type CrewProps = {
  id: number;
  name: string;
  role: string;
  description: string;
  icon: string;
};

export function CrewCard({ name, role, description, icon }: CrewProps) {
  return (
    <article className="group flex flex-col items-center text-center">
      <div className="relative w-full max-w-sm">
        <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-arch border border-caramel/40 transition-transform duration-1000 ease-luxe group-hover:translate-x-0 group-hover:translate-y-0" />
        <div className="relative aspect-3/4 overflow-hidden rounded-arch bg-sand">
          <img
            src={icon}
            alt={name}
            className="h-full w-full object-cover object-top transition-transform duration-1400 ease-luxe group-hover:scale-104"
          />
        </div>
      </div>

      <div className="mt-10 flex max-w-xs flex-col items-center gap-3">
        <span className="text-micro uppercase tracking-eyebrow text-caramel">{role}</span>
        <h3 className="text-3xl">{name}</h3>
        <p className="text-sm leading-7 text-muted">{description}</p>
      </div>
    </article>
  );
}
