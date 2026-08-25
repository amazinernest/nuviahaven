import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import GalleryClient from "./GalleryClient";
import SupportCTA from "@/components/home/SupportCTA";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "A glimpse into the work of Nuvia Haven Charity Foundation — moments of care, connection, and hope for vulnerable children and older people.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        breadcrumb="Gallery"
        title="Moments of hope, care, and dignity"
        lede="Official photographs capturing the real work we do in our community — from street outreach with youth to dedicated care for older people."
      />

      <GalleryClient />

      <SupportCTA />
    </>
  );
}