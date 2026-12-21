import { SITE } from './site';

const ORG_ID = `${SITE.url}/#organization`;
export const abs = (path) => `${SITE.url}${path === '/' ? '/' : path}`;

/* The one description of the company. Every other schema points at it by @id.
   No aggregateRating or Review here: Google does not allow a business to mark
   up its own ratings, and unverifiable ones risk a manual penalty. */
export const organization = {
  '@type': ['Organization', 'ProfessionalService'],
  '@id': ORG_ID,
  name: SITE.name,
  alternateName: ['Mohfasa', 'Mohfasa IT Solution', 'Mohfasa IT', 'Mohfasa Software'],
  url: abs('/'),
  logo: abs('/icon-512.png'),
  image: abs('/og.png'),
  description:
    'Custom software development company in Bhopal, India, building AI automation, web and mobile apps, e-commerce, CRM and ERP systems for businesses in India, Dubai, the UK and the USA.',
  email: SITE.email,
  telephone: '+919340401205',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Bhopal',
    addressRegion: 'Madhya Pradesh',
    postalCode: '462001',
    addressCountry: 'IN',
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '18:00',
    },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '10:00', closes: '15:00' },
  ],
  areaServed: [
    { '@type': 'Country', name: 'India' },
    { '@type': 'Country', name: 'United Arab Emirates' },
    { '@type': 'Country', name: 'United Kingdom' },
    { '@type': 'Country', name: 'United States' },
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'sales',
    telephone: '+919340401205',
    email: SITE.email,
    availableLanguage: ['English', 'Hindi'],
  },
  sameAs: [SITE.linkedin, SITE.instagram],
};

export const website = {
  '@type': 'WebSite',
  '@id': `${SITE.url}/#website`,
  name: SITE.name,
  url: abs('/'),
  publisher: { '@id': ORG_ID },
  inLanguage: 'en',
};

export const breadcrumbs = (crumbs) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [{ name: 'Home', href: '/' }, ...crumbs].map((c, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: c.name,
    item: abs(c.href),
  })),
});

export const faqPage = (faqs) => ({
  '@type': 'FAQPage',
  mainEntity: faqs.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
});

export const serviceSchema = ({ name, description, path, areaServed = organization.areaServed }) => ({
  '@type': 'Service',
  name,
  serviceType: name,
  description,
  url: abs(path),
  provider: { '@id': ORG_ID },
  areaServed,
});

export const articleSchema = (post) => ({
  '@type': 'BlogPosting',
  headline: post.title,
  description: post.description,
  datePublished: post.date,
  dateModified: post.updated || post.date,
  image: abs(`/blog/${post.slug}/opengraph-image`),
  mainEntityOfPage: abs(`/blog/${post.slug}`),
  inLanguage: 'en',
  author: { '@id': ORG_ID, '@type': 'Organization', name: SITE.name, url: abs('/about') },
  publisher: { '@id': ORG_ID },
});
