import type { ElementType, ReactNode } from "react";

type ContainerProps = {
  children: ReactNode;
  as?: ElementType;
  id?: string;
  className?: string;
};

export function Container({ children, as: Tag = "div", id, className = "" }: ContainerProps) {
  return (
    <Tag id={id} className={`mx-auto w-full max-w-420 px-5 sm:px-8 lg:px-10 ${className}`}>
      {children}
    </Tag>
  );
}
