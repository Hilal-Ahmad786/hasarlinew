// pages/index.tsx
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

  const cityServices = [
    { name: 'İstanbul', path: '/istanbul', icon: '🏙️', desc: '39 İlçede Hizmet' },
    { name: 'Bursa', path: '/bursa', icon: '🏭', desc: 'Sanayi Araçları Uzmanı' },
    { name: 'Kocaeli', path: '/kocaeli', icon: '⚓', desc: 'Liman ve OSB Hizmeti' },
    { name: 'Sakarya', path: '/sakarya', icon: '🌿', desc: 'Doğa Turizmi Bölgesi' },
    { name: 'Balıkesir', path: '/balikesir', icon: '🌊', desc: 'Denizcilik Araçları' },
    { name: 'Tekirdağ', path: '/tekirdag', icon: '🚛', desc: 'Lojistik Merkezi' }
  ];

  const services = [
    { 
      name: 'Hasarlı Araç Alan', 
      path: '/hizmetler/hasarli-arac-alan', 
      icon: '🚗', 
      desc: '30 dakikada nakit teklif',
      color: 'from-red-500 to-red-600'
    },
    { 
      name: 'Kazalı Araç Alan', 
      path: '/hizmetler/kazali-arac-alan', 
      icon: '💥', 
      desc: 'Kaza sonrası hızlı hizmet',
      color: 'from-orange-500 to-orange-600'
    },
    { 
      name: 'Pert Araç Alan', 
      path: '/hizmetler/pert-arac-alan', 
      icon: '📋', 
      desc: 'Sigorta pert araçları',
      color: 'from-blue-500 to-blue-600'
    },
    { 
      name: 'Motor Aralı Araç', 
      path: '/hizmetler/motor-arali-arac-alan', 
      icon: '🔧', 
      desc: 'Motor hasarlı araçlar',
      color: 'from-green-500 to-green-600'
    },
    { 
      name: 'Yanmış Araç Alan', 
      path: '/hizmetler/yanmis-arac-alan', 
      icon: '🔥', 
      desc: 'Yangın hasarlı araçlar',
      color: 'from-purple-500 to-purple-600'
    },
    { 
      name: 'Hurda Araç Alan', 
      path: '/hizmetler/hurda-arac-alan', 
      icon: '♻️', 
      desc: 'Çevre dostu geri dönüşüm',
      color: 'from-teal-500 to-teal-600'
    }
  ];

  const features = [
    {
      icon: '⏱️',
      title: '30 Dakikada Teklif',
      description: 'Ekspertiz sonrası 30 dakika içinde nakit teklif alın.'
    },
    {
      icon: '🔍',
      title: 'Ücretsiz Ekspertiz',
      description: 'Yerinde veya noter yanında profesyonel ekspertiz hizmeti.'
    },
    {
      icon: '🚛',
      title: 'Ücretsiz Çekici',
      description: 'Marmara genelinde ücretsiz çekici ve araç teslim hizmeti.'
    },
    {
      icon: '🎧',
      title: '7/24 Destek',
      description: 'Her adımda yanınızdayız, çağrı merkezi ve WhatsApp desteği.'
    }
  ];

  const testimonials = [
    {
      name: 'Ahmet Yılmaz',
      location: 'Kadıköy / İstanbul',
      rating: 5,
      comment: 'İstanbul\'dan aradım, 30 dakikada fiyat verdiler, noterde anında ödeme aldım. Marmara\'da hasarlı araç alan en güvenilir ekip!'
    },
    {
      name: 'Fatma Kaya',
      location: 'Osmangazi / Bursa',
      rating: 5,
      comment: 'Bursa\'dan kazalı aracımı sattım; çekici ücreti yok, 24 saat içinde hesabıma EFT geldi.'
    },
    {
      name: 'Mehmet Şahin',
      location: 'İzmit / Kocaeli',
      rating: 5,
      comment: 'Kocaeli\'nden pert aracımı sattım, rakipsiz fiyat verdiler. Tek kelimeyle süper hizmet!'
    }
  ];

  return (
    <Layout
      title="Marmara Bölgesi Hasarlı Araç Alan | 30 Dakikada Nakit Teklif • Marmara PERT"
      description="Marmara hasarlı araç alan lider firma! İstanbul, Bursa, Kocaeli, Sakarya, Balıkesir, Tekirdağ genelinde 30 dakikada ücretsiz ekspertiz ve anında nakit ödeme."
      canonical="https://marmarapert.com/"
    >
      {/* Hero Section */}
      <section className="hero section">
        <div className="container">
          <div className="grid grid-2">
            <div className={`animate-fade-in-left ${isVisible ? 'animate-fade-in-left' : ''}`}>
              <div className="hero-content text-white">
                <p className="text-lg font-semibold mb-4 opacity-90">
                  Marmara Bölgesi'nde <strong>Hasarlı Araç Alan</strong> Güvenilir Merkez
                </p>
                <h1 className="hero-title mb-6">
                  Marmara Hasarlı Araç Alan
                </h1>
                <h2 className="hero-subtitle mb-8">
                  <span className="text-secondary font-bold">30 Dakikada Nakit Teklif</span><br />
                  <span className="block mt-2">
                    Hasarlı • Kazalı • Pert • Motor Aralı • Yanmış Araç Alımında <strong>#1</strong>
                  </span>
                </h2>
                <div className="hero-buttons">
                  <button 
                    onClick={handlePhoneClick}
                    className="btn btn-primary btn-lg"
                  >
                    <i className="fas fa-phone"></i>
                    Hemen Teklif Al
                  </button>
                  <button 
                    onClick={handleWhatsAppClick}
                    className="btn btn-success btn-lg"
                  >
                    <i className="fab fa-whatsapp"></i>
                    WhatsApp
                  </button>
                </div>
              </div>
            </div>
            <div className={`${isVisible ? 'animate-fade-in-right' : ''}`}>
              <div className="card card-glass p-8 text-center">
                <h3 className="text-2xl font-bold mb-6 text-secondary">Marmara Geneli Garantiler</h3>
                <div className="space-y-4">
                  <div className="flex items-center text-left">
                    <i className="fas fa-check-circle text-success text-xl mr-4"></i>
                    <span>30 dakikada nakit teklif</span>
                  </div>
                  <div className="flex items-center text-left">
                    <i className="fas fa-check-circle text-success text-xl mr-4"></i>
                    <span>Ücretsiz ekspertiz hizmeti</span>
                  </div>
                  <div className="flex items-center text-left">
                    <i className="fas fa-check-circle text-success text-xl mr-4"></i>
                    <span>Ücretsiz çekici ile araç teslim</span>
                  </div>
                  <div className="flex items-center text-left">
                    <i className="fas fa-check-circle text-success text-xl mr-4"></i>
                    <span>Noter onaylı devir işlemleri</span>
                  </div>
                  <div className="flex items-center text-left">
                    <i className="fas fa-check-circle text-success text-xl mr-4"></i>
                    <span>Marmara geneli 7/24 hizmet</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="section bg-light">
        <div className="container text-center">
          <p className="text-lg text-gray-700 mb-8 max-w-4xl mx-auto leading-relaxed">
            Marmara PERT olarak İstanbul, Bursa, Kocaeli, Sakarya, Balıkesir, Tekirdağ genelinde <strong className="text-primary">7/24 hasarlı araç alan yerler</strong> ve 
            <strong className="text-primary"> hasarlı araç alan firmalar</strong> arasında öne çıkıyoruz.  
            Ücretsiz ekspertiz, noter onaylı işlem ve <strong className="text-primary">30 dakikada nakit teklif</strong> garantisiyle
            "<em>Hasarlı aracımı satmak istiyorum</em>" diyen herkesi hemen yönlendiriyoruz.
          </p>
          <div className="grid grid-4">
            <a href="#neden-biz" className="card card-hover text-center p-6">
              <i className="fas fa-map-marker-alt text-3xl text-primary mb-4"></i>
              <h3 className="font-semibold">Hasarlı Araç Alan Yerler</h3>
            </a>
            <a href="#neden-biz" className="card card-hover text-center p-6">
              <i className="fas fa-building text-3xl text-primary mb-4"></i>
              <h3 className="font-semibold">Hasarlı Araç Alan Firmalar</h3>
            </a>
            <button 
              onClick={handleWhatsAppClick}
              className="card card-hover text-center p-6 bg-green-50 border-green-200"
            >
              <i className="fab fa-whatsapp text-3xl text-success mb-4"></i>
              <h3 className="font-semibold text-success">30 Dakikada Nakit Teklif</h3>
            </button>
            <a href="#surec" className="card card-hover text-center p-6">
              <i className="fas fa-file-signature text-3xl text-primary mb-4"></i>
              <h3 className="font-semibold">Marmara Oto Alım Satım</h3>
            </a>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section id="neden-biz" className="section">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="mb-4">
              Neden <span className="text-primary">Marmara Hasarlı Araç Alan</span> Marmara PERT?
            </h2>
            <p className="text-lg text-gray-600">
              30 dakikada teklif • <strong>7/24</strong> nakit ödeme garantisi • <strong>6 şehirde</strong> hizmet
            </p>
          </div>
          <div className="feature-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">
                  <span>{feature.icon}</span>
                </div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* City Services Section */}
      <section className="section bg-light">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="mb-4">
              Marmara Bölgesi <span className="text-primary">Hasarlı Araç Alan Şehirlerimiz</span>
            </h2>
            <p className="text-lg text-gray-600">
              6 büyük şehirde <strong>profesyonel ekip</strong> • anında ulaşım
            </p>
          </div>
          <div className="grid grid-3">
            {cityServices.map((city, index) => (
              <a key={index} href={city.path} className="card card-hover text-center">
                <div className="card-body">
                  <div className="text-6xl mb-4">{city.icon}</div>
                  <h3 className="text-xl font-bold mb-2 text-primary">{city.name} Hasarlı Araç Alan</h3>
                  <p className="text-gray-600 mb-4">{city.desc}</p>
                  <span className="btn btn-secondary btn-sm">
                    {city.name} Detay
                    <i className="fas fa-arrow-right ml-2"></i>
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="mb-4">
              <span className="text-secondary">Marmara Geneli</span> Tüm Araç Alım Hizmetlerimiz
            </h2>
            <p className="text-lg text-gray-600">
              Nakit Ödeme • Yasal Süreçlere Uygun • 24 Saatte İşlem
            </p>
          </div>
          <div className="grid grid-3">
            {services.map((service, index) => (
              <a key={index} href={service.path} className="card card-hover text-center group">
                <div className="card-body">
                  <div className={`w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center text-3xl group-hover:scale-110 transition-transform`}>
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-3">{service.name}</h3>
                  <p className="text-gray-600 mb-4">{service.desc}</p>
                  <span className="btn btn-secondary btn-sm">
                    Detaylı Bilgi
                    <i className="fas fa-arrow-right ml-2"></i>
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="surec" className="section bg-light">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="mb-4">
              Marmara Hasarlı Araç Alım Sürecimiz — <span className="text-primary">4 Adımda Tamam!</span>
            </h2>
            <p className="text-lg text-gray-600">
              Başvurudan <strong>nakit ödemeye</strong> kadar tüm aşamalar burada.
            </p>
          </div>
          <div className="grid grid-4">
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient mx-auto rounded-full flex items-center justify-center text-2xl font-bold text-white mb-4">1</div>
              <h3 className="text-lg font-semibold mb-2">Bize Ulaşın</h3>
              <p className="text-gray-600 text-sm">7/24 çağrı merkezi | WhatsApp fotoğraf gönder.</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient mx-auto rounded-full flex items-center justify-center text-2xl font-bold text-white mb-4">2</div>
              <h3 className="text-lg font-semibold mb-2">Ücretsiz Ekspertiz</h3>
              <p className="text-gray-600 text-sm">Marmara genelinde yerinde inceleme + hasar raporu.</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient mx-auto rounded-full flex items-center justify-center text-2xl font-bold text-white mb-4">3</div>
              <h3 className="text-lg font-semibold mb-2">Teklif & Onay</h3>
              <p className="text-gray-600 text-sm">Piyasa üstü <strong>en iyi fiyat</strong>; onayınızla süreç başlar.</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient mx-auto rounded-full flex items-center justify-center text-2xl font-bold text-white mb-4">4</div>
              <h3 className="text-lg font-semibold mb-2">Noter Satışı & Nakit</h3>
              <p className="text-gray-600 text-sm">Noter huzurunda devir → <strong>anında nakit/EFT</strong>.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Info Banner */}
      <section className="section-sm bg-gradient">
        <div className="container text-center text-white">
          <h3 className="text-2xl font-bold mb-4">Marmara Bölgesi - Bilmeniz Gerekenler</h3>
          <div className="grid grid-4 gap-4 text-sm">
            <div className="bg-white bg-opacity-20 p-4 rounded-lg">
              <strong>7/24 Marmara hasarlı araç alan yerlerimiz</strong> ile size en yakın ekspertiz ekibini anında yönlendiriyoruz.
            </div>
            <div className="bg-white bg-opacity-20 p-4 rounded-lg">
              <strong>Marmara hasarlı araç alan firmalar</strong> olarak noter onaylı devir ve ücretsiz çekici hizmeti sunuyoruz.
            </div>
            <div className="bg-white bg-opacity-20 p-4 rounded-lg">
              "<em>Hasarlı aracımı satmak istiyorum</em>" diyen herkese WhatsApp üzerinden <strong>30 dakikada nakit teklif</strong> garantisi veriyoruz.
            </div>
            <div className="bg-white bg-opacity-20 p-4 rounded-lg">
              <strong>Marmara oto alım satım</strong> sürecimizin tüm adımlarını tek elden takip edin.
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="mb-4">
              Marmara Hasarlı Araç Alanlar & Alım Satımı <i className="fas fa-heart text-error"></i> Mutlu Müşterilerimiz
            </h2>
            <p className="text-lg text-gray-600">Gerçek yorumlar, gerçek <strong>sosyal kanıt</strong>.</p>
          </div>
          <div className="testimonial-grid">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="testimonial-card">
                <div className="testimonial-stars">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="star">★</span>
                  ))}
                </div>
                <blockquote className="testimonial-text">
                  "{testimonial.comment}"
                </blockquote>
                <p className="testimonial-author">— {testimonial.name}, {testimonial.location}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section bg-light">
        <div className="container container-narrow">
          <h2 className="text-center mb-12">
            Sık Sorulan Sorular – Marmara Hasarlı Araç Alanlar & Alım Satımı
          </h2>
          <div className="space-y-6">
            <details className="card">
              <summary className="p-6 cursor-pointer font-semibold text-lg hover:bg-gray-50">
                Marmara bölgesinde hasarlı araç alan yerler nerede bulunur?
              </summary>
              <div className="px-6 pb-6 text-gray-700">
                İstanbul, Bursa, Kocaeli, Sakarya, Balıkesir ve Tekirdağ'da şube ve saha ekibimizle 7/24 yanınızdayız. Her şehirde yerel uzman ekiplerimiz bulunmaktadır.
              </div>
            </details>

            <details className="card">
              <summary className="p-6 cursor-pointer font-semibold text-lg hover:bg-gray-50">
                "Hasarlı aracımı satmak istiyorum" ne yapmalıyım?
              </summary>
              <div className="px-6 pb-6 text-gray-700">
                Hemen WhatsApp ile fotoğraf gönderin veya çağrı merkezimizi arayın; 30 dakika içinde Marmara'da teklif alırsınız.
              </div>
            </details>

            <details className="card">
              <summary className="p-6 cursor-pointer font-semibold text-lg hover:bg-gray-50">
                Marmara oto alım satım nasıl yapılıyor?
              </summary>
              <div className="px-6 pb-6 text-gray-700">
                Noter onaylı süreçle ekspertiz→teklif→noter→ödeme adımlarını izliyoruz; tüm evrak ve çekici ücretsiz.
              </div>
            </details>

            <details className="card">
              <summary className="p-6 cursor-pointer font-semibold text-lg hover:bg-gray-50">
                Hangi şehirlerde hizmet veriyorsunuz?
              </summary>
              <div className="px-6 pb-6 text-gray-700">
                İstanbul (39 ilçe), Bursa (merkez ve çevre), Kocaeli (İzmit ve çevre), Sakarya (Adapazarı merkez), Balıkesir (Bandırma dahil), Tekirdağ (Çorlu dahil) şehirlerinde aktif hizmet sunuyoruz.
              </div>
            </details>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="cta-section section">
        <div className="container">
          <div className="cta-content">
            <div className="text-center mb-8">
              <h3 className="text-sm font-semibold mb-2 uppercase opacity-90">7/24 BİZE ULAŞIN... MARMARA FARKINI KEŞFEDİN...</h3>
              <h2 className="cta-title mb-2">BİZE ULAŞIN</h2>
              <h1 className="text-6xl font-bold text-secondary mb-6">0 (536) 929 86 06</h1>
              <p className="cta-subtitle mb-8">
                Sizlere Marmara bölgesi hakkında pek çok bilgi verdik,
                <span className="font-bold text-secondary"> 0 (536) 929 86 06</span>
                numaralı telefonumuzdan bizi aramadan hasarlı, kazalı, pert, motor aralı, yanmış aracınızı satmayın...
                <span className="text-secondary font-bold">En iyi teklifi yakalayın…</span>
              </p>
            </div>
            <div className="hero-buttons">
              <button 
                onClick={handlePhoneClick}
                className="btn btn-primary btn-lg"
              >
                <i className="fas fa-phone"></i>
                Hemen Ara
              </button>
              <button 
                onClick={handleWhatsAppClick}
                className="btn btn-success btn-lg"
              >
                <i className="fab fa-whatsapp"></i>
                WHATSAPP
              </button>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        .card-hover:hover {
          transform: translateY(-5px);
          box-shadow: var(--shadow-xl);
        }
      `}</style>
    </Layout>
  );
};

export default MarmaraHomepage;