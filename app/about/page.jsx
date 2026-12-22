import AboutPageContent from './AboutPageContent';
import { ABOUT_BREADCRUMB_SCHEMA } from './aboutMarkup';

export const metadata = {
  title: 'About Us | Law SEO Service',
  description:
    'About Law SEO Service — legal-industry SEO expertise, mission, services, process, and reasons law firms choose us.',
};

export default function AboutPage() {
  return (
    <>
      <AboutPageContent />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ABOUT_BREADCRUMB_SCHEMA) }}
      />
    </>
  );
}
