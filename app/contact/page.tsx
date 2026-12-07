import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import ContactForm from "@/components/forms/ContactForm";
import { ContactInfoGrid } from "@/components/contact/ContactInfo";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Nuvia Haven Charity Foundation. Write to us about donations, partnerships, volunteering, or how we can help.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        breadcrumb="Contact Us"
        title="Let&rsquo;s talk about how you can help"
        lede="Whether you want to donate, partner, volunteer, or find support — our team is here to guide you."
      />

      <section className="section-y bg-cream">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
            <Reveal variant="fade-right">
              <SectionHeading
                eyebrow="Reach Us"
                title="Find us and reach out"
                lede="We respond to messages during office hours — Monday to Friday, 9:00 AM to 6:00 PM."
              />
              <div className="mt-10">
                <ContactInfoGrid />
              </div>
            </Reveal>
            <Reveal variant="fade-left">
              <div className="rounded-3xl border border-forest-deep/15 bg-white p-7 shadow-card sm:p-9 lg:p-11">
                <h2 className="font-display text-3xl uppercase text-forest-deep">
                  Send us a message
                </h2>
                <p className="mt-2 text-[0.97rem] leading-relaxed text-ink-soft">
                  Fill in the form and we&rsquo;ll get back to you as soon as we
                  can.
                </p>
                <div className="mt-7">
                  <ContactForm />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}