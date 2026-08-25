import type { MetadataRoute } from "next";
import { organization } from "@/lib/organization";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: `${organization.siteUrl}/sitemap.xml`,
  };
}