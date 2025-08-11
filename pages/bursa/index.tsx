import React, { useEffect } from 'react';
import { NextSeo } from 'next-seo';
import Layout from '../../components/Layout';
import { conversions } from '../../lib/gtag';

const BursaPage: React.FC = () => {
  useEffect(() => {
    conversions.PAGE_VIEW('bursa');
  }, []);

  const handlePhoneClick = () => {
    conversions.PHONE_CALL();
  };

  const handleWhatsAppClick = () => {
    conversions.WHATSAPP_CLICK();
  };

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Bursa Hasarlı Araç Alan",
    "description": "Bursa'da hasarlı araç alımı yapan güvenilir firma",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Bursa",
      "addressRegion": "Bursa",
      "addressCountry": "TR"
    },
    "telephone": "+905369298606",
    "email": "info@marmarapert.com",
    "url": "https://yoursite.com/bursa/",
    "openingHours": "Mo-Su 00:00-23:59",
    "areaServed": {
      "@type": "City",
      "name": "Bursa"
    },
    "serviceArea": {
      "@type": "GeoCircle",
      "geoMidpoint": {
        "@type": "GeoCoordinates",
        "latitude": 40.1885,
        "longitude": 29.0610
      },
      "geoRadius": "50000"
    }
  };

  return (
    <Layout>
      <NextSeo
        title="Bursa Hasarlı Araç Alan | Osmangazi Nilüfer Yıldırım - Anında Nakit"
        description="Bursa'da hasarlı araç alımı yapan güvenilir firma. Osmangazi, Nilüfer, Yıldırım ilçelerinde ücretsiz ekspertiz ve anında nakit ödeme. Sanayi araçları uzmanı."
        canonical="https://yoursite.com/bursa/"
        openGraph={{
          title: 'Bursa Hasarlı Araç Alan | Osmangazi Nilüfer Yıldırım',
          description: 'Bursa\'da hasarlı araç alımı yapan güvenilir firma. Sanayi bölgesi avantajı ile hızlı değerlendirme.',
          images: [
            {
              url: '/bursa-og.jpg',
              width: 1200,
              height: 630,
              alt: 'Bursa Hasarlı Araç Alan',
            },
          ],
        }}
        additionalJsonLd={structuredData}
      />

      {/* Hero Section */}
      <section className="hero city-hero bursa-hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="fade-in visible">
            Bursa'da Hasarlı Araç Alımı
          </h1>
          <p className="fade-in delay-1 visible">
            Osmangazi, Nilüfer, Yıldırım'da sanayi araçları dahil 7/24 hizmet. Ücretsiz çekici ve anında nakit ödeme.
          </p>
          <div className="city-highlights">
            <div className="highlight-item">
              <i className="fas fa-industry"></i>
              <span>Sanayi Araçları</span>
            </div>
            <div className="highlight-item">
              <i className="fas fa-clock"></i>
              <span>30 Dk Ekspertiz</span>
            </div>
            <div className="highlight-item">
              <i className="fas fa-money-bill-wave"></i>
              <span>Anında Ödeme</span>
            </div>
          </div>
          <div className="hero-buttons fade-in delay-2 visible">
            <a href="tel:+905369298606" className="btn-hero call-btn" onClick={handlePhoneClick}>
              📞 Bursa'dan Ara
            </a>
            <a href="https://wa.me/905369298606" className="btn-hero whatsapp-btn" target="_blank" rel="noopener noreferrer" onClick={handleWhatsAppClick}>
              WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Bursa Özel Avantajlar */}
      <section className="city-advantages">
        <div className="container">
          <h2 className="section-title">Bursa'da <span>Özel Avantajlarımız</span></h2>
          <div className="advantages-grid">
            <div className="advantage-card">
              <div className="advantage-icon">
                <i className="fas fa-industry"></i>
              </div>
              <h3>Sanayi Bölgesi Uzmanı</h3>
              <p>Bursa'nın güçlü sanayi altyapısına uygun olarak ticari ve sanayi araçlarında uzmanlaştık.</p>
              <ul className="district-list">
                <li>Organize Sanayi Bölgesi</li>
                <li>DOSAB ve BUSAD</li>
                <li>Oto yan sanayi</li>
                <li>Tekstil sanayi araçları</li>
              </ul>
            </div>

            <div className="advantage-card">
              <div className="advantage-icon">
                <i className="fas fa-map-marked-alt"></i>
              </div>
              <h3>Tüm İlçelerde Hizmet</h3>
              <p>Osmangazi, Nilüfer, Yıldırım merkez ilçeleri ve çevre ilçelerde tam kapsamlı hizmet.</p>
              <ul className="service-list">
                <li>Osmangazi merkez ofis</li>
                <li>Nilüfer sanayi ekibi</li>
                <li>Yıldırım çekici merkezi</li>
                <li>İnegöl, Gemlik şubeleri</li>
              </ul>
            </div>

            <div className="advantage-card">
              <div className="advantage-icon">
                <i className="fas fa-truck-loading"></i>
              </div>
              <h3>Ticari Araç Uzmanı</h3>
              <p>Bursa'nın lojistik merkezi konumu ile ticari araç değerlendirmesinde uzman ekibimiz.</p>
              <ul className="office-list">
                <li>Kamyon ve TIR uzmanı</li>
                <li>Minibüs ve midibüs</li>
                <li>İş makinesi değerlendirme</li>
                <li>Ağır vasıta ekspertizi</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Hizmet Verdiğimiz Bursa İlçeleri */}
      <section className="districts-section">
        <div className="container">
          <h2 className="section-title">Hizmet Verdiğimiz <span>Bursa İlçeleri</span></h2>
          <div className="districts-grid">
            <div className="district-group">
              <h3>Merkez İlçeler</h3>
              <ul>
                <li>Osmangazi</li>
                <li>Nilüfer</li>
                <li>Yıldırım</li>
                <li>Gürsu</li>
                <li>Kestel</li>
              </ul>
            </div>

            <div className="district-group">
              <h3>Çevre İlçeler</h3>
              <ul>
                <li>İnegöl</li>
                <li>Gemlik</li>
                <li>Mudanya</li>
                <li>Orhangazi</li>
                <li>İznik</li>
                <li>Karacabey</li>
                <li>Mustafakemalpaşa</li>
                <li>Büyükorhan</li>
                <li>Harmancık</li>
                <li>Keles</li>
                <li>Orhaneli</li>
                <li>Yenişehir</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Bursa'ya Özel Hizmetler */}
      <section className="special-services">
        <div className="container">
          <h2 className="section-title">Bursa'ya <span>Özel Hizmetler</span></h2>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-industry"></i>
              </div>
              <h3>Sanayi Araçları</h3>
              <p>Organize sanayi bölgelerindeki işletme araçları, forklift, iş makineleri dahil tüm sanayi araçları.</p>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-shipping-fast"></i>
              </div>
              <h3>Lojistik Araçları</h3>
              <p>Kamyon, TIR, çekici, dorse gibi ağır tonajlı araçlarda uzman değerlendirme ve hızlı işlem.</p>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-cut"></i>
              </div>
              <h3>Tekstil Sanayi</h3>
              <p>Bursa'nın tekstil merkezi olma özelliği ile tekstil sanayi araçlarında özel ekspertiz hizmeti.</p>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-clock"></i>
              </div>
              <h3>Vardiya Sistemi</h3>
              <p>Sanayi işletmelerinin çalışma saatlerine uygun gece vardiyası da dahil esnek hizmet saatleri.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Süreç Adımları */}
      <section className="process-steps bursa-process">
        <div className="container">
          <h2 className="section-title">Bursa'da <span>4 Adımda Satış</span></h2>
          <div className="steps-timeline">
            <div className="step">
              <div className="step-number">1</div>
              <div className="step-content">
                <h3>İlçe Bildirimi</h3>
                <p>Osmangazi, Nilüfer, Yıldırım veya hangi ilçede olduğunuzu WhatsApp'tan bildirin.</p>
              </div>
            </div>

            <div className="step">
              <div className="step-number">2</div>
              <div className="step-content">
                <h3>Sanayi Uzmanı Geliyor</h3>
                <p>Bursa sanayi araçları konusunda uzman ekibimiz 45 dakikada yanınızda.</p>
              </div>
            </div>

            <div className="step">
              <div className="step-number">3</div>
              <div className="step-content">
                <h3>Profesyonel Ekspertiz</h3>
                <p>Sanayi ve ticari araç standartlarına uygun detaylı ekspertiz raporu.</p>
              </div>
            </div>

            <div className="step">
              <div className="step-number">4</div>
              <div className="step-content">
                <h3>Anında Ödeme</h3>
                <p>Noter işlemleri ve ödeme aynı gün. Ağır tonajlı çekici ile araç alımı.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Müşteri Yorumları */}
      <section className="testimonials-city">
        <div className="container">
          <h2 className="section-title">Bursa'dan <span>Müşteri Yorumları</span></h2>
          <div className="testimonials-wrapper">
            <div className="testimonial-card">
              <div className="stars">★★★★★</div>
              <blockquote>
                "Osmangazi'deki fabrikamızın hasarlı kamyonunu aldılar, profesyonel yaklaşım sergilediler."
              </blockquote>
              <p className="customer">— İbrahim Ç. – Osmangazi / Bursa</p>
            </div>

            <div className="testimonial-card">
              <div className="stars">★★★★★</div>
              <blockquote>
                "Nilüfer'de kaza yapan aracımı aynı gün sattım, hiç beklemeden nakit aldım."
              </blockquote>
              <p className="customer">— Ayşe K. – Nilüfer / Bursa</p>
            </div>

            <div className="testimonial-card">
              <div className="stars">★★★★☆</div>
              <blockquote>
                "Yıldırım'da sanayi aracı konusunda gerçekten uzmanlar, işlerini iyi biliyorlar."
              </blockquote>
              <p className="customer">— Mustafa T. – Yıldırım / Bursa</p>
            </div>
          </div>
        </div>
      </section>

      {/* İletişim Bilgileri */}
      <section className="contact-bursa">
        <div className="container">
          <div className="contact-content">
            <div className="contact-info">
              <h2>Bursa'dan Bize Ulaşın</h2>
              <div className="contact-details">
                <div className="contact-item">
                  <i className="fas fa-phone-alt"></i>
                  <div>
                    <strong>Telefon</strong>
                    <a href="tel:+905369298606" onClick={handlePhoneClick}>0 (536) 929 86 06</a>
                  </div>
                </div>
                <div className="contact-item">
                  <i className="fas fa-whatsapp"></i>
                  <div>
                    <strong>WhatsApp</strong>
                    <a href="https://wa.me/905369298606" target="_blank" rel="noopener noreferrer" onClick={handleWhatsAppClick}>
                      Mesaj Gönder
                    </a>
                  </div>
                </div>
                <div className="contact-item">
                  <i className="fas fa-clock"></i>
                  <div>
                    <strong>Çalışma Saatleri</strong>
                    <span>7/24 Kesintisiz + Vardiya Sistemi</span>
                  </div>
                </div>
                <div className="contact-item">
                  <i className="fas fa-industry"></i>
                  <div>
                    <strong>Uzmanlık Alanı</strong>
                    <span>Sanayi ve Ticari Araçlar</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="contact-map">
              <div className="map-placeholder">
                <i className="fas fa-map-marked-alt"></i>
                <h3>Bursa Genelinde Hizmet</h3>
                <p>Tüm ilçelerde sanayi araçları uzmanı mobil ekibimiz. Size en yakın uzman yolda!</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        .city-hero.bursa-hero {
          background: linear-gradient(
            135deg,
            rgba(34, 197, 94, 0.9),
            rgba(22, 163, 74, 0.9)
          ),
          url('/bursa-bg.jpg') center/cover;
        }

        .city-highlights {
          display: flex;
          justify-content: center;
          gap: 30px;
          margin: 30px 0 40px;
          flex-wrap: wrap;
        }

        .highlight-item {
          display: flex;
          align-items: center;
          gap: 8px;
          background: rgba(255, 255, 255, 0.2);
          padding: 10px 20px;
          border-radius: 25px;
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.3);
        }

        .city-advantages {
          padding: 80px 0;
          background: linear-gradient(135deg, #f0fdf4 0%, #ffffff 100%);
        }

        .advantages-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 30px;
          margin-top: 50px;
        }

        .advantage-card {
          background: white;
          padding: 40px 30px;
          border-radius: 20px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
          transition: all 0.3s ease;
        }

        .advantage-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 40px rgba(34, 197, 94, 0.15);
        }

        .advantage-icon {
          color: #22c55e;
          font-size: 3rem;
          margin-bottom: 20px;
        }

        .districts-section {
          padding: 80px 0;
          background: white;
        }

        .districts-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 40px;
          margin-top: 50px;
        }

        .district-group {
          background: linear-gradient(135deg, #f0fdf4 0%, #ffffff 100%);
          padding: 40px 30px;
          border-radius: 20px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
        }

        .district-group h3 {
          color: #22c55e;
          font-size: 1.5rem;
          margin-bottom: 25px;
          text-align: center;
          position: relative;
        }

        .district-group h3::after {
          content: '';
          position: absolute;
          bottom: -10px;
          left: 50%;
          transform: translateX(-50%);
          width: 50px;
          height: 3px;
          background: linear-gradient(90deg, #22c55e, #16a34a);
        }

        .special-services {
          padding: 80px 0;
          background: linear-gradient(135d, #f0fdf4 0%, #ffffff 100%);
        }

        .services-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 30px;
          margin-top: 50px;
        }

        .service-card {
          background: white;
          padding: 30px 25px;
          border-radius: 15px;
          text-align: center;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
          transition: all 0.3s ease;
        }

        .service-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 40px rgba(34, 197, 94, 0.15);
        }

        .service-icon {
          color: #22c55e;
          font-size: 2.5rem;
          margin-bottom: 20px;
        }

        .process-steps {
          padding: 80px 0;
          background: white;
        }

        .steps-timeline {
          max-width: 800px;
          margin: 0 auto;
          margin-top: 50px;
        }

        .step {
          display: flex;
          align-items: center;
          margin-bottom: 40px;
          position: relative;
        }

        .step:not(:last-child)::after {
          content: '';
          position: absolute;
          left: 30px;
          top: 70px;
          width: 2px;
          height: 40px;
          background: linear-gradient(to bottom, #22c55e, #16a34a);
        }

        .step-number {
          width: 60px;
          height: 60px;
          background: linear-gradient(135deg, #22c55e, #16a34a);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 1.5rem;
          font-weight: 700;
          margin-right: 30px;
          box-shadow: 0 5px 15px rgba(34, 197, 94, 0.3);
          flex-shrink: 0;
        }

        .testimonials-city {
          padding: 80px 0;
          background: linear-gradient(135deg, #f0fdf4 0%, #ffffff 100%);
        }

        .contact-bursa {
          padding: 80px 0;
          background: linear-gradient(135deg, #064e3b 0%, #047857 100%);
          color: white;
        }

        .contact-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: center;
        }

        .contact-info h2 {
          color: #22c55e;
          margin-bottom: 30px;
          font-size: 2rem;
        }

        .contact-details {
          display: flex;
          flex-direction: column;
          gap: 25px;
        }

        .contact-item {
          display: flex;
          align-items: center;
          gap: 20px;
        }

        .contact-item i {
          color: #22c55e;
          font-size: 1.5rem;
          width: 30px;
        }

        .contact-map {
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .map-placeholder {
          background: rgba(255, 255, 255, 0.1);
          padding: 60px 40px;
          border-radius: 20px;
          text-align: center;
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
        }

        .map-placeholder i {
          color: #22c55e;
          font-size: 4rem;
          margin-bottom: 20px;
        }

        @media (max-width: 768px) {
          .city-highlights {
            gap: 15px;
          }

          .advantages-grid,
          .services-grid {
            grid-template-columns: 1fr;
          }

          .districts-grid {
            grid-template-columns: 1fr;
          }

          .contact-content {
            grid-template-columns: 1fr;
            gap: 40px;
          }

          .step {
            flex-direction: column;
            text-align: center;
            margin-bottom: 50px;
          }

          .step:not(:last-child)::after {
            display: none;
          }

          .step-number {
            margin-right: 0;
            margin-bottom: 20px;
          }
        }
      `}</style>
    </Layout>
  );
};

export default BursaPage;