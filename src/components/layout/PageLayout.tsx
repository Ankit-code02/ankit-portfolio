import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

export default function PageLayout({ children }: Props) {
  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--text-primary)]">
      {children}
    </main>
  );
}