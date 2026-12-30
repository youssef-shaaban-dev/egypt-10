import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "nile" | "gold" | "outline" | "outline-light" | "ghost";
type Size = "sm" | "md" | "lg";

const BASE_CLASSES =
  "inline-flex items-center justify-center gap-2.5 font-sans text-xs uppercase tracking-[0.2em] font-medium transition-colors duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold disabled:opacity-50 disabled:pointer-events-none cursor-pointer";

const VARIANT_CLASSES: Record<Variant, string> = {
  nile: "bg-nile text-ivory hover:bg-nile-slate border border-gold/60",
  gold: "bg-gold-foil text-ivory font-medium border border-[#c8963e] shadow-[0_10px_28px_-10px_rgba(146,96,26,0.6)] hover:shadow-[0_14px_32px_-8px_rgba(146,96,26,0.75)]",
  outline:
    "bg-transparent text-nile border border-gold hover:border-[#c8963e] hover:bg-gold-foil hover:text-ivory",
  "outline-light":
    "bg-transparent text-ivory border border-gold-soft/75 hover:border-[#e3be6f] hover:bg-gold-foil hover:text-ivory",
  ghost: "bg-transparent text-nile hover:text-gold border border-transparent",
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
