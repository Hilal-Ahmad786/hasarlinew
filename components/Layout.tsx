import React from 'react';
import Head from 'next/head';
import Script from 'next/script';
import Header from './Header';
import Footer from './Footer';
import { GA_TRACKING_ID, GTM_ID } from '../lib/gtag';

interface LayoutProps {
  children: React.ReactNode;
  title?: string;
  description?: string;
  canonical?: string;
  noindex?: boolean;
}

const Layout: React.FC<LayoutProps> = ({ 
  children, 
  title = 'Hasarlı Araç Alan | Türkiye Genelinde Nakit Alım',
  description = 'Hasarlı araç alımı yapan güvenilir firma. Türkiye genelinde ücretsiz ekspertiz ve anında nakit ödeme. 7/24 hizmet, noter işlemleri dahil.',
  canonical,
  noindex = false
}) => {
  const fullTitle = title.includes('Hasarlı Araç Alan') ? title : `${title} | Hasarlı Araç Alan`;

  return (
    <>
      <Head>
        <title>{fullTitle}</title>
        <meta name="description" content={description} />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta charSet="utf-8" />
        
        {/* Favicon */}
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
        
        {/* SEO Meta Tags */}
        <meta name="robots" content={noindex ? 'noindex,nofollow' : 'index,follow'} />
        {canonical && <link rel="canonical" href={canonical} />}
        
        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content={fullTitle} />
        <meta property="og:description" content={description} />
        <meta property="og:site_name" content="Hasarlı Araç Alan" />
        <meta property="og:locale" content="tr_TR" />
        {canonical && <meta property="og:url" content={canonical} />}
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={fullTitle} />
        <meta name="twitter:description" content={description} />
        
        {/* Local Business Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "name": "Hasarlı Araç Alan",
              "description": "Hasarlı araç alımı yapan güvenilir firma",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Ankara",
                "addressCountry": "TR"
              },
              "telephone": "+905369298606",
              "email": "info@siteniz.com",
              "url": canonical || "https://yoursite.com",
              "priceRange": "$$",
              "openingHours": "Mo-Su 00:00-23:59",
              "areaServed": [
                "İstanbul", "İzmir", "Antalya", "Ankara", "Bursa", "Adana", "Gaziantep", "Hatay"
              ],
              "serviceType": "Hasarlı Araç Alımı",
              "aggregateRating": {
                "@type": "AggregateRating",
                "ratingValue": "4.8",
                "reviewCount": "150"
              }
            })
          }}
        />
        
        {/* Automotive Business Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "AutomotiveBusiness",
              "name": "Hasarlı Araç Alan",
              "alternateName": "Kazalı Araç Alan",
              "description": "Türkiye genelinde hasarlı, kazalı araç alımı yapan uzman ekip",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Ankara",
                "addressCountry": "TR"
              },
              "telephone": "+905369298606",
              "email": "info@siteniz.com",
              "openingHours": "Mo-Su 00:00-23:59",
              "paymentAccepted": "Nakit, Havale",
              "currenciesAccepted": "TRY"
            })
          }}
        />
      </Head>

      {/* Google Tag Manager */}
      {GTM_ID && (
        <>
          <Script
            strategy="afterInteractive"
            src={`https://www.googletagmanager.com/gtag/js?id=${GTM_ID}`}
          />
          <Script
            id="gtm-init"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GTM_ID}', {
                  page_path: window.location.pathname,
                });
              `,
            }}
          />
        </>
      )}

      {/* Google Analytics */}
      {GA_TRACKING_ID && (
        <>
          <Script
            strategy="afterInteractive"
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_TRACKING_ID}`}
          />
          <Script
            id="ga-init"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_TRACKING_ID}', {
                  page_path: window.location.pathname,
                });
              `,
            }}
          />
        </>
      )}

      {/* Google Tag Manager (noscript) */}
      {GTM_ID && (
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
      )}

      <div className="site-wrapper">
        <Header />
        <main>{children}</main>
        <Footer />
      </div>
    </>
  );
};

export default Layout;