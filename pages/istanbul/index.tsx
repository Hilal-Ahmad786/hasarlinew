import React, { useEffect } from 'react';
import { NextSeo } from 'next-seo';
import Layout from '../../components/Layout';
import { conversions } from '../../lib/gtag';

const IstanbulPage: React.FC = () => {
  useEffect(() => {
    conversions.PAGE_VIEW('istanbul');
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
    "name": "Hasarlı Araç Alan İstanbul",
    "description": "İstanbul'da hasarlı araç alımı yapan güvenilir firma",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "İstanbul",
      "addressRegion": "İstanbul",
      "addressCountry": "TR"
    },
    "telephone": "+905369298606",
    "email": "info@siteniz.com",
    "url": "https://yoursite.com/istanbul/",
    "openingHours": "Mo-Su 00:00-23:59",
    "areaServed": {
      "@type": "City",
      "name": "İstanbul"
    },
    "serviceArea": {
      "@type": "GeoCircle",
      "geoMidpoint": {
        "@type": "GeoCoordinates",
        "latitude": 41.0082,
        "longitude": 28.9784
      },
      "geoRadius": "50000"
    }
  };

  return (
    <Layout>
      <NextSeo
        title="İstanbul Hasarlı Araç Alan | Anında Nakit Ödeme - 7/24 Hizmet"
        description="İstanbul'da hasarlı araç alımı yapan güvenilir firma. Anadolu ve Avrupa yakasında ücretsiz ekspertiz ve anında nakit ödeme. Noter işlemleri dahil."
        canonical="https://yoursite.com/istanbul/"
        openGraph={{
          title: 'İstanbul Hasarlı Araç Alan | Anında Nakit Ödeme',
          description: 'İstanbul\'da hasarlı araç alımı yapan güvenilir firma. Anadolu ve Avrupa yakasında ücretsiz ekspertiz.',
          images: [
            {
              url: '/istanbul-og.jpg',
              width: 1200,
              height: 630,
              alt: 'İstanbul Hasarlı Araç Alan',
            },
          ],
        }}
        additionalJsonLd={structuredData}
      />

      {/* Hero Section */}
      <section className="hero city-hero istanbul-hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="fade-in visible">
            İstanbul'da Hasarlı Araç Alımı
          </h1>
          <p className="fade-in delay-1 visible">
            Anadolu ve Avrupa yakasında 7/24 hizmet. Ücretsiz çekici ve anında nakit ödeme.
          </p>
          <div className="city-highlights">
            <div className="highlight-item">
              <i className="fas fa-map-marked-alt"></i>
              <span>Tüm İlçelerde Hizmet</span>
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
              📞 İstanbul'dan Ara
            </a>
            <a href="https://wa.me/905369298606" className="btn-hero whatsapp-btn" target="_blank" rel="noopener noreferrer" onClick={handleWhatsAppClick}>
              WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* İstanbul Özel Avantajlar */}
      <section className="city-advantages">
        <div className="container">
          <h2 className="section-title">İstanbul'da <span>Özel Avantajlarımız</span></h2>
          <div className="advantages-grid">
            <div className="advantage-card">
              <div className="advantage-icon">
                <i className="fas fa-city"></i>
              </div>
              <h3>39 İlçede Hizmet</h3>
              <p>Fatih'ten Çekmeköy'e, Beylikdüzü'nden Şile'ye kadar tüm İstanbul'da ekspertiz hizmeti.</p>
              <ul className="district-list">
                <li>Kadıköy, Beşiktaş, Şişli</li>
                <li>Beyoğlu, Fatih, Bakırköy</li>
                <li>Üsküdar, Maltepe, Kartal</li>
                <li>Pendik, Tuzla, Sultanbeyli</li>
              </ul>
            </div>

            <div className="advantage-card">
              <div className="advantage-icon">
                <i className="fas fa-traffic-light"></i>
              </div>
              <h3>Trafik Çözümü</h3>
              <p>İstanbul trafiğine özel planlama ile en hızlı rotalardan size ulaşıyoruz.</p>
              <ul className="service-list">
                <li>Köprü geçiş ücreti bizden</li>
                <li>Park sorunu yok</li>
                <li>Trafiğe takılmayan ekip</li>
                <li>Alternatif buluşma noktaları</li>
              </ul>
            </div>

            <div className="advantage-card">
              <div className="advantage-icon">
                <i className="fas fa-building"></i>
              </div>
              <h3>Merkezi Ofislerimiz</h3>
              <p>Anadolu ve Avrupa yakasında ofislerimiz ile size en yakın lokasyondan hizmet.</p>
              <ul className="office-list">
                <li>Avrupa Yakası: Beylikdüzü</li>
                <li>Anadolu Yakası: Ümraniye</li>
                <li>Çekici Park: Hadımköy</li>
                <li>Noter: Şişli, Kadıköy</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Hizmet Verdiğimiz İlçeler */}
      <section className="districts-section">
        <div className="container">
          <h2 className="section-title">Hizmet Verdiğimiz <span>İstanbul İlçeleri</span></h2>
          <div className="districts-grid">
            <div className="district-group">
              <h3>Avrupa Yakası</h3>
              <ul>
                <li>Fatih</li>
                <li>Beyoğlu</li>
                <li>Beşiktaş</li>
                <li>Şişli</li>
                <li>Kağıthane</li>
                <li>Sarıyer</li>
                <li>Eyüpsultan</li>
                <li>Gaziosmanpaşa</li>
                <li>Esenler</li>
                <li>Güngören</li>
                <li>Bakırköy</li>
                <li>Bahçelievler</li>
                <li>Bağcılar</li>
                <li>Küçükçekmece</li>
                <li>Büyükçekmece</li>
                <li>Çatalca</li>
                <li>Silivri</li>
                <li>Beylikdüzü</li>
                <li>Esenyurt</li>
                <li>Avcılar</li>
              </ul>
            </div>

            <div className="district-group">
              <h3>Anadolu Yakası</h3>
              <ul>
                <li>Üsküdar</li>
                <li>Kadıköy</li>
                <li>Maltepe</li>
                <li>Kartal</li>
                <li>Pendik</li>
                <li>Tuzla</li>
                <li>Sultanbeyli</li>
                <li>Sancaktepe</li>
                <li>Çekmeköy</li>
                <li>Ümraniye</li>
                <li>Ataşehir</li>
                <li>Kadıköy</li>
                <li>Beykoz</li>
                <li>Şile</li>
                <li>Agva</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* İstanbul'a Özel Hizmetler */}
      <section className="special-services">
        <div className="container">
          <h2 className="section-title">İstanbul'a <span>Özel Hizmetler</span></h2>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-ship"></i>
              </div>
              <h3>Köprü Geçiş Desteği</h3>
              <p>15 Temmuz, Fatih Sultan Mehmet ve Yavuz Sultan Selim köprülerindeki geçiş ücretleri tarafımızca karşılanır.</p>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-subway"></i>
              </div>
              <h3>Metro Yakını Buluşma</h3>
              <p>Metrobüs ve metro hatlarına yakın lokasyonlarda buluşma imkanı. Ulaşım sorunu yaşamayın.</p>
            </div>

            <div className="service-card">
              <div class="service-icon">
                <i className="fas fa-parking"></i>
              </div>
              <h3>Otopark Çözümü</h3>
              <p>Park yeri bulma derdiniz olmasın. Kapalı otoparklar ve geniş alanlarda buluşma seçenekleri.</p>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-clock"></i>
              </div>
              <h3>Gece Vardiyası</h3>
              <p>İstanbul'un yoğun tempoya uygun gece 00:00 - 06:00 arası da hizmet veriyoruz.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Süreç Adımları */}
      <section className="process-steps istanbul-process">
        <div className="container">
          <h2 className="section-title">İstanbul'da <span>4 Adımda Satış</span></h2>
          <div className="steps-timeline">
            <div className="step">
              <div className="step-number">1</div>
              <div className="step-content">
                <h3>Konum Bildirimi</h3>
                <p>Hangi ilçede olduğunuzu ve aracınızın durumunu WhatsApp'tan bildirin.</p>
              </div>
            </div>

            <div className="step">
              <div className="step-number">2</div>
              <div className="step-content">
                <h3>Uzman Ekip Yolda</h3>
                <p>Size en yakın ekibimiz trafikten kaçarak gelir. Ortalama 45 dakika sürer.</p>
              </div>
            </div>

            <div className="step">
              <div className="step-number">3</div>
              <div className="step-content">
                <h3>Yerinde Ekspertiz</h3>
                <p>Aracınızı detaylı inceleyip anında değer takdiri yapıyoruz.</p>
              </div>
            </div>

            <div className="step">
              <div className="step-number">4</div>
              <div className="step-content">
                <h3>Anında Ödeme</h3>
                <p>Noter işlemleri ve ödeme aynı gün tamamlanır. Çekici ile araç alınır.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Müşteri Yorumları - İstanbul */}
      <section className="testimonials-city">
        <div className="container">
          <h2 className="section-title">İstanbul'dan <span>Müşteri Yorumları</span></h2>
          <div className="testimonials-wrapper">
            <div className="testimonial-card">
              <div className="stars">★★★★★</div>
              <blockquote>
                "Kadıköy'den aradım, 1 saat içinde geldiler. Köprü parasını da ödemedim, çok memnun kaldım."
              </blockquote>
              <p className="customer">— Mehmet Aydın, Kadıköy</p>
            </div>

            <div className="testimonial-card">
              <div className="stars">★★★★★</div>
              <blockquote>
                "Beylikdüzü'nde kaza yaptım, aynı gün hem araç gitti hem param geldi. Süper hizmet!"
              </blockquote>
              <p className="customer">— Elif Demir, Beylikdüzü</p>
            </div>

            <div className="testimonial-card">
              <div className="stars">★★★★☆</div>
              <blockquote>
                "Şişli'de noter işlemlerini hallettiler, hiç uğraşmadım. Profesyonel ekip."
              </blockquote>
              <p className="customer">— Can Özkan, Şişli</p>
            </div>
          </div>
        </div>
      </section>

      {/* İletişim Bilgileri */}
      <section className="contact-istanbul">
        <div className="container">
          <div className="contact-content">
            <div className="contact-info">
              <h2>İstanbul'dan Bize Ulaşın</h2>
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
                    <span>7/24 Kesintisiz Hizmet</span>
                  </div>
                </div>
                <div className="contact-item">
                  <i className="fas fa-map-marker-alt"></i>
                  <div>
                    <strong>Hizmet Alanı</strong>
                    <span>Tüm İstanbul İlçeleri</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="contact-map">
              <div className="map-placeholder">
                <i className="fas fa-map-marked-alt"></i>
                <h3>İstanbul Genelinde Hizmet</h3>
                <p>39 ilçede mobil ekspertiz hizmeti veriyoruz. Size en yakın ekibimiz yolda!</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        .city-hero {
          background: linear-gradient(
            135deg,
            rgba(255, 107, 53, 0.9),
            rgba(247, 147, 30, 0.9)
          ),
          url('/istanbul-bg.jpg') center/cover;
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

        .highlight-item i {
          font-size: 18px;
        }

        .city-advantages {
          padding: 80px 0;
          background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);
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
          box-shadow: 0 20px 40px rgba(255, 107, 53, 0.15);
        }

        .advantage-icon {
          color: #FF6B35;
          font-size: 3rem;
          margin-bottom: 20px;
        }

        .advantage-card h3 {
          color: #1a1a1a;
          margin-bottom: 15px;
          font-size: 1.4rem;
        }

        .advantage-card p {
          color: #666;
          margin-bottom: 20px;
          line-height: 1.6;
        }

        .district-list,
        .service-list,
        .office-list {
          list-style: none;
          padding: 0;
        }

        .district-list li,
        .service-list li,
        .office-list li {
          padding: 8px 0;
          border-bottom: 1px solid #eee;
          color: #555;
          position: relative;
          padding-left: 20px;
        }

        .district-list li::before,
        .service-list li::before,
        .office-list li::before {
          content: '✓';
          position: absolute;
          left: 0;
          color: #FF6B35;
          font-weight: bold;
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
          background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);
          padding: 40px 30px;
          border-radius: 20px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
        }

        .district-group h3 {
          color: #FF6B35;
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
          background: linear-gradient(90deg, #FF6B35, #F7931E);
        }

        .district-group ul {
          list-style: none;
          padding: 0;
          columns: 2;
          column-gap: 20px;
        }

        .district-group li {
          padding: 6px 0;
          color: #555;
          break-inside: avoid;
          position: relative;
          padding-left: 15px;
        }

        .district-group li::before {
          content: '📍';
          position: absolute;
          left: 0;
          font-size: 12px;
        }

        .special-services {
          padding: 80px 0;
          background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);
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
          box-shadow: 0 20px 40px rgba(255, 107, 53, 0.15);
        }

        .service-icon {
          color: #FF6B35;
          font-size: 2.5rem;
          margin-bottom: 20px;
        }

        .service-card h3 {
          color: #1a1a1a;
          margin-bottom: 15px;
          font-size: 1.2rem;
        }

        .service-card p {
          color: #666;
          line-height: 1.6;
          margin-bottom: 0;
          font-size: 14px;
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
          background: linear-gradient(to bottom, #FF6B35, #F7931E);
        }

        .step-number {
          width: 60px;
          height: 60px;
          background: linear-gradient(135deg, #FF6B35, #F7931E);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 1.5rem;
          font-weight: 700;
          margin-right: 30px;
          box-shadow: 0 5px 15px rgba(255, 107, 53, 0.3);
          flex-shrink: 0;
        }

        .step-content h3 {
          color: #1a1a1a;
          margin-bottom: 10px;
          font-size: 1.3rem;
        }

        .step-content p {
          color: #666;
          line-height: 1.6;
          margin-bottom: 0;
        }

        .testimonials-city {
          padding: 80px 0;
          background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);
        }

        .contact-istanbul {
          padding: 80px 0;
          background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);
          color: white;
        }

        .contact-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: center;
        }

        .contact-info h2 {
          color: #FF6B35;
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
          color: #FF6B35;
          font-size: 1.5rem;
          width: 30px;
        }

        .contact-item div {
          display: flex;
          flex-direction: column;
        }

        .contact-item strong {
          color: white;
          font-size: 16px;
          margin-bottom: 5px;
        }

        .contact-item a,
        .contact-item span {
          color: #ccc;
          text-decoration: none;
          transition: color 0.3s ease;
        }

        .contact-item a:hover {
          color: #FF6B35;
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
          color: #FF6B35;
          font-size: 4rem;
          margin-bottom: 20px;
        }

        .map-placeholder h3 {
          color: white;
          margin-bottom: 15px;
          font-size: 1.5rem;
        }

        .map-placeholder p {
          color: #ccc;
          line-height: 1.6;
          margin-bottom: 0;
        }

        @media (max-width: 768px) {
          .city-highlights {
            gap: 15px;
          }

          .highlight-item {
            padding: 8px 15px;
            font-size: 14px;
          }

          .advantages-grid,
          .services-grid {
            grid-template-columns: 1fr;
          }

          .districts-grid {
            grid-template-columns: 1fr;
          }

          .district-group ul {
            columns: 1;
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

export default IstanbulPage;