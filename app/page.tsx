import Hero from "@/components/home/Hero";
import Intro from "@/components/home/Intro";
import WhoWeServe from "@/components/home/WhoWeServe";
import Pillars from "@/components/home/Pillars";
import MissionVision from "@/components/home/MissionVision";
import ImpactStats from "@/components/home/ImpactStats";
import Programs from "@/components/home/Programs";
import WebinarsSection from "@/components/home/WebinarsSection";
import Team from "@/components/home/Team";
import Stories from "@/components/home/Stories";
import SupportCTA from "@/components/home/SupportCTA";
import ContactSection from "@/components/home/ContactSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Intro />
      <WhoWeServe />
      <Pillars />
      <MissionVision />
      <ImpactStats />
      <Programs />
      <WebinarsSection />
      <Team />
      <Stories />
      <SupportCTA />
      <ContactSection />
    </>
  );
}