import { siteConfig } from "@/lib/site";

export type ServiceType =
  | "Residential"
  | "Commercial"
  | "Industrial"
  | "Not sure";

export type ContactFormValues = {
  fullName: string;
  phoneNumber: string;
  emailAddress: string;
  serviceType: ServiceType | "";
  projectDescription: string;
};

export const contactFormDefaults: ContactFormValues = {
  fullName: "",
  phoneNumber: "",
  emailAddress: "",
  serviceType: "",
  projectDescription: "",
};

type JsonLdThing = {
  "@context": "https://schema.org";
  "@type": string;
};

type JsonLdNode = {
  "@type": string;
};

type BreadcrumbItemInput = {
  name: string;
  url: string;
};

export type ServiceBreadcrumbSlug = "residential" | "commercial" | "industrial";

type BreadcrumbListItem = {
  "@type": "ListItem";
  position: number;
  name: string;
  item: string;
};

export const electricianSchema = {
  "@context": "https://schema.org",
  "@type": "Electrician",
  name: siteConfig.businessName,
  telephone: siteConfig.phoneE164,
  email: siteConfig.email,
  url: siteConfig.siteUrl,
  address: {
    "@type": "PostalAddress",
    ...siteConfig.address,
  },
  geo: {
    "@type": "GeoCoordinates",
    ...siteConfig.geo,
  },
  areaServed: [...siteConfig.serviceAreas],
  priceRange: "$$",
  hasCredential: "California Electrical Contractor License #1127085",
} satisfies JsonLdThing & {
  name: string;
  telephone: string;
  email: string;
  url: string;
  address: JsonLdNode;
  geo: JsonLdNode;
  areaServed: string[];
  priceRange: string;
  hasCredential: string;
};

const verifiedServiceNames = [
  "Circuit breaker installation",
  "Circuit breaker repair",
  "Doorbell installation",
  "Doorbell repair",
  "Electric installation or replacement",
  "Electric panel installation",
  "Electric panel repair",
  "Electric repair",
  "Wire installation",
  "Wire repair",
  "Electric vehicle charging station installation",
  "Electric vehicle charging station repair",
  "Generator installation",
  "Generator repair",
  "Light fixture installation",
  "Light fixture repair",
  "Outdoor lighting installation",
  "Outlet installation",
  "Outlet repair",
  "Switch installation",
  "Switch repair",
] as const;

export const servicesSchema = {
  "@context": "https://schema.org",
  "@type": "Electrician",
  name: siteConfig.businessName,
  url: `${siteConfig.siteUrl}/services`,
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Electrical Services",
    itemListElement: verifiedServiceNames.map((name) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name,
      },
    })),
  },
} satisfies JsonLdThing & {
  name: string;
  url: string;
  hasOfferCatalog: JsonLdNode & {
    name: string;
    itemListElement: Array<
      JsonLdNode & {
        itemOffered: JsonLdNode & {
          name: (typeof verifiedServiceNames)[number];
        };
      }
    >;
  };
};

export const stanPersonSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Stan Gorun",
  jobTitle: "Licensed Electrician and Owner",
  worksFor: {
    "@type": "Electrician",
    name: siteConfig.businessName,
    url: siteConfig.siteUrl,
  },
  telephone: siteConfig.phoneE164,
  email: siteConfig.email,
  url: `${siteConfig.siteUrl}/about`,
  address: {
    "@type": "PostalAddress",
    ...siteConfig.address,
  },
} satisfies JsonLdThing & {
  name: string;
  jobTitle: string;
  worksFor: JsonLdNode & { name: string; url: string };
  telephone: string;
  email: string;
  url: string;
  address: JsonLdNode;
};

export function breadcrumbSchema(items: readonly BreadcrumbItemInput[]) {
  const itemListElement: BreadcrumbListItem[] = items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: item.url,
  }));

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement,
  } satisfies JsonLdThing & {
    itemListElement: BreadcrumbListItem[];
  };
}

const serviceBreadcrumbLabels: Record<ServiceBreadcrumbSlug, string> = {
  residential: "Residential",
  commercial: "Commercial",
  industrial: "Industrial",
};

export function servicesBreadcrumb(slug: ServiceBreadcrumbSlug) {
  return breadcrumbSchema([
    { name: "Home", url: siteConfig.siteUrl },
    { name: "Services", url: `${siteConfig.siteUrl}/services` },
    {
      name: serviceBreadcrumbLabels[slug],
      url: `${siteConfig.siteUrl}/services/${slug}`,
    },
  ]);
}
