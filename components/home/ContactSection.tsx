import Reveal from "@/components/Reveal";
import SectionBackdrop from "@/components/SectionBackdrop";
import SectionHeading from "@/components/SectionHeading";
import ContactForm from "@/components/forms/ContactForm";
import { ContactInfoGrid } from "@/components/contact/ContactInfo";

export default function ContactSection() {
  return (
    <section className="section-y relative overflow-hidden bg-cream">
      <SectionBackdrop variant="cream" />
      <div className="container-x relative z-10">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <Reveal variant="fade-left">
            <SectionHeading
              eyebrow="Get in Touch"
              title="We would love to hear from you"
              lede="Whether you want to support our work, partner with us, or ask a question, our team is here to help."
            />
            <div className="mt-10">
              <ContactInfoGrid />
            </div>
          </Reveal>
          <Reveal variant="fade-right">
            <div className="rounded-3xl border border-forest-deep/15 bg-white p-7 shadow-card sm:p-9">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}