import TermsPageContent from "./TermsPageContent";
import { TERMS_BREADCRUMB_SCHEMA } from "./termsMarkup";

export const metadata = {
  title: "Terms and Conditions | Law SEO Service",
  description:
    "Review the Law SEO Service Terms and Conditions covering website usage, intellectual property, service inquiries, responsibilities, limitations, and applicable terms.",
};

export default function TermsAndConditionsPage() {
  return (
    <>
      <TermsPageContent />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(TERMS_BREADCRUMB_SCHEMA),
        }}
      />
    </>
  );
}
