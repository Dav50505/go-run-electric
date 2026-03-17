import { breadcrumbSchema, stanPersonSchema } from "@/lib/schema";
import { siteConfig } from "@/lib/site";

const aboutBreadcrumbSchema = breadcrumbSchema([
  { name: "Home", url: siteConfig.siteUrl },
  { name: "About", url: `${siteConfig.siteUrl}/about` },
]);

export default function Head() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(stanPersonSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(aboutBreadcrumbSchema),
        }}
      />
    </>
  );
}
