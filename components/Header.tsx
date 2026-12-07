"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navItems } from "@/lib/site";
import { organization } from "@/lib/organization";
import { IconMail, IconPhone } from "@/components/icons";
import Logo from "@/components/Logo";
import { cn } from "@/lib/utils";

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setOpen(false);
  }

  const solid = scrolled || open;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          solid
            ? "border-b border-forest-deep/10 bg-cream/95 backdrop-blur-md"
            : "bg-transparent"
        )}
      >
        <div className="container-x flex items-center justify-between gap-6 py-4">
          <Logo
            variant={solid ? "light" : "dark"}
            brandClassName={solid ? "text-forest-deep" : "text-cream"}
          />

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {navItems.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "group relative inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-[0.95rem] font-semibold transition-colors",
                        active
                          ? solid
                            ? "text-orange"
                            : "text-lime"
                          : solid
                            ? "text-ink-soft hover:text-forest-deep"
                            : "text-cream/90 hover:text-lime"
                      )}
                    >
                      <span
                        className={cn(
                          "h-1.5 w-1.5 rounded-full transition-transform duration-300",
                          active
                            ? "scale-100 bg-current"
                            : "scale-0 bg-current group-hover:scale-100"
                        )}
                        aria-hidden
                      />
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className={cn(
                "hidden rounded-full px-6 py-2.5 text-sm font-bold tracking-tight transition-all duration-300 sm:inline-flex",
                solid
                  ? "bg-orange text-cream hover:-translate-y-0.5 hover:bg-forest-deep"
                  : "bg-lime text-forest-deep hover:-translate-y-0.5 hover:bg-cream"
              )}
            >
              Donate
            </Link>

            {/* Classic Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className={cn(
                "relative z-50 flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-300 lg:hidden",
                open
                  ? "border-lime bg-lime text-forest-deep"
                  : solid
                  ? "border-forest-deep/15 bg-cream-deep/80 text-forest-deep hover:bg-cream"
                  : "border-cream/25 bg-forest-deep/35 text-cream backdrop-blur-md hover:border-cream/50"
              )}
            >
              <span className="relative flex h-4 w-5 flex-col items-center justify-center">
                <span
                  className={cn(
                    "absolute h-[1.75px] w-5 rounded-full bg-current transition-all duration-300 ease-out",
                    open ? "translate-y-0 rotate-45" : "-translate-y-[6px]"
                  )}
                />
                <span
                  className={cn(
                    "absolute h-[1.75px] w-5 rounded-full bg-current transition-all duration-200 ease-out",
                    open ? "scale-x-0 opacity-0" : "scale-x-100 opacity-100"
                  )}
                />
                <span
                  className={cn(
                    "absolute h-[1.75px] w-5 rounded-full bg-current transition-all duration-300 ease-out",
                    open ? "translate-y-0 -rotate-45" : "translate-y-[6px]"
                  )}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <div
        id="mobile-menu"
        className={cn(
          "fixed inset-0 z-40 flex flex-col overflow-y-auto bg-forest-deep text-cream transition-all duration-500 lg:hidden",
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        )}
      >
        <div className="noise-dark absolute inset-0" aria-hidden />

        <div className="container-x relative z-10 flex min-h-full flex-col justify-between pt-28 pb-10">
          <nav aria-label="Mobile Navigation" className="flex flex-col">
            <span className="mb-3 block font-mono text-xs uppercase tracking-[0.16em] text-lime">
              Navigation
            </span>
            {navItems.map((item, i) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "group flex items-center justify-between border-b border-cream/10 py-3.5 font-display text-3xl uppercase tracking-tight transition-all duration-300",
                    open ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0",
                    active ? "text-lime" : "text-cream/90 hover:text-lime"
                  )}
                  style={{ transitionDelay: open ? `${60 + i * 40}ms` : "0ms" }}
                >
                  <span className="flex items-baseline gap-3">
                    <span className="font-mono text-xs text-cream/40">
                      0{i + 1}
                    </span>
                    <span>{item.label}</span>
                  </span>
                  <span
                    className={cn(
                      "h-2 w-2 rounded-full transition-all duration-300",
                      active
                        ? "scale-100 bg-lime"
                        : "scale-0 bg-lime/60 group-hover:scale-75"
                    )}
                  />
                </Link>
              );
            })}
          </nav>

          <div
            className={cn(
              "mt-8 border-t border-cream/15 pt-6 transition-all duration-500",
              open ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
            )}
            style={{ transitionDelay: open ? "340ms" : "0ms" }}
          >
            <Link
              href="/contact"
              className="flex w-full items-center justify-center rounded-full bg-orange py-3.5 text-base font-bold text-cream transition-colors hover:bg-lime hover:text-forest-deep"
            >
              Donate / Contact Us
            </Link>

            <div className="mt-5 flex flex-col gap-2.5 font-mono text-xs text-cream/75 sm:flex-row sm:justify-around">
              <a
                href={`mailto:${organization.email}`}
                className="flex items-center justify-center gap-2 rounded-xl border border-cream/15 bg-forest/50 px-4 py-2.5 transition-colors hover:border-lime hover:text-lime"
              >
                <IconMail className="h-4 w-4 text-lime" />
                <span>{organization.email}</span>
              </a>
              <a
                href={`tel:${organization.phoneRaw}`}
                className="flex items-center justify-center gap-2 rounded-xl border border-cream/15 bg-forest/50 px-4 py-2.5 transition-colors hover:border-lime hover:text-lime"
              >
                <IconPhone className="h-4 w-4 text-lime" />
                <span>{organization.phone}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}