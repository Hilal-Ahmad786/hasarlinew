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
  ogImage?: string;
  structuredData?: any;
}

const Layout: React.FC<LayoutProps> = ({ 
  children, 
  title = 'Marmara Hasarlı Araç Alan | Türkiye Genelinde Nakit Alım',
  description = 'Marmara bölgesinde hasarlı araç alımı yapan güvenilir firma. İstanbul, Bursa, Kocaeli, Sakarya, Balıkesir, Tekirdağ genelinde ücretsiz ekspertiz ve anında nakit ödeme.',
  canonical,
  noindex = false,
  ogImage = '/images/marmara-og-default.jpg',
  structuredData
}) => {
  const fullTitle = title.includes('Marmara') || title.includes('Hasarlı Araç Alan') 
    ? title 
    : `${title} | Marmara Hasarlı Araç Alan`;

  const defaultStructuredData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Marmara Hasarlı Araç Alan",
    "alternateName": "Marmara PERT",
    "description": description,
    "url": canonical || "https://marmarapert.com",
    "telephone": "+905369298606",
    "email": "info@marmarapert.com",
    "address": {
      "@type": "PostalAddress",
      "addressRegion": "Marmara Bölgesi",
      "addressCountry": "TR"
    },
    "areaServed": [
      {
        "@type": "City",
        "name": "İstanbul"
      },
      {
        "@type": "City", 
        "name": "Bursa"
      },
      {
        "@type": "City",
        "name": "Kocaeli"
      },
      {
        "@type": "City",
        "name": "Sakarya"
      },
      {
        "@type": "City",
        "name": "Balıkesir"
      },
      {
        "@type": "City",
        "name": "Tekirdağ"
      }
    ],
    "openingHours": "Mo-Su 00:00-23:59",
    "priceRange": "$$",
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Hasarlı Araç Alım Hizmetleri",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Hasarlı Araç Alımı",
            "description": "30 dakikada nakit teklif ile hasarlı araç alımı"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Kazalı Araç Alımı", 
            "description": "Kaza geçirmiş araçların anında nakit alımı"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Pert Araç Alımı",
            "description": "Sigorta pert çıkmış araçların değerli alımı"
          }
        }
      ]
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.8",
      "reviewCount": "247"
    }
  };

  const finalStructuredData = structuredData || defaultStructuredData;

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
        <meta name="theme-color" content="#FF6B35" />
        
        {/* SEO Meta Tags */}
        <meta name="robots" content={noindex ? 'noindex,nofollow' : 'index,follow'} />
        <meta name="googlebot" content={noindex ? 'noindex,nofollow' : 'index,follow'} />
        <meta name="bingbot" content={noindex ? 'noindex,nofollow' : 'index,follow'} />
        {canonical && <link rel="canonical" href={canonical} />}
        
        {/* Language and Region */}
        <meta name="language" content="tr" />
        <meta name="geo.region" content="TR" />
        <meta name="geo.placename" content="Marmara Bölgesi, İstanbul, Bursa, Kocaeli" />
        
        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content={fullTitle} />
        <meta property="og:description" content={description} />
        <meta property="og:site_name" content="Marmara Hasarlı Araç Alan" />
        <meta property="og:locale" content="tr_TR" />
        <meta property="og:image" content={ogImage} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Marmara Hasarlı Araç Alan" />
        {canonical && <meta property="og:url" content={canonical} />}
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@marmarapert" />
        <meta name="twitter:title" content={fullTitle} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={ogImage} />
        
        {/* Additional SEO */}
        <meta name="author" content="Marmara PERT" />
        <meta name="publisher" content="Marmara PERT" />
        <meta name="copyright" content="Marmara PERT" />
        <meta name="distribution" content="global" />
        <meta name="rating" content="general" />
        <meta name="revisit-after" content="7 days" />
        
        {/* Business Information */}
        <meta name="business:hours" content="Mo-Su 00:00-23:59" />
        <meta name="business:phone" content="+905369298606" />
        <meta name="business:email" content="info@marmarapert.com" />
        
        {/* Preconnect for performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="preconnect" href="https://www.google-analytics.com" />
        
        {/* DNS Prefetch */}
        <link rel="dns-prefetch" href="//fonts.googleapis.com" />
        <link rel="dns-prefetch" href="//cdnjs.cloudflare.com" />
        
        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(finalStructuredData)
          }}
        />
        
        {/* Organization Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "Marmara PERT",
              "alternateName": "Marmara Hasarlı Araç Alan",
              "url": "https://marmarapert.com",
              "logo": "https://marmarapert.com/logo.png",
              "contactPoint": {
                "@type": "ContactPoint",
                "telephone": "+905369298606",
                "contactType": "customer service",
                "areaServed": "TR",
                "availableLanguage": "Turkish"
              },
              "sameAs": [
                "https://www.facebook.com/marmarapert",
                "https://www.instagram.com/marmarapert",
                "https://www.youtube.com/marmarapert"
              ]
            })
          }}
        />

        {/* WebSite Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "name": "Marmara Hasarlı Araç Alan",
              "url": "https://marmarapert.com",
              "potentialAction": {
                "@type": "SearchAction",
                "target": "https://marmarapert.com/search?q={search_term_string}",
                "query-input": "required name=search_term_string"
              }
            })
          }}
        />
      </Head>

      {/* Google Tag Manager */}
      {GTM_ID && (
        <>
          <Script
            id="gtm-script"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `
                (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
                new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
                j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
                'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
                })(window,document,'script','dataLayer','${GTM_ID}');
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
            id="ga-script"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_TRACKING_ID}', {
                  page_path: window.location.pathname,
                  send_page_view: true,
                  anonymize_ip: true,
                  allow_google_signals: false,
                  allow_ad_personalization_signals: false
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
        <main className="main-content" role="main">
          {children}
        </main>
        <Footer />
      </div>

      {/* Scroll to Top Button */}
      <ScrollToTop />

      {/* Fixed Contact Buttons */}
      <FixedContactButtons />

      <style jsx global>{`
        .site-wrapper {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
        }

        .main-content {
          flex: 1;
        }

        /* Loading Animation */
        .loading-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: white;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 9999;
          transition: opacity 0.3s ease, visibility 0.3s ease;
        }

        .loading-overlay.hidden {
          opacity: 0;
          visibility: hidden;
        }

        .loading-spinner {
          width: 50px;
          height: 50px;
          border: 4px solid var(--gray-200);
          border-top: 4px solid var(--primary);
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        /* Accessibility */
        .sr-only {
          position: absolute;
          width: 1px;
          height: 1px;
          padding: 0;
          margin: -1px;
          overflow: hidden;
          clip: rect(0, 0, 0, 0);
          white-space: nowrap;
          border: 0;
        }

        /* Skip to content */
        .skip-to-content {
          position: absolute;
          top: -40px;
          left: 6px;
          background: var(--primary);
          color: white;
          padding: 8px;
          text-decoration: none;
          border-radius: 4px;
          z-index: 1000;
        }

        .skip-to-content:focus {
          top: 6px;
        }

        /* Focus styles */
        *:focus {
          outline: 2px solid var(--primary);
          outline-offset: 2px;
        }

        button:focus,
        a:focus,
        input:focus,
        textarea:focus,
        select:focus {
          outline: 2px solid var(--primary);
          outline-offset: 2px;
        }

        /* Print styles */
        @media print {
          .header,
          .footer,
          .fixed-contact,
          .scroll-to-top {
            display: none !important;
          }
          
          body {
            font-size: 12pt;
            line-height: 1.4;
          }
          
          .main-content {
            margin: 0;
            padding: 0;
          }
        }
      `}</style>
    </>
  );
};

// Scroll to Top Component
const ScrollToTop: React.FC = () => {
  const [isVisible, setIsVisible] = React.useState(false);

  React.useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <>
      {isVisible && (
        <button
          className="scroll-to-top"
          onClick={scrollToTop}
          aria-label="Sayfa başına dön"
          type="button"
        >
          <i className="fas fa-chevron-up"></i>
        </button>
      )}
      
      <style jsx>{`
        .scroll-to-top {
          position: fixed;
          bottom: var(--space-6);
          right: var(--space-6);
          width: 50px;
          height: 50px;
          background: var(--gradient-primary);
          color: white;
          border: none;
          border-radius: 50%;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: var(--font-size-lg);
          box-shadow: var(--shadow-lg);
          transition: all var(--transition-normal);
          z-index: var(--z-fixed);
        }

        .scroll-to-top:hover {
          transform: translateY(-3px);
          box-shadow: var(--shadow-xl);
        }

        @media (max-width: 768px) {
          .scroll-to-top {
            bottom: var(--space-4);
            right: var(--space-4);
            width: 45px;
            height: 45px;
          }
        }
      `}</style>
    </>
  );
};

// Fixed Contact Buttons Component
const FixedContactButtons: React.FC = () => {
  const handlePhoneClick = () => {
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'phone_call', {
        event_category: 'Fixed Contact',
        event_label: 'Fixed Phone Button'
      });
    }
  };

  const handleWhatsAppClick = () => {
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'whatsapp_click', {
        event_category: 'Fixed Contact',
        event_label: 'Fixed WhatsApp Button'
      });
    }
  };

  return (
    <>
      <div className="fixed-contact">
        <a
          href="tel:+905369298606"
          className="contact-btn contact-btn--phone"
          onClick={handlePhoneClick}
          aria-label="Telefon ile ara"
        >
          <i className="fas fa-phone"></i>
        </a>
        <a
          href="https://wa.me/905369298606"
          className="contact-btn contact-btn--whatsapp"
          onClick={handleWhatsAppClick}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp ile mesaj gönder"
        >
          <i className="fab fa-whatsapp"></i>
        </a>
      </div>

      <style jsx>{`
        .fixed-contact {
          position: fixed;
          bottom: var(--space-6);
          left: var(--space-6);
          display: flex;
          flex-direction: column;
          gap: var(--space-3);
          z-index: var(--z-fixed);
        }

        .contact-btn {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          text-decoration: none;
          font-size: var(--font-size-xl);
          box-shadow: var(--shadow-lg);
          transition: all var(--transition-normal);
          position: relative;
          overflow: hidden;
        }

        .contact-btn::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          border-radius: 50%;
          background: currentColor;
          opacity: 0;
          transform: scale(0);
          transition: all var(--transition-normal);
        }

        .contact-btn:hover::before {
          opacity: 0.1;
          transform: scale(1);
        }

        .contact-btn:hover {
          transform: scale(1.1);
          box-shadow: var(--shadow-xl);
        }

        .contact-btn--phone {
          background: var(--gradient-primary);
          animation: pulse-phone 2s infinite;
        }

        .contact-btn--whatsapp {
          background: linear-gradient(135deg, #25D366, #128C7E);
          animation: pulse-whatsapp 2s infinite 0.5s;
        }

        @keyframes pulse-phone {
          0%, 100% {
            box-shadow: var(--shadow-lg), 0 0 0 0 rgba(255, 107, 53, 0.7);
          }
          50% {
            box-shadow: var(--shadow-lg), 0 0 0 10px rgba(255, 107, 53, 0);
          }
        }

        @keyframes pulse-whatsapp {
          0%, 100% {
            box-shadow: var(--shadow-lg), 0 0 0 0 rgba(37, 211, 102, 0.7);
          }
          50% {
            box-shadow: var(--shadow-lg), 0 0 0 10px rgba(37, 211, 102, 0);
          }
        }

        @media (max-width: 768px) {
          .fixed-contact {
            bottom: var(--space-4);
            left: var(--space-4);
          }

          .contact-btn {
            width: 55px;
            height: 55px;
            font-size: var(--font-size-lg);
          }
        }

        @media (max-width: 480px) {
          .fixed-contact {
            bottom: var(--space-3);
            left: var(--space-3);
          }

          .contact-btn {
            width: 50px;
            height: 50px;
            font-size: var(--font-size-base);
          }
        }
      `}</style>
    </>
  );
};

export default Layout;