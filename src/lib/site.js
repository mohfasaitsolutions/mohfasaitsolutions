export const SITE = {
  url: 'https://mohfasaitsolutions.com',
  name: 'Mohfasa IT Solutions',
  email: 'info@mohfasaitsolutions.com',
  phone: '+91 93404 01205',
  phoneHref: 'tel:+919340401205',
  whatsapp: 'https://wa.me/919340401205',
  instagram: 'https://www.instagram.com/mohfasaitsolutions/',
  linkedin: 'https://www.linkedin.com/company/mohfasa-it-solutions',
};

export const NAV_LINKS = [
  { name: 'Services', href: '/services' },
  { name: 'Work', href: '/work' },
  { name: 'About', href: '/about' },
  { name: 'Blog', href: '/blog' },
  { name: 'Contact', href: '/contact' },
];

/* Every indexable page builds its metadata here, so none can ship without a
   canonical URL or a share card. */
/* Pass ogImage: false when the route has its own opengraph-image file: an
   explicit image here would override it. */
export function pageMeta({ title, description, path, type = 'website', ogImage = true, ...openGraph }) {
  return {
    title,
    description,
    alternates: {
      canonical: path,
      types: { 'application/rss+xml': [{ url: '/feed.xml', title: `${SITE.name} guides` }] },
    },
    openGraph: {
      type,
      siteName: SITE.name,
      locale: 'en_US',
      title: typeof title === 'string' ? title : title.absolute,
      description,
      url: path,
      ...(ogImage && { images: [{ url: '/og.png', width: 1200, height: 630, alt: SITE.name }] }),
      ...openGraph,
    },
    twitter: { card: 'summary_large_image' },
  };
}
