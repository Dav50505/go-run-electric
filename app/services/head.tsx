import { breadcrumbSchema, electricianSchema, servicesSchema } from "@/lib/schema";
import { siteConfig } from "@/lib/site";

const servicesBreadcrumbSchema = breadcrumbSchema([
  { name: "Home", url: siteConfig.siteUrl },
  { name: "Services", url: `${siteConfig.siteUrl}/services` },
]);

export default function Head() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(electricianSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(servicesBreadcrumbSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(servicesSchema),
        }}
      />
    </>
  );
}
