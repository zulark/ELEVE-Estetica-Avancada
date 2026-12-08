import { BlobImage, type BlobShape } from "./BlobImage";

export type CrewProps = {
  id: number;
  name: string;
  role: string;
  description: string;
  icon: string;
};

export function CrewCard({ name, role, description, icon, shape = 1 }: CrewProps & { shape?: BlobShape }) {
  return (
    <article className="group flex flex-col items-center text-center">
      <BlobImage
        src={icon}
        alt={name}
        shape={shape}
        className="aspect-4/5 w-full max-w-sm"
        backdropClassName="translate-x-4 translate-y-5 transition-transform duration-1000 ease-luxe group-hover:translate-x-0 group-hover:translate-y-0"
        imgClassName="object-top transition-transform duration-1400 ease-luxe group-hover:scale-104"
      />

      <div className="mt-10 flex max-w-xs flex-col items-center gap-3">
        <span className="text-micro uppercase tracking-eyebrow text-caramel">{role}</span>
        <h3 className="text-3xl">{name}</h3>
        <p className="text-base leading-7 text-muted">{description}</p>
      </div>
    </article>
  );
}
