import type { ReactNode } from "react";
import { Reveal } from "./Reveal";
import { SplitText } from "./SplitText";

type SectionHeaderProps = {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
  action?: ReactNode;
};

export function SectionHeader({ eyebrow, title, description, align = "left", action }: SectionHeaderProps) {
  const centered = align === "center";

  return (
    <Reveal
      className={`flex flex-col gap-6 border-b border-line pb-8 ${
        centered ? "items-center text-center" : "md:flex-row md:items-end md:justify-between"
      }`}
    >
      <div className={`flex flex-col gap-4 ${centered ? "items-center" : ""}`}>
        <span className="eyebrow">{eyebrow}</span>
        <h2 className="text-4xl sm:text-5xl">
          <SplitText>{title}</SplitText>
        </h2>
        {description && <p className="max-w-xl text-base leading-7 text-muted">{description}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </Reveal>
  );
}
