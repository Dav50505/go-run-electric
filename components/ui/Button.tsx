import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "outline" | "ghost";
type Size = "sm" | "md" | "lg";

type SharedProps = {
  children: ReactNode;
  className?: string;
  href?: string;
  variant?: Variant;
  size?: Size;
};

type ButtonProps = SharedProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "className"> &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "children" | "className">;

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-brand-lime text-brand-dark shadow-[0_10px_24px_rgba(138,180,28,0.24)] hover:-translate-y-0.5 hover:bg-brand-lime/90 focus-visible:outline-brand-lime",
  outline:
    "border border-brand-green bg-transparent text-brand-green hover:bg-brand-green hover:text-white focus-visible:outline-brand-green",
  ghost:
    "bg-transparent text-brand-dark hover:bg-brand-dark/5 focus-visible:outline-brand-muted",
};

const sizeClasses: Record<Size, string> = {
  sm: "h-10 px-4 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-13 px-6 text-base",
};

export default function Button({
  children,
  className,
  href,
  size = "md",
  variant = "primary",
  ...props
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center rounded-full font-medium whitespace-nowrap transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50",
    variantClasses[variant],
    sizeClasses[size],
    className,
  );

  if (href) {
    const anchorProps = props as AnchorHTMLAttributes<HTMLAnchorElement>;

    return (
      <a className={classes} href={href} {...anchorProps}>
        {children}
      </a>
    );
  }

  const buttonProps = props as ButtonHTMLAttributes<HTMLButtonElement>;

  return (
    <button className={classes} type={buttonProps.type ?? "button"} {...buttonProps}>
      {children}
    </button>
  );
}
