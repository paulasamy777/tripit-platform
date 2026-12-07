import { cn } from "~/lib/cn";

export type ButtonVariant =
  "primary" | "dark" | "outline-light" | "outline-dark";
export type ButtonSize = "sm" | "md" | "lg";

const BASE =
  "inline-flex cursor-pointer items-center justify-center gap-2 rounded-full font-semibold tracking-tight transition-[color,background-color,border-color,transform] duration-200 ease-editorial hover:-translate-y-px active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-surface-base focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 motion-reduce:transition-colors motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100";

const VARIANTS: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-yellow text-ink-inverse hover:bg-brand-yellow-hover focus-visible:ring-brand-yellow",
  dark: "bg-surface-base text-ink-primary hover:bg-surface-card focus-visible:ring-ink-inverse focus-visible:ring-offset-brand-yellow",
  "outline-light":
    "border border-white/25 bg-white/5 text-ink-primary backdrop-blur-sm hover:border-white/50 hover:bg-white/10 focus-visible:ring-white",
  "outline-dark":
    "border border-ink-inverse/35 bg-transparent text-ink-inverse hover:border-ink-inverse hover:bg-ink-inverse/10 focus-visible:ring-ink-inverse focus-visible:ring-offset-brand-yellow",
};

const SIZES: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-xs",
  md: "px-5 py-2.5 text-sm",
  lg: "px-6 py-3 text-sm",
};

interface ButtonStyleOptions {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

/**
 * Class recipe shared by <Button> and every link that should look like one,
 * so a <a> and a <button> can never drift apart visually.
 */
export function buttonStyles({
  variant = "primary",
  size = "md",
  className,
}: ButtonStyleOptions = {}): string {
  return cn(BASE, VARIANTS[variant], SIZES[size], className);
}
