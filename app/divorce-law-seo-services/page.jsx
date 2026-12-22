import "./divorce-law.css";
import {
  DIVORCE_LAW_BREADCRUMB_SCHEMA,
  DIVORCE_LAW_MARKUP,
} from "./divorceLawMarkup";

export const metadata = {
  title: "Divorce Law Services | Law SEO Service",
  description:
    "SEO strategies for divorce lawyers and firms seeking better visibility, stronger local rankings, and more qualified leads.",
};

export default function DivorceLawServicesPage() {
  return (
    <>
      <div
        className="divorce-law-page"
        dangerouslySetInnerHTML={{ __html: DIVORCE_LAW_MARKUP }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(DIVORCE_LAW_BREADCRUMB_SCHEMA),
        }}
      />
    </>
  );
}
