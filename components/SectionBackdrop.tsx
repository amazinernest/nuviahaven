import { cn } from "@/lib/utils";

type BackdropVariant = "forest" | "deep" | "orange" | "cream";

/**
 * Subtle, low-opacity geometric rings, corner frames, and soft ambient glows
 * that give sections atmospheric depth without competing with foreground content.
 */
export default function SectionBackdrop({
  variant = "cream",
  className,
}: {
  variant?: BackdropVariant;
  className?: string;
}) {
  const isDark = variant === "forest" || variant === "deep";
  const isOrange = variant === "orange";

  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className
      )}
      aria-hidden
    >
      {/* Subtle dot texture */}
      <div
        className={cn(
          "absolute inset-0",
          isDark || isOrange ? "noise-dark opacity-70" : "noise-light opacity-70"
        )}
      />

      {/* Soft ambient radial glows */}
      {isDark && (
        <>
          <div
            className="absolute -left-24 -top-24 h-[380px] w-[380px] rounded-full opacity-15 blur-3xl"
            style={{
              background:
                "radial-gradient(circle, #b3f426 0%, transparent 70%)",
            }}
          />
          <div
            className="absolute -bottom-28 -right-20 h-[420px] w-[420px] rounded-full opacity-15 blur-3xl"
            style={{
              background:
                "radial-gradient(circle, #e4572c 0%, transparent 70%)",
            }}
          />
        </>
      )}

      {isOrange && (
        <>
          <div
            className="absolute -left-20 top-10 h-[360px] w-[360px] rounded-full opacity-20 blur-3xl"
            style={{
              background:
                "radial-gradient(circle, #faf4df 0%, transparent 70%)",
            }}
          />
          <div
            className="absolute -bottom-24 right-0 h-[400px] w-[400px] rounded-full opacity-25 blur-3xl"
            style={{
              background:
                "radial-gradient(circle, #03200c 0%, transparent 70%)",
            }}
          />
        </>
      )}

      {variant === "cream" && (
        <>
          <div
            className="absolute -right-24 top-0 h-[380px] w-[380px] rounded-full opacity-20 blur-3xl"
            style={{
              background:
                "radial-gradient(circle, #e4572c 0%, transparent 72%)",
            }}
          />
          <div
            className="absolute -left-24 bottom-0 h-[360px] w-[360px] rounded-full opacity-20 blur-3xl"
            style={{
              background:
                "radial-gradient(circle, #204c39 0%, transparent 72%)",
            }}
          />
        </>
      )}

      {/* Faded architectural rings */}
      <div
        className={cn(
          "absolute -right-24 top-1/2 h-[440px] w-[440px] -translate-y-1/2 rounded-full border sm:h-[580px] sm:w-[580px]",
          isDark
            ? "border-cream/[0.06]"
            : isOrange
              ? "border-cream/15"
              : "border-forest-deep/[0.06]"
        )}
      />
      <div
        className={cn(
          "absolute -left-20 top-12 h-64 w-64 rounded-full border",
          isDark
            ? "border-lime/[0.07]"
            : isOrange
              ? "border-forest-deep/10"
              : "border-orange/[0.08]"
        )}
      />

      {/* Faded tilted geometric corner frames */}
      <div
        className={cn(
          "absolute -left-12 bottom-10 h-44 w-44 rotate-12 rounded-3xl border",
          isDark
            ? "border-cream/[0.05] bg-cream/[0.015]"
            : isOrange
              ? "border-cream/15 bg-cream/[0.04]"
              : "border-forest-deep/[0.06] bg-forest-deep/[0.015]"
        )}
      />
      <div
        className={cn(
          "absolute right-10 top-10 hidden h-36 w-36 -rotate-12 rounded-3xl border lg:block",
          isDark
            ? "border-lime/[0.06] bg-lime/[0.015]"
            : isOrange
              ? "border-forest-deep/10 bg-forest-deep/[0.04]"
              : "border-orange/[0.07] bg-orange/[0.02]"
        )}
      />
    </div>
  );
}
