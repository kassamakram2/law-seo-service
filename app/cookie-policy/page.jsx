import CookiePolicyPageContent from "./CookiePolicyPageContent";
import { COOKIE_POLICY_BREADCRUMB_SCHEMA } from "./cookiePolicyMarkup";

export const metadata = {
  title: "Cookie Policy | Law SEO Service",
  description:
    "Learn how Law SEO Service uses cookies and similar technologies, why they are used, and how you can manage your cookie preferences.",
};

export default function CookiePolicyPage() {
  return (
    <>
      <CookiePolicyPageContent />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(COOKIE_POLICY_BREADCRUMB_SCHEMA),
        }}
      />
    </>
  );
}
