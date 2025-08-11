import React, { useEffect, useState } from 'react';
import { NextSeo } from 'next-seo';
import Layout from '../components/Layout';
import { conversions } from '../lib/gtag';

const MarmaraHomepage: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    conversions.PAGE_VIEW('marmara_homepage');

    // Scroll depth tracking for conversion optimization
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = window.scrollY;
      const scrollPercentage = Math.round((scrolled / scrollHeight) * 100);
      
      if (scrollPercentage >= 25 && !sessionStorage.getItem('scroll_25')) {
        conversions.SCROLL_DEPTH(25);
        sessionStorage.setItem('scroll_25', 'true');
      }
      if (scrollPercentage >= 50 && !sessionStorage.getItem('scroll_50')) {
        conversions.SCROLL_DEPTH(50);
        sessionStorage.setItem('scroll_50', 'true');
      }
      if (scrollPercentage >= 75 && !sessionStorage.getItem('scroll_75')) {
        conversions.SCROLL_DEPTH(75);
        sessionStorage.setItem('scroll_75', 'true');
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handlePhoneClick = () => {
    conversions.PHONE_CALL();
  };

  const handleWhatsAppClick = () => {
    conversions.WHATSAPP_CLICK();
  };

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "AutoDealer",
    "name": "Marmara Hasarlı Araç Alan",
    "alternateName": "Marmara Pert Araç Alım Merkezi",
    "description": "Marmara bölgesinde hasarlı, kazalı, pert araç alımı yapan güvenilir firma",
    "url": "https://yoursite.com",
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
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Marmara Hasarlı Araç Alım Hizmetleri",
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
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Motor Aralı Araç Alımı",
            "description": "Motor arızalı araçların uzman alımı"
          }
        },
        {
          "@type": "Offer", 
          "itemOffered": {
            "@type": "Service",
            "name": "Yanmış Araç Alımı",
            "description": "Yangın hasarlı araçların değerinde alımı"
          }
        }
      ]
    }
  };

  return (
    <Layout>
      <NextSeo
        title="Marmara Bölgesi Hasarlı Araç Alan | 30 Dakikada Nakit Teklif • Marmara PERT"
        description="Marmara hasarlı araç alan lider firma! İstanbul, Bursa, Kocaeli, Sakarya, Balıkesir, Tekirdağ genelinde 30 dakikada ücretsiz ekspertiz ve anında nakit ödeme. Hasarlı araç alan yerler, firmalar ve süreç hakkında detaylı rehber."
        canonical="https://yoursite.com/"
        openGraph={{
          title: 'Marmara Bölgesi Hasarlı Araç Alan • 30 Dakikada Nakit Teklif',
          description: 'Marmara genelinde hasarlı araç alan, ücretsiz ekspertiz yapan ve anında nakit ödeyen firma. Hemen teklif alın!',
          images: [
            {
              url: '/marmara-og-image.jpg',
              width: 1200,
              height: 630,
              alt: 'Marmara Hasarlı Araç Alan',
            },
          ],
          site_name: 'Marmara Hasarlı Araç Alan',
        }}
        additionalJsonLd={structuredData}
      />

      {/* Hero Section */}
      <section className="hero-banner d-flex align-items-center">
        <div className="hero-overlay"></div>
        <div className="container text-white text-center hero-content">
          <p className="hero-tagline text-uppercase">
            Marmara Bölgesi'nde <strong>Hasarlı Araç Alan</strong> Güvenilir Merkez
          </p>
          <h1 className="display-5 fw-bold">Marmara Hasarlı Araç Alan</h1>
          <h2>
            <span className="highlight-text">30 Dakikada Nakit Teklif</span><br />
            <span className="d-block mt-2">
              Hasarlı • Kazalı • Pert • Motor Aralı • Yanmış Araç Alımında <strong>#1</strong>
            </span>
          </h2>
          <div className="mt-4 d-flex justify-content-center gap-3 flex-wrap">
            <a href="tel:+905369298606" className="btn btn-outline-light btn-lg px-4" onClick={handlePhoneClick}>
              <i className="fas fa-phone-alt me-2"></i> Hemen Teklif Al
            </a>
            <a 
              href="https://wa.me/905369298606" 
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-success btn-lg px-4"
              onClick={handleWhatsAppClick}
            >
              <i className="fab fa-whatsapp me-2"></i> WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Intro Keyword Section */}
      <section className="intro-keyword px-3 py-5 bg-light">
        <div className="container text-center">
          <p className="intro-text">
            Marmara PERT olarak İstanbul, Bursa, Kocaeli, Sakarya, Balıkesir, Tekirdağ genelinde <strong>7/24 hasarlı araç alan yerler</strong> ve 
            <strong>hasarlı araç alan firmalar</strong> arasında öne çıkıyoruz.  
            Ücretsiz ekspertiz, noter onaylı işlem ve <strong>30 dakikada nakit teklif</strong> garantisiyle
            "<em>Hasarlı aracımı satmak istiyorum</em>" diyen herkesi hemen yönlendiriyoruz.
          </p>
          <div className="quick-links d-flex justify-content-center flex-wrap gap-3 mt-4">
            <a href="#neden-biz" className="ql-card">
              <i className="fas fa-map-marker-alt"></i>
              <span>Hasarlı Araç Alan Yerler</span>
            </a>
            <a href="#neden-biz" className="ql-card">
              <i className="fas fa-building"></i>
              <span>Hasarlı Araç Alan Firmalar</span>
            </a>
            <a href="https://wa.me/905369298606" className="ql-card whatsapp" onClick={handleWhatsAppClick}>
              <i className="fab fa-whatsapp"></i>
              <span>30 Dakikada Nakit Teklif</span>
            </a>
            <a href="#contact" className="ql-card">
              <i className="fas fa-file-signature"></i>
              <span>Marmara Oto Alım Satım</span>
            </a>
          </div>
        </div>
      </section>

      {/* Neden Biz Section */}
      <section id="neden-biz" className="why-us-section py-5 bg-white">
        <div className="container">
          <header className="text-center mb-5">
            <h2 className="fw-bold display-6 text-primary">
              Neden <span className="text-danger">Marmara Hasarlı Araç Alan Yerler &amp; Firmalar</span> Marmara PERT?
            </h2>
            <p className="lead text-muted">
              30 dakikada teklif • <strong>7/24</strong> nakit ödeme garantisi • <strong>6 şehirde</strong> hizmet
            </p>
          </header>
          <div className="row g-4 justify-content-center">
            <div className="col-md-3">
              <article className="pain-card h-100 p-4 text-center shadow-sm border-0">
                <i className="fas fa-clock fa-3x mb-3 text-warning"></i>
                <h3 className="h5 fw-semibold mb-2">30 Dakikada Teklif</h3>
                <p className="mb-0">
                  Marmara genelinde ekspertiz sonrası <strong>30 dakika içinde</strong><br />nakit teklif alın.
                </p>
              </article>
            </div>
            <div className="col-md-3">
              <article className="pain-card h-100 p-4 text-center shadow-sm border-0">
                <i className="fas fa-search fa-3x mb-3 text-warning"></i>
                <h3 className="h5 fw-semibold mb-2">Ücretsiz Ekspertiz</h3>
                <p className="mb-0">
                  6 şehirde yerinde veya noter yanında ekspertiz—<br />KVKK ve sigorta mevzuatına %100 uygun.
                </p>
              </article>
            </div>
            <div className="col-md-3">
              <article className="pain-card h-100 p-4 text-center shadow-sm border-0">
                <i className="fas fa-truck-moving fa-3x mb-3 text-warning"></i>
                <h3 className="h5 fw-semibold mb-2">Ücretsiz Çekici</h3>
                <p className="mb-0">
                  Marmara'da aracınızı yerinden alırız—<br />ekspertiz, çekici ve evrak masrafları <strong>0 TL</strong>.
                </p>
              </article>
            </div>
            <div className="col-md-3">
              <article className="pain-card h-100 p-4 text-center shadow-sm border-0">
                <i className="fas fa-headset fa-3x mb-3 text-warning"></i>
                <h3 className="h5 fw-semibold mb-2">7/24 Marmara Destek</h3>
                <p className="mb-0">
                  Her adımda yanınızdayız—<br />çağrı merkezi ve WhatsApp desteğiyle anında yanıt alın.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* Marmara Şehirleri Section */}
      <section className="marmara-cities py-5 bg-light">
        <div className="container">
          <header className="text-center mb-5">
            <h2 className="fw-bold display-6 text-primary">
              Marmara Bölgesi <span className="text-danger">Hasarlı Araç Alan Şehirlerimiz</span>
            </h2>
            <p className="lead text-muted">
              6 büyük şehirde <strong>profesyonel ekip</strong> • anında ulaşım
            </p>
          </header>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="city-card">
                <div className="city-icon">
                  <i className="fas fa-city"></i>
                </div>
                <h3>İstanbul Hasarlı Araç Alan</h3>
                <p>Anadolu ve Avrupa yakasında 39 ilçede hizmet. Köprü geçiş ücretsiz!</p>
                <ul className="city-features">
                  <li>Kadıköy, Beyoğlu, Şişli</li>
                  <li>Üsküdar, Beşiktaş, Fatih</li>
                  <li>24 saat çekici hizmeti</li>
                </ul>
                <a href="/istanbul/" className="btn btn-outline-primary">İstanbul Detay</a>
              </div>
            </div>
            <div className="col-md-4">
              <div className="city-card">
                <div className="city-icon">
                  <i className="fas fa-industry"></i>
                </div>
                <h3>Bursa Hasarlı Araç Alan</h3>
                <p>Sanayi bölgesi avantajı ile hızlı araç değerlendirme ve işlem.</p>
                <ul className="city-features">
                  <li>Osmangazi, Nilüfer, Yıldırım</li>
                  <li>İnegöl, Gemlik, Mudanya</li>
                  <li>Sanayi araçları uzmanı</li>
                </ul>
                <a href="/bursa/" className="btn btn-outline-primary">Bursa Detay</a>
              </div>
            </div>
            <div className="col-md-4">
              <div className="city-card">
                <div className="city-icon">
                  <i className="fas fa-anchor"></i>
                </div>
                <h3>Kocaeli Hasarlı Araç Alan</h3>
                <p>İzmit merkezli hızlı hizmet. Tersane ve sanayi araçları dahil.</p>
                <ul className="city-features">
                  <li>İzmit, Gebze, Derince</li>
                  <li>Körfez, Gölcük, Kandıra</li>
                  <li>Ticari araç uzmanı</li>
                </ul>
                <a href="/kocaeli/" className="btn btn-outline-primary">Kocaeli Detay</a>
              </div>
            </div>
            <div className="col-md-4">
              <div className="city-card">
                <div className="city-icon">
                  <i className="fas fa-leaf"></i>
                </div>
                <h3>Sakarya Hasarlı Araç Alan</h3>
                <p>Adapazarı merkezli çevre ilçelerde kapsamlı hizmet ağı.</p>
                <ul className="city-features">
                  <li>Adapazarı, Serdivan, Erenler</li>
                  <li>Karasu, Karapürçek, Sapanca</li>
                  <li>Tarım araçları dahil</li>
                </ul>
                <a href="/sakarya/" className="btn btn-outline-primary">Sakarya Detay</a>
              </div>
            </div>
            <div className="col-md-4">
              <div className="city-card">
                <div className="city-icon">
                  <i className="fas fa-water"></i>
                </div>
                <h3>Balıkesir Hasarlı Araç Alan</h3>
                <p>Bandırma limanı bölgesi dahil geniş coğrafyada hizmet.</p>
                <ul className="city-features">
                  <li>Merkez, Bandırma, Edremit</li>
                  <li>Ayvalık, Gönen, Burhaniye</li>
                  <li>Denizcilik araçları</li>
                </ul>
                <a href="/balikesir/" className="btn btn-outline-primary">Balıkesir Detay</a>
              </div>
            </div>
            <div className="col-md-4">
              <div className="city-card">
                <div className="city-icon">
                  <i className="fas fa-wine-bottle"></i>
                </div>
                <h3>Tekirdağ Hasarlı Araç Alan</h3>
                <p>Çorlu sanayi bölgesi ve çevre ilçelerde uzman hizmet.</p>
                <ul className="city-features">
                  <li>Çorlu, Çerkezköy, Merkez</li>
                  <li>Malkara, Hayrabolu, Şarköy</li>
                  <li>Lojistik araçları</li>
                </ul>
                <a href="/tekirdag/" className="btn btn-outline-primary">Tekirdağ Detay</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hizmetlerimiz Section */}
      <section className="services-section py-5 bg-white">
        <div className="container">
          <header className="text-center mb-5">
            <h2 className="fw-bold display-6 text-primary">
              <span className="text-warning">Marmara Geneli</span> Tüm Araç Alım Hizmetlerimiz
            </h2>
            <p className="lead text-muted">
              Nakit Ödeme • Yasal Süreçlere Uygun • 24 Saatte İşlem
            </p>
          </header>
          <div className="row g-4 justify-content-center">
            <div className="col-md-4">
              <article className="service-card h-100 p-4 text-center shadow-sm border-0">
                <i className="fas fa-car-crash fa-3x mb-3 text-primary"></i>
                <h3 className="h5 fw-semibold mb-2">Hasarlı Araç Alımı</h3>
                <p className="mb-3">Hasar durumu ne olursa olsun nakit ödeme ile anında alım</p>
                <a href="/hizmetler/hasarli-arac-alan/" className="btn btn-outline-primary btn-sm">Detaylı Bilgi</a>
              </article>
            </div>
            <div className="col-md-4">
              <article className="service-card h-100 p-4 text-center shadow-sm border-0">
                <i className="fas fa-exclamation-triangle fa-3x mb-3 text-danger"></i>
                <h3 className="h5 fw-semibold mb-2">Kazalı Araç Alımı</h3>
                <p className="mb-3">Kaza geçirmiş araçları uzman ekspertiz ile değerinde alıyoruz</p>
                <a href="/hizmetler/kazali-arac-alan/" className="btn btn-outline-primary btn-sm">Detaylı Bilgi</a>
              </article>
            </div>
            <div className="col-md-4">
              <article className="service-card h-100 p-4 text-center shadow-sm border-0">
                <i className="fas fa-shield-alt fa-3x mb-3 text-success"></i>
                <h3 className="h5 fw-semibold mb-2">Pert Araç Alımı</h3>
                <p className="mb-3">Sigorta şirketlerinden pert çıkmış araçların profesyonel alımı</p>
                <a href="/hizmetler/pert-arac-alan/" className="btn btn-outline-primary btn-sm">Detaylı Bilgi</a>
              </article>
            </div>
            <div className="col-md-4">
              <article className="service-card h-100 p-4 text-center shadow-sm border-0">
                <i className="fas fa-cog fa-3x mb-3 text-warning"></i>
                <h3 className="h5 fw-semibold mb-2">Motor Aralı Araç Alımı</h3>
                <p className="mb-3">Motor arızalı ve mekanik sorunlu araçları onarım maliyeti hesaplayarak alıyoruz</p>
                <a href="/hizmetler/motor-arali-arac-alan/" className="btn btn-outline-primary btn-sm">Detaylı Bilgi</a>
              </article>
            </div>
            <div className="col-md-4">
              <article className="service-card h-100 p-4 text-center shadow-sm border-0">
                <i className="fas fa-fire fa-3x mb-3 text-danger"></i>
                <h3 className="h5 fw-semibold mb-2">Yanmış Araç Alımı</h3>
                <p className="mb-3">Yangın hasarı görmüş araçları durumuna göre değerlendirip alıyoruz</p>
                <a href="/hizmetler/yanmis-arac-alan/" className="btn btn-outline-primary btn-sm">Detaylı Bilgi</a>
              </article>
            </div>
            <div className="col-md-4">
              <article className="service-card h-100 p-4 text-center shadow-sm border-0">
                <i className="fas fa-recycle fa-3x mb-3 text-info"></i>
                <h3 className="h5 fw-semibold mb-2">Hurda Araç Alımı</h3>
                <p className="mb-3">Eski ve kullanım ömrü dolmuş araçları geri dönüşüm için alıyoruz</p>
                <a href="/hizmetler/hurda-arac-alan/" className="btn btn-outline-primary btn-sm">Detaylı Bilgi</a>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* Süreç Section */}
      <section id="surec" className="process-timeline py-5 bg-light">
        <div className="container position-relative">
          <header className="text-center mb-5">
            <h2 className="fw-bold display-6 text-primary">
              Marmara Hasarlı Araç Alım Satımı Sürecimiz — <span className="text-danger">4 Adımda Tamam!</span>
            </h2>
            <p className="lead text-muted">
              Başvurudan <strong>nakit ödemeye</strong> kadar tüm aşamalar burada.
            </p>
          </header>
          <div className="timeline d-flex flex-column flex-md-row justify-content-between gap-5">
            <div className="timeline-step text-center flex-fill">
              <div className="timeline-icon mx-auto mb-3"><i className="fas fa-phone-volume"></i></div>
              <h3 className="h5 fw-semibold">1. Bize Ulaşın</h3>
              <p className="small mb-0">7/24 çağrı merkezi | WhatsApp fotoğraf gönder | 6 şehirde hizmet.</p>
            </div>
            <div className="timeline-step text-center flex-fill">
              <div className="timeline-icon mx-auto mb-3"><i className="fas fa-search-location"></i></div>
              <h3 className="h5 fw-semibold">2. Ücretsiz Ekspertiz</h3>
              <p className="small mb-0">Marmara genelinde yerinde inceleme + pert/hasar raporu hazırlığı.</p>
            </div>
            <div className="timeline-step text-center flex-fill">
              <div className="timeline-icon mx-auto mb-3"><i className="fas fa-file-signature"></i></div>
              <h3 className="h5 fw-semibold">3. Teklif &amp; Onay</h3>
              <p className="small mb-0">Piyasa üstü <strong>en iyi fiyat</strong>; onayınızla süreç başlar.</p>
            </div>
            <div className="timeline-step text-center flex-fill">
              <div className="timeline-icon mx-auto mb-3"><i className="fas fa-hand-holding-usd"></i></div>
              <h3 className="h5 fw-semibold">4. Noter Satışı &amp; Nakit</h3>
              <p className="small mb-0">Noter huzurunda devir → <strong>anında nakit/EFT</strong>.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Bilmeniz Gerekenler */}
      <section className="tip-callout py-4 bg-light">
        <div className="container text-center">
          <h5>Marmara Bölgesi - Bilmeniz Gerekenler</h5>
          <p>
            <span><strong>7/24 Marmara hasarlı araç alan yerlerimiz</strong> ile size en yakın ekspertiz ekibini anında yönlendiriyoruz.</span>
            <span><strong>Marmara hasarlı araç alan firmalar</strong> olarak noter onaylı devir ve ücretsiz çekici hizmeti sunuyoruz.</span>
            <span>"<em>Hasarlı aracımı satmak istiyorum</em>" diyen herkese WhatsApp üzerinden <strong>30 dakikada nakit teklif</strong> garantisi veriyoruz.</span>
            <span><strong>Marmara oto alım satım</strong> sürecimizin tüm adımlarını tek elden takip edin.</span>
          </p>
        </div>
      </section>

      {/* Müşteri Yorumları */}
      <section id="referanslar" className="testimonials-section py-5 bg-white">
        <div className="container">
          <header className="text-center mb-5">
            <h2 className="fw-bold display-6 text-primary">
              Marmara Hasarlı Araç Alanlar &amp; Alım Satımı <i className="fas fa-heart text-danger"></i> Mutlu Müşterilerimiz
            </h2>
            <p className="text-muted lead">Gerçek yorumlar, gerçek <strong>sosyal kanıt</strong>.</p>
          </header>
          <div className="row g-4 justify-content-center">
            <article className="col-md-4">
              <figure className="testimonial-card p-4 h-100 bg-white rounded shadow-sm text-center">
                <div className="mb-2 text-warning fs-5">
                  <i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i>
                  <i className="fas fa-star"></i><i className="fas fa-star"></i>
                </div>
                <blockquote className="blockquote mb-3 small">
                  "İstanbul'dan aradım, 30 dakikada fiyat verdiler, noterde anında ödeme aldım. Marmara'da hasarlı araç alan en güvenilir ekip!"
                </blockquote>
                <figcaption className="blockquote-footer mt-auto">Ahmet K. – Kadıköy / İstanbul</figcaption>
              </figure>
            </article>
            <article className="col-md-4">
              <figure className="testimonial-card p-4 h-100 bg-white rounded shadow-sm text-center">
                <div className="mb-2 text-warning fs-5">
                  <i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i>
                  <i className="fas fa-star"></i><i className="fas fa-star"></i>
                </div>
                <blockquote className="blockquote mb-3 small">
                  "Bursa'dan kazalı aracımı sattım; çekici ücreti yok, <span className="text-success">24 saat içinde</span> hesabıma EFT geldi."
                </blockquote>
                <figcaption className="blockquote-footer mt-auto">Fatma Y. – Osmangazi / Bursa</figcaption>
              </figure>
            </article>
            <article className="col-md-4">
              <figure className="testimonial-card p-4 h-100 bg-white rounded shadow-sm text-center">
                <div className="mb-2 text-warning fs-5">
                  <i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i>
                  <i className="fas fa-star"></i><i className="fas fa-star"></i>
                </div>
                <blockquote className="blockquote mb-3 small">
                  "Kocaeli'nden pert aracımı sattım, rakipsiz fiyat verdiler. Tek kelimeyle süper hizmet!"
                </blockquote>
                <figcaption className="blockquote-footer mt-auto">Mehmet S. – İzmit / Kocaeli</figcaption>
              </figure>
            </article>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-5 contact-cta text-center text-white" style={{background: 'linear-gradient(to right, #111c2f, #3b5360)'}}>
        <div className="container">
          <h5 className="text-warning fw-semibold mb-2">7 / 24 BİZE ULAŞIN... MARMARA FARKINI KEŞFEDİN...</h5>
          <h2 className="display-5 fw-bold mb-1">BİZE ULAŞIN</h2>
          <h1 className="display-4 fw-bold text-danger mb-4">0 (536) 929 86 06</h1>
          <p className="lead mb-4">
            Sizlere Marmara bölgesi hakkımızda pek çok bilgi verdik,
            <span className="fw-bold text-warning"> 0 (536) 929 86 06</span>
            numaralı telefonumuzdan bizi aramadan hasarlı, kazalı, pert, motor aralı, yanmış aracınızı satmayın...
            <span className="text-danger fw-bold">En iyi teklifi yakalayın…</span>
          </p>
          <a 
            href="https://wa.me/905369298606" 
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-success btn-lg px-4 py-2 shadow"
            onClick={handleWhatsAppClick}
          >
            <i className="fab fa-whatsapp me-2"></i> WHATSAPP
          </a>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="sales-guide-section py-5 bg-white" itemScope itemType="https://schema.org/FAQPage">
        <div className="container">
          <h2 className="fw-bold mb-4 text-center">
            Sık Sorulan Sorular – Marmara Hasarlı Araç Alanlar &amp; Alım Satımı
          </h2>

          <div className="accordion" id="faqAccordion">
            <div className="accordion-item" itemScope itemProp="mainEntity" itemType="https://schema.org/Question">
              <h2 className="accordion-header" id="faq1-heading">
                <button className="accordion-button collapsed" type="button"
                        data-bs-toggle="collapse" data-bs-target="#faq1"
                        aria-expanded="false" aria-controls="faq1"
                        itemProp="name">
                  Marmara bölgesinde hasarlı araç alan yerler nerede bulunur?
                </button>
              </h2>
              <div id="faq1" className="accordion-collapse collapse" aria-labelledby="faq1-heading" data-bs-parent="#faqAccordion">
                <div className="accordion-body" itemScope itemProp="acceptedAnswer" itemType="https://schema.org/Answer">
                  <p itemProp="text">
                    İstanbul, Bursa, Kocaeli, Sakarya, Balıkesir ve Tekirdağ'da şube ve saha ekibimizle 7/24 yanınızdayız. Her şehirde yerel uzman ekiplerimiz bulunmaktadır.
                  </p>
                </div>
              </div>
            </div>

            <div className="accordion-item" itemScope itemProp="mainEntity" itemType="https://schema.org/Question">
              <h2 className="accordion-header" id="faq2-heading">
                <button className="accordion-button collapsed" type="button"
                        data-bs-toggle="collapse" data-bs-target="#faq2"
                        aria-expanded="false" aria-controls="faq2"
                        itemProp="name">
                  Marmara hasarlı araç alan firmalar hangileridir?
                </button>
              </h2>
              <div id="faq2" className="accordion-collapse collapse" aria-labelledby="faq2-heading" data-bs-parent="#faqAccordion">
                <div className="accordion-body" itemScope itemProp="acceptedAnswer" itemType="https://schema.org/Answer">
                  <p itemProp="text">
                    Marmara PERT başta olmak üzere, İstanbul, Bursa, Kocaeli, Sakarya, Balıkesir, Tekirdağ şehirlerinde onaylı ekspertiz ekiplerimiz hizmetinizde.
                  </p>
                </div>
              </div>
            </div>

            <div className="accordion-item" itemScope itemProp="mainEntity" itemType="https://schema.org/Question">
              <h2 className="accordion-header" id="faq3-heading">
                <button className="accordion-button collapsed" type="button"
                        data-bs-toggle="collapse" data-bs-target="#faq3"
                        aria-expanded="false" aria-controls="faq3"
                        itemProp="name">
                  "Hasarlı aracımı satmak istiyorum" ne yapmalıyım?
                </button>
              </h2>
              <div id="faq3" className="accordion-collapse collapse" aria-labelledby="faq3-heading" data-bs-parent="#faqAccordion">
                <div className="accordion-body" itemScope itemProp="acceptedAnswer" itemType="https://schema.org/Answer">
                  <p itemProp="text">
                    Hemen <a href="https://wa.me/905369298606">WhatsApp</a> ile fotoğraf gönderin veya çağrı merkezimizi arayın; 30 dakika içinde Marmara'da teklif alırsınız.
                  </p>
                </div>
              </div>
            </div>

            <div className="accordion-item" itemScope itemProp="mainEntity" itemType="https://schema.org/Question">
              <h2 className="accordion-header" id="faq4-heading">
                <button className="accordion-button collapsed" type="button"
                        data-bs-toggle="collapse" data-bs-target="#faq4"
                        aria-expanded="false" aria-controls="faq4"
                        itemProp="name">
                  Marmara oto alım satım nasıl yapılıyor?
                </button>
              </h2>
              <div id="faq4" className="accordion-collapse collapse" aria-labelledby="faq4-heading" data-bs-parent="#faqAccordion">
                <div className="accordion-body" itemScope itemProp="acceptedAnswer" itemType="https://schema.org/Answer">
                  <p itemProp="text">
                    Noter onaylı süreçle ekspertiz→teklif→noter→ödeme adımlarını izliyoruz; tüm evrak ve çekici ücretsiz.
                  </p>
                </div>
              </div>
            </div>

            <div className="accordion-item" itemScope itemProp="mainEntity" itemType="https://schema.org/Question">
              <h2 className="accordion-header" id="faq5-heading">
                <button className="accordion-button collapsed" type="button"
                        data-bs-toggle="collapse" data-bs-target="#faq5"
                        aria-expanded="false" aria-controls="faq5"
                        itemProp="name">
                  Hangi şehirlerde hizmet veriyorsunuz?
                </button>
              </h2>
              <div id="faq5" className="accordion-collapse collapse" aria-labelledby="faq5-heading" data-bs-parent="#faqAccordion">
                <div className="accordion-body" itemScope itemProp="acceptedAnswer" itemType="https://schema.org/Answer">
                  <p itemProp="text">
                    İstanbul (39 ilçe), Bursa (merkez ve çevre), Kocaeli (İzmit ve çevre), Sakarya (Adapazarı merkez), Balıkesir (Bandırma dahil), Tekirdağ (Çorlu dahil) şehirlerinde aktif hizmet sunuyoruz.
                  </p>
                </div>
              </div>
            </div>

            <div className="accordion-item" itemScope itemProp="mainEntity" itemType="https://schema.org/Question">
              <h2 className="accordion-header" id="faq6-heading">
                <button className="accordion-button collapsed" type="button"
                        data-bs-toggle="collapse" data-bs-target="#faq6"
                        aria-expanded="false" aria-controls="faq6"
                        itemProp="name">
                  Motor aralı araç da alıyor musunuz?
                </button>
              </h2>
              <div id="faq6" className="accordion-collapse collapse" aria-labelledby="faq6-heading" data-bs-parent="#faqAccordion">
                <div className="accordion-body" itemScope itemProp="acceptedAnswer" itemType="https://schema.org/Answer">
                  <p itemProp="text">
                    Evet, motor aralı, yanmış, pert, kazalı, hasarlı tüm araç türlerini değerinde alıyoruz. Uzman ekibimiz her durumu değerlendirir.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        .hero-banner {
          min-height: 100vh;
          background: linear-gradient(
            135deg,
            rgba(30, 64, 175, 0.9),
            rgba(59, 130, 246, 0.9)
          ),
          url('/marmara-hero-bg.jpg') center/cover;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          color: white;
          position: relative;
          overflow: hidden;
        }

        .hero-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.3);
        }

        .hero-content {
          position: relative;
          z-index: 2;
          max-width: 800px;
          padding: 0 20px;
        }

        .hero-tagline {
          font-size: 16px;
          font-weight: 600;
          margin-bottom: 1rem;
          opacity: 0.9;
        }

        .highlight-text {
          background: linear-gradient(90deg, #FFD700, #FFA500);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          font-weight: 700;
        }

        .intro-text {
          font-size: 18px;
          line-height: 1.7;
          margin-bottom: 2rem;
        }

        .quick-links {
          max-width: 800px;
          margin: 0 auto;
        }

        .ql-card {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 15px 20px;
          background: white;
          border-radius: 10px;
          text-decoration: none;
          color: #333;
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
          transition: all 0.3s ease;
          min-width: 180px;
        }

        .ql-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 25px rgba(30, 64, 175, 0.15);
          color: #1e40af;
        }

        .ql-card.whatsapp:hover {
          color: #25D366;
        }

        .ql-card i {
          font-size: 20px;
          color: #1e40af;
        }

        .ql-card.whatsapp i {
          color: #25D366;
        }

        .pain-card {
          background: linear-gradient(135deg, #ffffff 0%, #f8fafc 100%);
          border-radius: 15px;
          transition: all 0.3s ease;
          border: 1px solid rgba(30, 64, 175, 0.1);
        }

        .pain-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 40px rgba(30, 64, 175, 0.15);
          border-color: rgba(30, 64, 175, 0.3);
        }

        .city-card {
          background: white;
          padding: 30px;
          border-radius: 15px;
          text-align: center;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
          transition: all 0.3s ease;
          height: 100%;
        }

        .city-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 40px rgba(30, 64, 175, 0.15);
        }

        .city-icon {
          color: #1e40af;
          font-size: 3rem;
          margin-bottom: 20px;
        }

        .city-card h3 {
          color: #1a1a1a;
          margin-bottom: 15px;
          font-size: 1.3rem;
        }

        .city-features {
          list-style: none;
          padding: 0;
          margin: 20px 0;
        }

        .city-features li {
          padding: 5px 0;
          color: #666;
          position: relative;
          padding-left: 20px;
        }

        .city-features li::before {
          content: '✓';
          position: absolute;
          left: 0;
          color: #1e40af;
          font-weight: bold;
        }

        .service-card {
          background: linear-gradient(135deg, #ffffff 0%, #f8fafc 100%);
          border-radius: 15px;
          transition: all 0.3s ease;
          border: 1px solid rgba(0, 0, 0, 0.1);
        }

        .service-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
        }

        .timeline {
          position: relative;
        }

        .timeline-step {
          position: relative;
        }

        .timeline-icon {
          width: 80px;
          height: 80px;
          background: linear-gradient(135deg, #1e40af, #3b82f6);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 1.5rem;
          box-shadow: 0 10px 30px rgba(30, 64, 175, 0.3);
        }

        .testimonial-card {
          transition: all 0.3s ease;
          border: 1px solid rgba(0, 0, 0, 0.1);
        }

        .testimonial-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 35px rgba(30, 64, 175, 0.15);
        }

        .tip-callout {
          background: linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%);
        }

        .tip-callout h5 {
          color: #1e40af;
          font-weight: 600;
          margin-bottom: 20px;
        }

        .tip-callout p {
          max-width: 1000px;
          margin: 0 auto;
          line-height: 1.8;
        }

        .tip-callout span {
          display: inline-block;
          margin: 0 10px 10px 0;
          padding: 8px 12px;
          background: rgba(30, 64, 175, 0.1);
          border-radius: 8px;
          border-left: 4px solid #1e40af;
        }

        .accordion-button {
          font-weight: 600;
          color: #1a1a1a;
        }

        .accordion-button:not(.collapsed) {
          background-color: #eff6ff;
          border-color: #1e40af;
          color: #1e40af;
        }

        @media (max-width: 768px) {
          .quick-links {
            flex-direction: column;
            align-items: center;
          }

          .ql-card {
            width: 100%;
            max-width: 300px;
            justify-content: center;
          }

          .timeline {
            flex-direction: column;
          }

          .city-features {
            text-align: left;
          }
        }
      `}</style>
    </Layout>
  );
};

export default MarmaraHomepage;