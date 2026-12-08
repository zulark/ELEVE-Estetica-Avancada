
interface GridImage {
    src: string;
    alt: string;
    span?: 'default' | 'wide' | 'tall' | 'big';
  }
  
  const images: GridImage[] = [
    { src: 'https://placehold.co/800x1000', alt: 'Large square', span: 'big' },
    { src: 'https://placehold.co/640x1000', alt: 'Standard', span: 'default' },
    { src: 'https://placehold.co/200x600', alt: 'Tall vertical', span: 'tall' },
    { src: 'https://placehold.co/500x620', alt: 'Standard', span: 'default' },
    { src: 'https://placehold.co/600x400', alt: 'Wide horizontal', span: 'wide' },
    { src: 'https://placehold.co/400x250', alt: 'Wide horizontal', span: 'wide' },
  ];
  
  const spanClasses = {
    default: '',
    wide: 'col-span-2',
    tall: 'row-span-2',
    big: 'col-span-2 row-span-2',
  };
  
  export default function BentoGrid() {
    return (
      <div className="mx-auto grid w-full max-w-6xl grid-flow-dense grid-cols-2 auto-rows-[140px] gap-2 sm:auto-rows-[180px] sm:gap-3 lg:auto-rows-[220px] lg:gap-4">
        {images.map((img, idx) => (
          <div
            key={idx}
            className={`group relative overflow-hidden rounded-sm bg-[#EAE6DE] ${spanClasses[img.span || 'default']}`}
          >
            <img
              src={img.src}
              alt={img.alt}
              className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#29251F]/10 via-transparent to-white/5 opacity-60" />
          </div>
        ))}
      </div>
    );
  }
  