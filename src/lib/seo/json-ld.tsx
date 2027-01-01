import { siteConfig } from "@/config/site";

const organizationId = `${siteConfig.url}/#organization`;
const absolute = (path: string) => `${siteConfig.url}${path}`;

// No address, founding date, rating or licence: none of these is confirmed.
export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": organizationId,
  name: siteConfig.name,
  url: siteConfig.url,
  logo: absolute("/brand/globalarm-logo.svg"),
  description: siteConfig.description,
  email: siteConfig.email,
  telephone: siteConfig.phones.map((phone) => phone.href.replace("tel:", "")),
};

export const serviceSchema = (service: {
  name: string;
  description: string;
  path: string;
}) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: service.name,
  description: service.description,
  url: absolute(service.path),
  provider: { "@id": organizationId },
});

export const breadcrumbSchema = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: absolute(item.path),
  })),
});

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
