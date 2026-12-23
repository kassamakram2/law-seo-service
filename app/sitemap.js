const SITE_URL = 'https://lawseoservice.com';

const ROUTES = [
  '/',
  '/about/',
  '/services/',
  '/divorce-law-seo-services/',
  '/family-law-seo-services/',
  '/personal-injury-law-seo-services/',
  '/real-estate-law-seo-services/',
  '/cookie-policy/',
  '/privacy-policy/',
  '/terms-and-conditions/',
];

export default function sitemap() {
  return ROUTES.map((route) => ({
    url: `${SITE_URL}${route}`,
  }));
}
