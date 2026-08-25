import Link from "next/link";
import type { ReactNode } from "react";
import { IconArrowRight } from "@/components/icons";
import { cn } from "@/lib/utils";

type CTAButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "dark" | "outline" | "light";
  size?: "md" | "lg";
  withArrow?: boolean;
  className?: string;
};

const styles: Record<string, string> = {
  primary:
    "bg-gold text-forest hover:-translate-y-0.5 hover:shadow-[0_16px_30px_-10px_rgba(228,163,53,0.55)]",
  dark: "bg-ink text-paper hover:-translate-y-0.5 hover:shadow-soft",
  outline:
    "bg-transparent text-ink border border-ink-soft hover:bg-ink hover:text-paper hover:-translate-y-0.5",
  light:
    "bg-transparent text-paper border border-paper/40 hover:bg-paper/10 hover:border-paper/75 hover:-translate-y-0.5",
};

const sizes: Record<string, string> = {
  md: "px-6 py-3.5 text-sm",
  lg: "px-8 py-4 text-base",
};

export default function CTAButton({
  href,
  children,
  variant = "primary",
  size = "md",
  withArrow = false,
  className,
}: CTAButtonProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 will-change-transform",
        styles[variant],
        sizes[size],
        className
      )}
    >
      <span className="inline-flex items-center gap-2">
        {children}
        {withArrow && (
          <IconArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        )}
      </span>
    </Link>
  );
}