import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "nile" | "gold" | "outline" | "outline-light" | "ghost";
type Size = "sm" | "md" | "lg";

const BASE_CLASSES =
  "inline-flex items-center justify-center gap-2.5 font-sans text-xs uppercase tracking-[0.2em] font-medium transition-colors duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold disabled:opacity-50 disabled:pointer-events-none cursor-pointer";

const VARIANT_CLASSES: Record<Variant, string> = {
  nile: "bg-nile text-ivory hover:bg-nile-slate border border-nile",
  gold: "bg-gold text-ivory hover:bg-gold-deep border border-gold hover:border-gold-deep",
  outline:
    "bg-transparent text-nile border border-gold/55 hover:border-gold hover:bg-gold hover:text-ivory",
  "outline-light":
    "bg-transparent text-ivory border border-ivory/45 hover:border-gold hover:bg-gold hover:text-ivory",
  ghost: "bg-transparent text-nile hover:text-gold-deep border border-transparent",
};

const SIZE_CLASSES: Record<Size, string> = {
  sm: "px-5 py-2.5",
  md: "px-7 py-3.5",
  lg: "px-8 py-4",
};

interface SharedProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
}

type LinkButtonProps = SharedProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
    href: string;
  };

type NativeButtonProps = SharedProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

export type ButtonProps = LinkButtonProps | NativeButtonProps;

export function Button({
  variant = "nile",
  size = "md",
  className = "",
  children,
  ...props
}: ButtonProps) {
  const classes = `${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`;

  if ("href" in props && typeof props.href === "string") {
    const { href, ...rest } = props;
    return (
      <Link href={href} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <button
      className={classes}
      {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {children}
    </button>
  );
}
