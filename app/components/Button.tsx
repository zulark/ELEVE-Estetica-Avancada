import type { ComponentProps } from "react";

type Variant = "primary" | "outline" | "link";

type ButtonProps = ComponentProps<"a"> & {
  variant?: Variant;
  arrow?: boolean;
};

const base =
  "group inline-flex items-center justify-center gap-3 text-xs font-medium uppercase tracking-[0.2em] transition-colors duration-500 ease-luxe";

const variants: Record<Variant, string> = {
  primary: "rounded-full bg-caramel px-8 py-4 text-cream hover:bg-caramel-dark",
  outline: "rounded-full border border-graphite/20 px-8 py-4 text-graphite hover:border-caramel hover:text-caramel",
  link: "relative pb-1 text-graphite after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-caramel after:transition-transform after:duration-500 after:ease-luxe hover:text-caramel hover:after:scale-x-100",
};

export function Button({ variant = "primary", arrow = false, className = "", children, ...props }: ButtonProps) {
  const external = props.href?.startsWith("http");

  return (
    <a
      className={`${base} ${variants[variant]} ${className}`}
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
