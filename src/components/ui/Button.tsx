import { cn } from "@/lib/cn";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary";
};

export default function Button({
  variant = "primary",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center",
        "h-14",
        "px-8",
        "rounded-full",
        "text-base",
        "font-semibold",
        "transition-all duration-300",
        "select-none",

        variant === "primary"
          ? "bg-[var(--gold)] text-black hover:brightness-110"
          : "border border-white/10 bg-white/[0.03] text-white hover:bg-white/5",

        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}