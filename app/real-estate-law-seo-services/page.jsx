import RealEstatePageContent from "./RealEstatePageContent";
import { REAL_ESTATE_BREADCRUMB_SCHEMA } from "./realEstateMarkup";

export const metadata = {
  title: "Real Estate Law SEO Services | Law SEO Service",
  description:
    "SEO for Real Estate Lawyers: Dominate Google Rankings & Attract Premium Clients",
};

export default function RealEstateLawServicesPage() {
  return (
    <>
      <RealEstatePageContent />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(REAL_ESTATE_BREADCRUMB_SCHEMA),
        }}
      />
    </>
  );
}
