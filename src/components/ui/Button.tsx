import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "view-more";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<Variant, string> = {
  primary:
    "bg-forsythia text-noir hover:bg-saffron active:scale-[0.98] shadow-[0_0_0_0_rgba(255,200,1,0)] hover:shadow-[0_0_24px_2px_rgba(255,200,1,0.35)]",
  secondary:
    "bg-transparent text-arctic border border-arctic/30 hover:border-arctic/70 hover:bg-arctic/5",
  ghost: "bg-transparent text-noir hover:bg-noir/5",
  "view-more":
    "bg-transparent text-nocturnal border-b-2 border-forsythia hover:text-saffron px-0 rounded-none",
};

export default function Button({
  variant = "primary",
  children,
  className = "",
  ...rest
}: ButtonProps) {
  const base =
    variant === "view-more"
      ? "inline-flex items-center gap-1.5 font-mono text-sm font-medium pb-1 transition-colors duration-hover ease-out-hover"
      : "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-mono text-sm font-semibold transition-all duration-hover ease-out-hover";

  return (
    <button className={`${base} ${VARIANT_CLASSES[variant]} ${className}`} {...rest}>
      {children}
    </button>
  );
}
