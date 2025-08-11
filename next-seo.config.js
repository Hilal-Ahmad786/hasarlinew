// next-seo.config.js
const title = 'Marmara Hasarlı Araç Alan | 30 Dakikada Nakit Teklif';
const description = 'Marmara bölgesinde hasarlı araç alım uzmanı. İstanbul, Bursa, Kocaeli, Sakarya, Balıkesir, Tekirdağ genelinde ücretsiz ekspertiz ve anında nakit ödeme.';
const url = 'https://marmarapert.com';

const SEO = {
  title,
  description,
  canonical: url,
  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    url,
    title,
    description,
    images: [
      {
        url: `${url}/og-image.jpg`,
        alt: title,
        width: 1200,
        height: 630,
      },
    ],
    site_name: 'Marmara PERT',
  },
  twitter: {
    handle: '@marmarapert',
    site: '@marmarapert',
    cardType: 'summary_large_image',
  },
  additionalMetaTags: [
    {
      name: 'viewport',
      content: 'width=device-width, initial-scale=1',
    },
    {
      name: 'keywords',
      content: 'hasarlı araç alan, kazalı araç alan, pert araç alan, marmara hasarlı araç, istanbul hasarlı araç, bursa hasarlı araç, kocaeli hasarlı araç',
    },
    {
      name: 'author',
      content: 'Marmara PERT',
    },
    {
      name: 'robots',
      content: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    },
    {
      httpEquiv: 'x-ua-compatible',
      content: 'IE=edge',
    },
    {
      name: 'geo.region',
      content: 'TR-34',
    },
    {
      name: 'geo.placename',
      content: 'İstanbul, Türkiye',
    },
    {
      name: 'theme-color',
      content: '#FF6B35',
    },
  ],
  additionalLinkTags: [
    {
      rel: 'icon',
      href: '/favicon.ico',
    },
    {
      rel: 'apple-touch-icon',
      href: '/apple-touch-icon.png',
      sizes: '180x180',
    },
    {
      rel: 'manifest',
      href: '/site.webmanifest',
    },
  ],
};

export default SEO;