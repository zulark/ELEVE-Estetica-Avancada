import type { CSSProperties, ReactNode } from "react";

export type BlobShape = 1 | 2 | 3 | 4;

const shapes: Record<BlobShape, string> = {
  1: "rounded-blob-1",
  2: "rounded-blob-2",
  3: "rounded-blob-3",
  4: "rounded-blob-4",
};

const backdrops = {
  sand: "bg-sand",
  caramel: "bg-caramel/20",
  none: "hidden",
};

type BlobImageProps = {
  src?: string;
  alt?: string;
  shape?: BlobShape;
  backdrop?: keyof typeof backdrops;
  className?: string;
  maskClassName?: string;
  backdropClassName?: string;
  imgClassName?: string;
  style?: CSSProperties;
  children?: ReactNode;
};

export function BlobImage({
  src,
  alt = "",
  shape = 1,
  backdrop = "sand",
  className = "",
  maskClassName = "",
  backdropClassName = "translate-x-5 translate-y-6",
  imgClassName = "",
  style,
  children,
}: BlobImageProps) {
  return (
    <div className={`relative ${className}`}>
      <div
        aria-hidden
        className={`absolute inset-0 animate-morph ${backdrops[backdrop]} ${backdropClassName}`}
      />
      <div
        className={`relative h-full w-full overflow-hidden bg-sand ${shapes[shape]} ${maskClassName}`}
        style={style}
      >
        {children ?? <img src={src} alt={alt} className={`h-full w-full object-cover ${imgClassName}`} />}
      </div>
    </div>
  );
}
