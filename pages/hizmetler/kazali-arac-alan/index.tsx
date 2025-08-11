import React, { useEffect } from 'react';
import { NextSeo } from 'next-seo';
import Layout from '../../../components/Layout';
import { conversions } from '../../../lib/gtag';

const KazaliAracPage: React.FC = () => {
  useEffect(() => {
    conversions.PAGE_VIEW('kazali_arac_service');
  }, []);

  const handlePhoneClick = () => {
    conversions.PHONE_CALL();
  };

  const handleWhatsAppClick = () => {
    conversions.WHATSAPP_CLICK();
  };

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Marmara Kazalı Araç Alımı",
    "description": "Marmara bölgesinde kazalı araç alımı yapan güvenilir hizmet",
    "provider": {
      "@type": "LocalBusiness",
      "name": "Marmara Kazalı Araç Alan",
      "telephone": "+905369298606",
      "areaServed": ["İstanbul", "Bursa", "Kocaeli", "Sakarya", "Balıkesir", "Tekirdağ"]
    },
    "offers": {
      "@type": "Offer",
      "description": "Kaza sonrası araçlarda 30 dakikada nakit teklif, ücretsiz ekspertiz"
    }
  };

  return (
    <Layout>
      <NextSeo
        title="Marmara Kazalı Araç Alan | Kaza Sonrası Araç Alımı • Marmara PERT"
        description="Marmara kazalı araç alan lider firma! Kaza geçirmiş araçları İstanbul, Bursa, Kocaeli, Sakarya, Balıkesir, Tekirdağ genelinde 30 dakikada ücretsiz ekspertiz ve anında nakit ödeme."
        canonical="https://yoursite.com/hizmetler/kazali-arac-alan/"
        openGraph={{
          title: 'Marmara Kazalı Araç Alan • Kaza Sonrası Araç Alımı',
          description: 'Marmara genelinde kazalı araç alan, kaza sonrası ücretsiz ekspertiz yapan ve anında nakit ödeyen firma.',
          images: [
            {
              url: '/kazali-arac-og.jpg',
              width: 1200,
              height: 630,
              alt: 'Marmara Kazalı Araç Alan',
            },
          ],
        }}
        additionalJsonLd={structuredData}
      />

      {/* Hero Section */}
      <section className="hero-banner-kazali d-flex align-items-center">
        <div className="hero-overlay"></div>
        <div className="container text-white text-center hero-content">
          <p className="hero-tagline text-uppercase">
            Marmara Bölgesi'nde <strong>Kazalı Araç Alan</strong> Güvenilir Merkez
          </p>
          <h1 className="display-5 fw-bold">Marmara Kazalı Araç Alan</h1>
          <h2>
            <span className="highlight-text">30 Dakikada Nakit Teklif</span><br />
            <span className="d-block mt-2">
              Kaza Sonrası • Çarpma • Devrilme Araç Alımında <strong>#1</strong>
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
            Marmara PERT olarak İstanbul, Bursa, Kocaeli, Sakarya, Balıkesir, Tekirdağ genelinde <strong>7/24 kazalı araç alan yerler</strong> ve 
            <strong>kazalı araç alan firmalar</strong> arasında öne çıkıyoruz.  
            Ücretsiz ekspertiz, noter onaylı işlem ve <strong>30 dakikada nakit teklif</strong> garantisiyle
            "<em>Kazalı aracımı satmak istiyorum</em>" diyen herkesi hemen yönlendiriyoruz.
          </p>
        </div>
      </section>

      {/* Kaza Türleri Section */}
      <section className="accident-types py-5 bg-white">
        <div className="container">
          <header className="text-center mb-5">
            <h2 className="fw-bold display-6 text-primary">
              Aldığımız <span className="text-danger">Kaza Türleri</span>
            </h2>
            <p className="lead text-muted">
              Her türlü kaza durumunda <strong>uzman değerlendirme</strong>
            </p>
          </header>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="accident-type-card">
                <div className="accident-icon">
                  <i className="fas fa-car-crash"></i>
                </div>
                <h3>Çarpışma Kazaları</h3>
                <p>Araç-araç, araç-sabit cisim çarpışmaları</p>
                <ul className="accident-list">
                  <li>Ön çarpma kazaları</li>
                  <li>Arka çarpma kazaları</li>
                  <li>Yan çarpışma kazaları</li>
                  <li>Çoklu araç kazaları</li>
                </ul>
              </div>
            </div>
            <div className="col-md-4">
              <div className="accident-type-card">
                <div className="accident-icon">
                  <i className="fas fa-undo"></i>
                </div>
                <h3>Devrilme Kazaları</h3>
                <p>Araç devrilmesi ve takla atma kazaları</p>
                <ul className="accident-list">
                  <li>Yol kenarına devrilme</li>
                  <li>Takla atma kazaları</li>
                  <li>Yandan devrilme</li>
                  <li>Çukura düşme</li>
                </ul>
              </div>
            </div>
            <div className="col-md-4">
              <div className="accident-type-card">
                <div className="accident-icon">
                  <i className="fas fa-road"></i>
                </div>
                <h3>Trafik Kazaları</h3>
                <p>Karayolu ve şehir içi trafik kazaları</p>
                <ul className="accident-list">
                  <li>Kavşak kazaları</li>
                  <li>Otoyol kazaları</li>
                  <li>Park halinde çarpma</li>
                  <li>Şerit değiştirme kazaları</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Kaza Sonrası Süreç */}
      <section className="post-accident-process py-5 bg-light">
        <div className="container">
          <header className="text-center mb-5">
            <h2 className="fw-bold display-6 text-primary">
              Kaza Sonrası <span className="text-danger">Ne Yapmalısınız?</span>
            </h2>
            <p className="lead text-muted">
              Kazadan sonra doğru adımlar <strong>değer kaybını önler</strong>
            </p>
          </header>
          <div className="row g-4">
            <div className="col-md-6">
              <div className="process-card immediate">
                <h3><i className="fas fa-exclamation-triangle"></i> Acil Durum</h3>
                <ul className="process-list">
                  <li>1. Güvenli bölgeye çekin</li>
                  <li>2. 112'yi arayın (gerekirse)</li>
                  <li>3. Polis tutanağı alın</li>
                  <li>4. Fotoğraf çekin</li>
                  <li>5. Sigorta şirketini arayın</li>
                </ul>
              </div>
            </div>
            <div className="col-md-6">
              <div className="process-card assessment">
                <h3><i className="fas fa-phone"></i> Değerlendirme</h3>
                <ul className="process-list">
                  <li>1. Bizi hemen arayın</li>
                  <li>2. Kaza raporunu paylaşın</li>
                  <li>3. Fotoğrafları WhatsApp'tan gönderin</li>
                  <li>4. Lokasyonunuzu bildirin</li>
                  <li>5. 30 dakikada teklif alın</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Neden Biz Section */}
      <section id="neden-biz" className="why-us-section py-5 bg-white">
        <div className="container">
          <header className="text-center mb-5">
            <h2 className="fw-bold display-6 text-primary">
              Neden <span className="text-danger">Kazalı Araç Alan Yerler &amp; Firmalar</span> Marmara PERT?
            </h2>
            <p className="lead text-muted">
              Kaza sonrası <strong>30 dakikada teklif</strong> • 7/24 nakit ödeme garantisi
            </p>
          </header>
          <div className="row g-4 justify-content-center">
            <div className="col-md-3">
              <article className="pain-card h-100 p-4 text-center shadow-sm border-0">
                <i className="fas fa-shield-alt fa-3x mb-3 text-warning"></i>
                <h3 className="h5 fw-semibold mb-2">Kaza Uzmanı</h3>
                <p className="mb-0">
                  Kaza sonrası araç değerlendirmesinde <strong>15 yıllık</strong> deneyim.
                </p>
              </article>
            </div>
            <div className="col-md-3">
              <article className="pain-card h-100 p-4 text-center shadow-sm border-0">
                <i className="fas fa-ambulance fa-3x mb-3 text-warning"></i>
                <h3 className="h5 fw-semibold mb-2">Acil Müdahale</h3>
                <p className="mb-0">
                  Kaza yerinde bile ekspertiz—<br />24 saat acil yardım hattı.
                </p>
              </article>
            </div>
            <div className="col-md-3">
              <article className="pain-card h-100 p-4 text-center shadow-sm border-0">
                <i className="fas fa-file-contract fa-3x mb-3 text-warning"></i>
                <h3 className="h5 fw-semibold mb-2">Sigorta İşlemleri</h3>
                <p className="mb-0">
                  Sigorta şirketiyle koordinasyon—<br />evrak takibi bizden.
                </p>
              </article>
            </div>
            <div className="col-md-3">
              <article className="pain-card h-100 p-4 text-center shadow-sm border-0">
                <i className="fas fa-money-check-alt fa-3x mb-3 text-warning"></i>
                <h3 className="h5 fw-semibold mb-2">Anında Ödeme</h3>
                <p className="mb-0">
                  Sigorta beklemeden <strong>anında nakit</strong>—<br />noter ile güvence.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* Kaza Değerlendirmesi */}
      <section className="damage-assessment py-5 bg-light">
        <div className="container">
          <header className="text-center mb-5">
            <h2 className="fw-bold display-6 text-primary">
              Kaza Hasarı <span className="text-danger">Değerlendirme Kriterleri</span>
            </h2>
          </header>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="criteria-card">
                <h3><i className="fas fa-car"></i> Araç Durumu</h3>
                <ul>
                  <li>Kaza öncesi değer</li>
                  <li>Marka/model/yaş</li>
                  <li>Kilometre durumu</li>
                  <li>Genel bakım durumu</li>
                </ul>
              </div>
            </div>
            <div className="col-md-4">
              <div className="criteria-card">
                <h3><i className="fas fa-wrench"></i> Hasar Seviyesi</h3>
                <ul>
                  <li>Kaportada deformasyon</li>
                  <li>Motor hasarı var mı?</li>
                  <li>Elektrik sistemi</li>
                  <li>Güvenlik sistemi</li>
                </ul>
              </div>
            </div>
            <div className="col-md-4">
              <div className="criteria-card">
                <h3><i className="fas fa-tools"></i> Onarım Maliyeti</h3>
                <ul>
                  <li>Parça değişim maliyeti</li>
                  <li>İşçilik masrafları</li>
                  <li>Boya/kaportaj</li>
                  <li>Tahmini süre</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Müşteri Yorumları */}
      <section id="referanslar" className="testimonials-section py-5 bg-white">
        <div className="container">
          <header className="text-center mb-5">
            <h2 className="fw-bold display-6 text-primary">
              Kazalı Araç Alanlar &amp; Alım Satımı <i className="fas fa-heart text-danger"></i> Mutlu Müşterilerimiz
            </h2>
            <p className="text-muted lead">Kaza sonrası <strong>gerçek deneyimler</strong>.</p>
          </header>
          <div className="row g-4 justify-content-center">
            <article className="col-md-4">
              <figure className="testimonial-card p-4 h-100 bg-white rounded shadow-sm text-center">
                <div className="mb-2 text-warning fs-5">
                  <i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i>
                  <i className="fas fa-star"></i><i className="fas fa-star"></i>
                </div>
                <blockquote className="blockquote mb-3 small">
                  "Kaza yaptım, 30 dakikada geldiler. Sigorta işlemleri sırasında beklemeden nakit aldım!"
                </blockquote>
                <figcaption className="blockquote-footer mt-auto">Emre K. – Şişli / İstanbul</figcaption>
              </figure>
            </article>
            <article className="col-md-4">
              <figure className="testimonial-card p-4 h-100 bg-white rounded shadow-sm text-center">
                <div className="mb-2 text-warning fs-5">
                  <i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i>
                  <i className="fas fa-star"></i><i className="fas fa-star"></i>
                </div>
                <blockquote className="blockquote mb-3 small">
                  "Bursa'da çarpışma kaza sonrası aynı gün sattım. Çok profesyonel yaklaştılar."
                </blockquote>
                <figcaption className="blockquote-footer mt-auto">Aylin M. – Nilüfer / Bursa</figcaption>
              </figure>
            </article>
            <article className="col-md-4">
              <figure className="testimonial-card p-4 h-100 bg-white rounded shadow-sm text-center">
                <div className="mb-2 text-warning fs-5">
                  <i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i>
                  <i className="fas fa-star"></i><i className="fas fa-star"></i>
                </div>
                <blockquote className="blockquote mb-3 small">
                  "Kocaeli'nde devrilme kazası sonrası en iyi teklifi verdiler. Hızlı ve güvenli."
                </blockquote>
                <figcaption className="blockquote-footer mt-auto">Serkan T. – İzmit / Kocaeli</figcaption>
              </figure>
            </article>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="sales-guide-section py-5 bg-light" itemScope itemType="https://schema.org/FAQPage">
        <div className="container">
          <h2 className="fw-bold mb-4 text-center">
            Sık Sorulan Sorular – Kazalı Araç Alanlar &amp; Alım Satımı
          </h2>

          <div className="accordion" id="faqAccordion">
            <div className="accordion-item" itemScope itemProp="mainEntity" itemType="https://schema.org/Question">
              <h2 className="accordion-header" id="faq1-heading">
                <button className="accordion-button collapsed" type="button"
                        data-bs-toggle="collapse" data-bs-target="#faq1"
                        aria-expanded="false" aria-controls="faq1"
                        itemProp="name">
                  "Kazalı aracımı satmak istiyorum" ne yapmalıyım?
                </button>
              </h2>
              <div id="faq1" className="accordion-collapse collapse" aria-labelledby="faq1-heading" data-bs-parent="#faqAccordion">
                <div className="accordion-body" itemScope itemProp="acceptedAnswer" itemType="https://schema.org/Answer">
                  <p itemProp="text">
                    Hemen <a href="https://wa.me/905369298606">WhatsApp</a> ile kaza fotoğraflarını gönderin veya çağrı merkezimizi arayın; 30 dakika içinde kaza uzmanımızdan teklif alırsınız.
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
                  Kazalı araç alan firmalar sigorta işlemlerini halleder mi?
                </button>
              </h2>
              <div id="faq2" className="accordion-collapse collapse" aria-labelledby="faq2-heading" data-bs-parent="#faqAccordion">
                <div className="accordion-body" itemScope itemProp="acceptedAnswer" itemType="https://schema.org/Answer">
                  <p itemProp="text">
                    Evet, sigorta şirketiyle koordinasyonu sağlıyoruz ve tüm evrak takibini üstleniyoruz. Siz sigorta beklemeden nakit alabilirsiniz.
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
                  Kaza yerinde ekspertiz yapıyor musunuz?
                </button>
              </h2>
              <div id="faq3" className="accordion-collapse collapse" aria-labelledby="faq3-heading" data-bs-parent="#faqAccordion">
                <div className="accordion-body" itemScope itemProp="acceptedAnswer" itemType="https://schema.org/Answer">
                  <p itemProp="text">
                    Evet, kaza yerinde bile acil ekspertiz hizmeti veriyoruz. 24 saat acil yardım hattımızla anında yanınızdayız.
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
                  Kazalı araç değerlendirmesinde hangi kriterleri kullanıyorsunuz?
                </button>
              </h2>
              <div id="faq4" className="accordion-collapse collapse" aria-labelledby="faq4-heading" data-bs-parent="#faqAccordion">
                <div className="accordion-body" itemScope itemProp="acceptedAnswer" itemType="https://schema.org/Answer">
                  <p itemProp="text">
                    Kaza öncesi araç değeri, hasar seviyesi, onarım maliyeti ve parça temini durumunu değerlendirerek en adil fiyatı belirliyoruz.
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
                  Ağır hasarlı kazalı araçları da alıyor musunuz?
                </button>
              </h2>
              <div id="faq5" className="accordion-collapse collapse" aria-labelledby="faq5-heading" data-bs-parent="#faqAccordion">
                <div className="accordion-body" itemScope itemProp="acceptedAnswer" itemType="https://schema.org/Answer">
                  <p itemProp="text">
                    Evet, devrilme, çoklu çarpışma, total hasar durumunda olan tüm kazalı araçları değerinde alıyoruz.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-5 contact-cta text-center text-white" style={{background: 'linear-gradient(to right, #dc2626, #ef4444)'}}>
        <div className="container">
          <h5 className="text-warning fw-semibold mb-2">7 / 24 BİZE ULAŞIN... KAZA SONRASI FARKINI KEŞFEDİN...</h5>
          <h2 className="display-5 fw-bold mb-1">KAZA SONRASI BİZE ULAŞIN</h2>
          <h1 className="display-4 fw-bold text-warning mb-4">0 (536) 929 86 06</h1>
          <p className="lead mb-4">
            Kazalı araç alımı hakkında detaylı bilgi verdik,
            <span className="fw-bold text-warning"> 0 (536) 929 86 06</span>
            numaralı telefonumuzdan bizi aramadan kazalı aracınızı satmayın...
            <span className="text-warning fw-bold">Kaza sonrası en iyi teklifi yakalayın!</span>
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

      <style jsx>{`
        .hero-banner-kazali {
          min-height: 80vh;
          background: linear-gradient(
            135deg,
            rgba(234, 88, 12, 0.9),
            rgba(249, 115, 22, 0.9)
          ),
          url('/kazali-bg.jpg') center/cover;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          color: white;
          position: relative;
          overflow: hidden;
        }

        .accident-types {
          padding: 80px 0;
        }

        .accident-type-card {
          background: white;
          padding: 30px;
          border-radius: 15px;
          text-align: center;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
          transition: all 0.3s ease;
          height: 100%;
        }

        .accident-type-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 40px rgba(234, 88, 12, 0.15);
        }

        .accident-icon {
          color: #ea580c;
          font-size: 3rem;
          margin-bottom: 20px;
        }

        .accident-list {
          list-style: none;
          padding: 0;
          margin: 20px 0;
          text-align: left;
        }

        .accident-list li {
          padding: 8px 0;
          color: #666;
          position: relative;
          padding-left: 25px;
        }

        .accident-list li::before {
          content: '⚠️';
          position: absolute;
          left: 0;
          font-size: 16px;
        }

        .post-accident-process {
          padding: 80px 0;
        }

        .process-card {
          background: white;
          padding: 30px;
          border-radius: 15px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
          height: 100%;
        }

        .process-card.immediate {
          border-left: 5px solid #dc2626;
        }

        .process-card.assessment {
          border-left: 5px solid #16a34a;
        }

        .process-card h3 {
          color: #1a1a1a;
          margin-bottom: 20px;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .process-list {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .process-list li {
          padding: 10px 0;
          border-bottom: 1px solid #eee;
          font-weight: 500;
        }

        .damage-assessment {
          padding: 80px 0;
        }

        .criteria-card {
          background: white;
          padding: 30px;
          border-radius: 15px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
          height: 100%;
        }

        .criteria-card h3 {
          color: #ea580c;
          margin-bottom: 20px;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .criteria-card ul {
          list-style: none;
          padding: 0;
        }

        .criteria-card li {
          padding: 8px 0;
          color: #666;
          position: relative;
          padding-left: 20px;
        }

        .criteria-card li::before {
          content: '✓';
          position: absolute;
          left: 0;
          color: #ea580c;
          font-weight: bold;
        }

        .pain-card {
          background: linear-gradient(135deg, #ffffff 0%, #fff7ed 100%);
          border-radius: 15px;
          transition: all 0.3s ease;
          border: 1px solid rgba(234, 88, 12, 0.1);
        }

        .pain-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 40px rgba(234, 88, 12, 0.15);
          border-color: rgba(234, 88, 12, 0.3);
        }

        @media (max-width: 768px) {
          .accident-list,
          .criteria-card ul {
            text-align: center;
          }
        }
      `}</style>
    </Layout>
  );
};

export default KazaliAracPage;