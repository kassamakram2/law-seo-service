import PrivacyPolicyPageContent from "./PrivacyPolicyPageContent";
import { PRIVACY_POLICY_BREADCRUMB_SCHEMA } from "./privacyPolicyMarkup";

export const metadata = {
  title: "Privacy Policy | Law SEO Service",
  description:
    "Read the Law SEO Service Privacy Policy to understand how we collect, use, protect, and manage information when you visit our website or contact us.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PrivacyPolicyPageContent />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(PRIVACY_POLICY_BREADCRUMB_SCHEMA),
        }}
      />
    </>
  );
}
