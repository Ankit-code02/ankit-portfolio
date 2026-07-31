import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
  className?: string;
}

export default function Container({
  children,
  className = "",
}: Props) {
  return (
    <div
      className={`mx-auto w-full ${className}`}
      style={{
        maxWidth: "var(--page-max-width)",
        paddingInline: "var(--page-padding)",
      }}
    >
      {children}
    </div>
  );
}