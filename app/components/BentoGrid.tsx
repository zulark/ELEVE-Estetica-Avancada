import { galleryImages, type GalleryImage } from "../data/gallery";
import { Reveal } from "./Reveal";

const spanClasses: Record<NonNullable<GalleryImage["span"]>, string> = {
  default: "",
  wide: "col-span-2",
  big: "col-span-2 row-span-2",
};

export default function BentoGrid() {
  return (
    <div className="grid grid-flow-dense auto-rows-35 grid-cols-2 gap-3 sm:auto-rows-45 lg:auto-rows-55 lg:grid-cols-4 lg:gap-4">
      {galleryImages.map((img, i) => (
        <Reveal
          key={img.src}
          delay={(i % 4) * 100}
          className={`group relative overflow-hidden rounded-3xl bg-sand ${spanClasses[img.span ?? "default"]}`}
        >
          <img
            src={img.src}
            alt={img.alt}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-1400 ease-luxe group-hover:scale-104"
          />
          <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-graphite/15 via-transparent to-transparent" />
        </Reveal>
      ))}
    </div>
  );
}
