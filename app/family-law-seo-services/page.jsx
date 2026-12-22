import FamilyLawPageContent from "./FamilyLawPageContent";
import { FAMILY_LAW_BREADCRUMB_SCHEMA } from "./familyLawMarkup";

export const metadata = {
  title: "Family Law SEO Services | Law SEO Service",
  description: "Family Law SEO Services for family law firms and attorneys.",
};

export default function FamilyLawServicesPage() {
  return (
    <>
      <FamilyLawPageContent />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(FAMILY_LAW_BREADCRUMB_SCHEMA),
        }}
      />
    </>
  );
}
