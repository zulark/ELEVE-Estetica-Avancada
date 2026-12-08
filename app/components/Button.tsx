import type { ComponentProps } from "react";

type Variant = "primary" | "outline" | "link";
type Size = "sm" | "md";

type ButtonProps = ComponentProps<"a"> & {
  variant?: Variant;
  size?: Size;
  arrow?: boolean;
};

const base =
  "group inline-flex items-center justify-center gap-3 text-xs font-medium uppercase tracking-button transition-colors duration-500 ease-luxe";

const variants: Record<Variant, string> = {
  primary: "rounded-full bg-caramel text-cream hover:bg-caramel-dark",
  outline: "rounded-full border border-graphite/20 text-graphite hover:border-caramel hover:text-caramel",
  link: "relative pb-1 text-graphite after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-caramel after:transition-transform after:duration-500 after:ease-luxe hover:text-caramel hover:after:scale-x-100",
};

const sizes: Record<Size, string> = {
  sm: "px-6 py-3",
  md: "px-8 py-4",
};

export function Button({ variant = "primary", size = "md", arrow = false, className = "", children, ...props }: ButtonProps) {
  const external = props.href?.startsWith("http");
  const padding = variant === "link" ? "" : sizes[size];

  return (
    <a
      className={`${base} ${variants[variant]} ${padding} ${className}`}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      {...props}
    >
      {children}
      {arrow && (
        <span aria-hidden className="transition-transform duration-500 ease-luxe group-hover:translate-x-1">
          →
        </span>
      )}
    </a>
  );
}
