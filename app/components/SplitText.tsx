import { Children, cloneElement, isValidElement, type CSSProperties, type ReactNode } from "react";

export function SplitText({ children }: { children: ReactNode }) {
  let index = 0;

  const split = (node: ReactNode): ReactNode =>
    Children.map(node, (child) => {
      if (typeof child === "string") {
        return child.split(/(\s+)/).map((part, i) =>
          !part.trim() ? (
            part
          ) : (
            <span key={i} className="split-word">
              <span style={{ "--i": index++ } as CSSProperties}>{part}</span>
            </span>
          ),
        );
      }
      if (isValidElement<{ children?: ReactNode }>(child)) {
        return cloneElement(child, undefined, split(child.props.children));
      }
      return child;
    });

  return <>{split(children)}</>;
}
