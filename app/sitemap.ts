import type { MetadataRoute } from "next";
import { organization } from "@/lib/organization";

export const dynamic = "force-static";

const { siteUrl } = organization;

const pages: Array<[string, string]> = [
  ["", "weekly"],
  ["/about", "monthly"],
  ["/our-work", "monthly"],
  ["/webinars", "weekly"],
  ["/children", "monthly"],
  ["/older-people", "monthly"],
  ["/team", "monthly"],
  ["/gallery", "monthly"],
  ["/contact", "monthly"],
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return pages.map(([path, changeFrequency]) => ({
    url: `${siteUrl}${path}`,
    lastModified,
    changeFrequency: changeFrequency as MetadataRoute.Sitemap[number]["changeFrequency"],
    priority: path === "" ? 1 : 0.8,
  }));
}