import PersonalInjuryPageContent from "./PersonalInjuryPageContent";
import { PERSONAL_INJURY_BREADCRUMB_SCHEMA } from "./personalInjuryMarkup";

export const metadata = {
  title: "Personal Injury Law Services | Law SEO Service",
  description: "Personal Injury Law SEO Services from Law SEO Service.",
};

export default function PersonalInjuryServicesPage() {
  return (
    <>
      <PersonalInjuryPageContent />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(PERSONAL_INJURY_BREADCRUMB_SCHEMA),
        }}
      />
    </>
  );
}
