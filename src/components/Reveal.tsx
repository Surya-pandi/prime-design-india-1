import { ReactNode, ElementType, CSSProperties } from "react";

interface RevealProps {
  as?: ElementType;
  type?: "up" | "left" | "right" | "card" | "scale";
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}

export default function Reveal({
  as: Tag = "div",
  type = "up",
  className = "",
  style,
  children,
}: RevealProps) {
  return (
    <Tag className={`reveal-${type} ${className}`.trim()} style={style}>
      {children}
    </Tag>
  );
}
