import Image from "next/image";
import Link from "next/link";
import { organization } from "@/lib/organization";
import { cn } from "@/lib/utils";

/** Official Nuvia Haven logo, served from the local file system. */
export default function Logo({
  className,
  brandClassName,
  imageClassName = "h-14 sm:h-16 w-auto shrink-0 transition-transform duration-300 hover:scale-105 drop-shadow-sm",
  variant = "light",
  showText = false,
}: {
  className?: string;
  brandClassName?: string;
  imageClassName?: string;
  variant?: "dark" | "light";
  showText?: boolean;
}) {
  const logoSrc = variant === "dark" ? "/logo-white.png" : "/logo-dark.png";

  return (
    <Link
      href="/"
      className={cn("flex items-center gap-3.5", className)}
      aria-label={`${organization.name} — home`}
    >
      <Image
        src={logoSrc}
        alt={organization.name}
        width={218}
        height={192}
        priority
        className={imageClassName}
      />
      {showText && (
        <span
          className={cn(
            "font-display text-xl font-bold tracking-tight leading-tight drop-shadow-sm",
            brandClassName
          )}
        >
          {organization.name}
        </span>
      )}
    </Link>
  );
}