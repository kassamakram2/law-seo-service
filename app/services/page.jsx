import ServicesPageContent from "./ServicesPageContent";
import { SERVICES_BREADCRUMB_SCHEMA } from "./servicesMarkup";

export const metadata = {
  title: "Services | Law SEO Service",
  description:
    "Explore Law SEO Service offerings for different legal practice areas.",
};

export default function ServicesPage() {
  return (
    <>
      <ServicesPageContent />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(SERVICES_BREADCRUMB_SCHEMA),
        }}
      />
    </>
  );
}
