import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  lede?: string;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
  id?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  lede,
  align = "left",
  dark = false,
  className,
  id,
}: SectionHeadingProps) {
  return (
    <div
      id={id}
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <span
        className={cn(
          "eyebrow",
          dark && "on-dark",
          align === "center" && "justify-center"
        )}
      >
        {eyebrow}
      </span>
      <h2
        className={cn(
          "mt-4 text-balance font-display text-4xl uppercase leading-[1.02] sm:text-5xl",
          dark ? "text-cream" : "text-forest-deep"
        )}
      >
        {title}
      </h2>
      {lede && (
        <p
          className={cn(
            "mt-5 text-lg leading-relaxed",
            dark ? "text-cream/80" : "text-ink-soft"
          )}
        >
          {lede}
        </p>
      )}
    </div>
  );
}
