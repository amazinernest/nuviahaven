import Link from "next/link";
import type { ReactNode } from "react";
import { IconArrowRight } from "@/components/icons";
import { cn } from "@/lib/utils";

type CTAButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "lime" | "dark" | "outline" | "light";
  size?: "md" | "lg";
  withArrow?: boolean;
  className?: string;
};

const styles: Record<string, string> = {
  primary:
    "bg-orange text-cream hover:-translate-y-0.5 hover:bg-forest-deep hover:text-cream hover:shadow-soft",
  lime:
    "bg-lime text-forest-deep hover:-translate-y-0.5 hover:bg-cream hover:text-forest-deep hover:shadow-soft",
  dark:
    "bg-forest-deep text-cream hover:-translate-y-0.5 hover:bg-orange hover:text-cream hover:shadow-soft",
  outline:
    "bg-transparent text-forest-deep border border-forest-deep/30 hover:bg-forest-deep hover:text-cream hover:border-forest-deep hover:-translate-y-0.5",
  light:
    "bg-transparent text-cream border border-cream/35 hover:bg-cream hover:text-forest-deep hover:border-cream hover:-translate-y-0.5",
};

const sizes: Record<string, string> = {
  md: "px-6 py-3 text-sm",
  lg: "px-7 py-3.5 text-[0.95rem]",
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
        "group inline-flex items-center justify-center gap-2.5 rounded-full font-semibold tracking-tight transition-all duration-300 will-change-transform",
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
