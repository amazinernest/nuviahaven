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

            {/* Mobile Toggle Button */}
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className={cn(
                "relative z-50 inline-flex items-center gap-2.5 rounded-full border px-4 py-2.5 text-xs font-bold uppercase tracking-wider transition-all duration-300 lg:hidden",
                open
                  ? "border-lime bg-lime text-forest-deep"
                  : solid
                  ? "border-forest-deep/15 bg-cream-deep text-forest-deep hover:bg-cream"
                  : "border-cream/25 bg-forest-deep/40 text-cream backdrop-blur-md hover:bg-forest-deep/60"
              )}
            >
              <span className="font-mono text-[0.7rem]">{open ? "Close" : "Menu"}</span>
              <div className="relative flex h-3.5 w-4 flex-col justify-between">
                <span
                  className={cn(
                    "h-0.5 w-full rounded-full bg-current transition-transform duration-300 origin-top-left",
                    open && "rotate-45 translate-x-0.5 -translate-y-0.5"
                  )}
                />
                <span
                  className={cn(
                    "h-0.5 w-full rounded-full bg-current transition-opacity duration-200",
                    open && "opacity-0"
                  )}
                />
                <span
                  className={cn(
                    "h-0.5 w-full rounded-full bg-current transition-transform duration-300 origin-bottom-left",
                    open && "-rotate-45 translate-x-0.5 translate-y-0.5"
                  )}
                />
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <div
        id="mobile-menu"
        className={cn(
          "fixed inset-0 z-40 flex flex-col bg-forest/98 text-paper backdrop-blur-2xl transition-all duration-500 lg:hidden overflow-y-auto",
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
      >
        <div className="horizon" aria-hidden />

        <div className="container-x relative z-10 flex min-h-full flex-col justify-between pt-28 pb-10">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            <span className="mb-2 block font-mono text-xs uppercase tracking-widest text-gold-soft">
              Menu Navigation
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
                    "group flex items-center justify-between border-b border-paper/10 py-3.5 font-display text-2xl transition-all duration-300",
                    open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
                    active ? "text-gold font-semibold" : "text-paper/90 hover:text-gold"
                  )}
                  style={{ transitionDelay: open ? `${80 + i * 45}ms` : "0ms" }}
                >
                  <span>{item.label}</span>
                  <span
                    className={cn(
                      "h-2 w-2 rounded-full transition-all duration-300",
                      active ? "bg-gold scale-100" : "bg-transparent scale-0 group-hover:bg-gold/50 group-hover:scale-75"
                    )}
                  />
                </Link>
              );
            })}
          </nav>

          <div
            className={cn(
              "mt-8 pt-6 border-t border-paper/15 transition-all duration-500",
              open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            )}
            style={{ transitionDelay: open ? "380ms" : "0ms" }}
          >
            <Link
              href="/contact"
              className="flex w-full items-center justify-center rounded-full bg-gold py-3.5 font-display text-base font-bold text-forest shadow-lg transition-transform duration-300 hover:scale-[1.02] active:scale-[0.98]"
            >
              Donate / Contact Us
            </Link>

            <div className="mt-6 flex flex-col gap-2.5 font-mono text-xs text-paper/75 sm:flex-row sm:justify-around">
              <a
                href={`mailto:${organization.email}`}
                className="flex items-center justify-center gap-2 rounded-xl border border-paper/15 bg-paper/5 px-4 py-2.5 transition-colors hover:border-gold hover:text-gold"
              >
                <IconMail className="h-4 w-4 text-gold" />
                <span>{organization.email}</span>
              </a>
              <a
                href={`tel:${organization.phoneRaw}`}
                className="flex items-center justify-center gap-2 rounded-xl border border-paper/15 bg-paper/5 px-4 py-2.5 transition-colors hover:border-gold hover:text-gold"
              >
                <IconPhone className="h-4 w-4 text-gold" />
                <span>{organization.phone}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}