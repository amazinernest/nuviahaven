import { organization } from "@/lib/organization";

export default function OrganizationJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "NonProfitOrganization",
    "@id": `${organization.siteUrl}#organization`,
    name: organization.name,
    alternateName: organization.shortName,
    url: organization.siteUrl,
    email: organization.email,
    telephone: organization.phone,
    description: organization.description,
    logo: `${organization.siteUrl}/logo.png`,
    foundingLocation: { "@type": "Place", name: organization.region },
    areaServed: {
      "@type": "Country",
      name: organization.country,
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Ibadan",
      addressRegion: "Oyo",
      addressCountry: "NG",
    },
    sameAs: organization.socials
      .filter((s) => s.href)
      .map((s) => s.href as string),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}