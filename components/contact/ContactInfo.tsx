"use client";

import type { ReactNode } from "react";
import { IconMail, IconPhone, IconPin, IconClock } from "@/components/icons";
import { organization } from "@/lib/organization";

export function ContactCard({
  icon,
  title,
  children,
  href,
}: {
  icon: ReactNode;
  title: string;
  children: ReactNode;
  href?: string;
}) {
  return (
    <div className="flex items-start gap-5 rounded-3xl border border-forest-deep/12 bg-white p-6">
      <span className="flex h-12 w-12 flex-none items-center justify-center rounded-2xl bg-cream-deep text-orange">
        {icon}
      </span>
      <div>
        <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink-soft">
          {title}
        </h3>
        {href ? (
          <a
            href={href}
            className="mt-1 block text-lg font-semibold text-forest-deep underline-offset-4 hover:text-orange hover:underline"
          >
            {children}
          </a>
        ) : (
          <p className="mt-1 text-lg font-semibold text-forest-deep">
            {children}
          </p>
        )}
      </div>
    </div>
  );
}

export function ContactInfoGrid() {
  return (
    <div className="grid gap-5">
      <ContactCard
        icon={<IconPin className="h-6 w-6" />}
        title="Location"
        href="/contact/"
      >
        {organization.location}
      </ContactCard>
      <ContactCard
        icon={<IconPhone className="h-6 w-6" />}
        title="Phone"
        href={`tel:${organization.phoneRaw}`}
      >
        {organization.phone}
      </ContactCard>
      <ContactCard
        icon={<IconMail className="h-6 w-6" />}
        title="Email"
        href={`mailto:${organization.email}`}
      >
        {organization.email}
      </ContactCard>
      <ContactCard icon={<IconClock className="h-6 w-6" />} title="Contact Hours">
        <span className="block text-base font-normal leading-relaxed text-ink-soft">
          {organization.openingHours.map((row) => (
            <span
              key={row.days}
              className="flex justify-between gap-6 border-b border-forest-deep/10 py-1.5 last:border-0"
            >
              <span className="font-medium text-ink">{row.days}</span>
              <span>{row.hours}</span>
            </span>
          ))}
        </span>
      </ContactCard>
    </div>
  );
}
