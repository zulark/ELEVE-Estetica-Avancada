export type ServiceProps = {
  id: string;
  title: string;
  description: string;
  duration?: string;
  duration_min?: string;
  duration_max?: string;
  price: string;
  icon: string;
};

export function ServiceCard({ title, description, price, icon, duration, duration_min, duration_max }: ServiceProps) {
  return (
    <article className="group flex flex-col">
      <div className="aspect-4/3 overflow-hidden rounded-sm bg-sand">
        <img
          src={icon}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-[1400ms] ease-luxe group-hover:scale-[1.05]"
        />
      </div>

      <div className="flex flex-1 flex-col pt-6">
        <h3 className="text-2xl">{title}</h3>

        <p className="mt-3 flex-1 text-sm leading-7 text-muted">{description}</p>

        <div className="mt-6 flex items-end justify-between border-t border-line pt-5">
          <span className="text-xs tracking-wide text-muted">
            {duration && `${duration} min`}
            {duration_min && duration_max && `${duration_min}–${duration_max} min`}
          </span>

          <span className="text-right text-caramel">
            <span className="block text-[10px] uppercase tracking-eyebrow">A partir de</span>
            <span className="font-serif text-2xl">{price}</span>
          </span>
        </div>
      </div>
    </article>
  );
}
