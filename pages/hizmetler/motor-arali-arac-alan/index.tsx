
import React, { useEffect } from 'react';
import { NextSeo } from 'next-seo';
import Layout from '../../../components/Layout';
import { conversions } from '../../../lib/gtag';

const MotorAraliAracPage: React.FC = () => {
  useEffect(() => {
    conversions.PAGE_VIEW('motor_arali_arac_service');
  }, []);

  const handlePhoneClick = () => {
    conversions.PHONE_CALL();
  };

  const handleWhatsAppClick = () => {
    conversions.WHATSAPP_CLICK();
  };

  return (
    <Layout>
      <NextSeo
        title="Marmara Motor Aralı Araç Alan | Motor Arızalı Araç Alımı • Marmara PERT"
        description="Marmara motor aralı araç alan uzman firma! Motor arızalı, bozuk motor araçları İstanbul, Bursa, Kocaeli genelinde değerinde alıyoruz. Ücretsiz motor ekspertizi."
        canonical="https://yoursite.com/hizmetler/motor-arali-arac-alan/"
      />

      {/* Hero Section */}
      <section className="hero-banner-motor d-flex align-items-center">
        <div className="hero-overlay"></div>
        <div className="container text-white text-center hero-content">
          <p className="hero-tagline text-uppercase">
            Marmara Bölgesi'nde <strong>Motor Aralı Araç Alan</strong> Uzman Merkez
          </p>
          <h1 className="display-5 fw-bold">Motor Aralı Araç Alan</h1>
          <h2>
            <span className="highlight-text">Motor Ekspertizi + Nakit Teklif</span><br />
            <span className="d-block mt-2">
              Motor Arızalı • Bozuk Motor • Mekanik Arıza Alımında <strong>#1</strong>
            </span>
          </h2>
          <div className="mt-4 d-flex justify-content-center gap-3 flex-wrap">
            <a href="tel:+905369298606" className="btn btn-outline-light btn-lg px-4" onClick={handlePhoneClick}>
              <i className="fas fa-phone-alt me-2"></i> Motor Uzmanını Ara
            </a>
            <a href="https://wa.me/905369298606" className="btn btn-success btn-lg px-4" onClick={handleWhatsAppClick}>
              <i className="fab fa-whatsapp me-2"></i> WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Motor Arıza Türleri */}
      <section className="motor-issues py-5 bg-white">
        <div className="container">
          <header className="text-center mb-5">
            <h2 className="fw-bold display-6 text-primary">
              Aldığımız <span className="text-danger">Motor Arıza Türleri</span>
            </h2>
            <p className="lead text-muted">
              Her türlü motor arızasında <strong>uzman değerlendirme</strong>
            </p>
          </header>
          <div className="row g-4">
            <div className="col-md-3">
              <div className="motor-issue-card">
                <div className="motor-icon">
                  <i className="fas fa-cog"></i>
                </div>
                <h3>Motor Blok Arızası</h3>
                <ul className="issue-list">
                  <li>Motor blok çatlağı</li>
                  <li>Silindir kafası arızası</li>
                  <li>Piston arızaları</li>
                  <li></li>



</section>

          {/* Motor Aralı Service Benefits */}
          <section className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                Motor Aralı Araç Alım Sürecimiz
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                <div className="text-center p-6 bg-gray-50 rounded-lg">
                  <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-white">1</span>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Ücretsiz İnceleme</h3>
                  <p className="text-gray-600">Motor aralı aracınızı yerimizde ücretsiz inceliyoruz</p>
                </div>
                <div className="text-center p-6 bg-gray-50 rounded-lg">
                  <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-white">2</span>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Anında Değerlendirme</h3>
                  <p className="text-gray-600">30 dakikada motor durumunu değerlendirip teklif veriyoruz</p>
                </div>
                <div className="text-center p-6 bg-gray-50 rounded-lg">
                  <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-white">3</span>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Nakit Ödeme</h3>
                  <p className="text-gray-600">Anlaştığımız fiyatı anında nakit olarak ödüyoruz</p>
                </div>
                <div className="text-center p-6 bg-gray-50 rounded-lg">
                  <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-white">4</span>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Devir İşlemleri</h3>
                  <p className="text-gray-600">Noter onaylı devir işlemlerini hemen gerçekleştiriyoruz</p>
                </div>
              </div>
            </div>
          </section>

          {/* Motor Damage Types */}
          <section className="py-16 bg-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
                Motor Aralı Araç Türleri
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div className="bg-white p-8 rounded-lg shadow-lg">
                  <h3 className="text-xl font-semibold mb-4 text-red-600">Blok Motor Aralı</h3>
                  <ul className="text-gray-600 space-y-2">
                    <li>• Blok çatlağı olan araçlar</li>
                    <li>• Motor bloğu değişimi gereken</li>
                    <li>• Komple motor aralı araçlar</li>
                    <li>• Yüksek kilometre motor hasarı</li>
                  </ul>
                </div>
                <div className="bg-white p-8 rounded-lg shadow-lg">
                  <h3 className="text-xl font-semibold mb-4 text-red-600">Silindir Kapağı Aralı</h3>
                  <ul className="text-gray-600 space-y-2">
                    <li>• Conta arızası olan araçlar</li>
                    <li>• Silindir kapağı çatlak</li>
                    <li>• Valf hasarı bulunan</li>
                    <li>• Emme-egzoz manifold arızası</li>
                  </ul>
                </div>
                <div className="bg-white p-8 rounded-lg shadow-lg">
                  <h3 className="text-xl font-semibold mb-4 text-red-600">Piston Aralı</h3>
                  <ul className="text-gray-600 space-y-2">
                    <li>• Piston hasarı olan araçlar</li>
                    <li>• Silindir aşınması bulunan</li>
                    <li>• Segman problemi olan</li>
                    <li>• Komple alt motor hasarı</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* City Coverage */}
          <section className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
                Marmara Bölgesi Motor Aralı Araç Alım Hizmeti
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="text-xl font-semibold mb-4 text-red-600">İstanbul Motor Aralı Araç Alan</h3>
                  <p className="text-gray-600 mb-4">
                    İstanbul'un tüm ilçelerinde motor aralı araç alım hizmeti veriyoruz. 
                    30 dakikada ekspertiz, anında nakit ödeme.
                  </p>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Avrupa Yakası motor aralı araç</li>
                    <li>• Anadolu Yakası motor aralı araç</li>
                    <li>• Ücretsiz çekici hizmeti</li>
                  </ul>
                </div>
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="text-xl font-semibold mb-4 text-red-600">Bursa Motor Aralı Araç Alan</h3>
                  <p className="text-gray-600 mb-4">
                    Bursa merkez ve ilçelerinde motor aralı aracınızı en uygun fiyata alıyoruz.
                    Osmangazi, Nilüfer, Yıldırım bölgelerinde hizmet.
                  </p>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Osmangazi motor aralı araç</li>
                    <li>• Nilüfer motor aralı araç</li>
                    <li>• Gemlik motor aralı araç</li>
                  </ul>
                </div>
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="text-xl font-semibold mb-4 text-red-600">Kocaeli Motor Aralı Araç Alan</h3>
                  <p className="text-gray-600 mb-4">
                    Kocaeli genelinde motor aralı araç alım hizmeti. İzmit, Gebze, 
                    Derince'de ücretsiz ekspertiz ve çekici.
                  </p>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• İzmit motor aralı araç</li>
                    <li>• Gebze motor aralı araç</li>
                    <li>• Derince motor aralı araç</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* FAQ Section */}
          <section className="py-16 bg-gray-100">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
                Motor Aralı Araç Alım Hakkında Sıkça Sorulan Sorular
              </h2>
              <div className="space-y-6">
                <div className="bg-white rounded-lg shadow p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    Motor aralı aracımı hangi durumda satmalıyım?
                  </h3>
                  <p className="text-gray-600">
                    Tamir masrafı araç değerinin %70'ini aştığında, motor tamiri ekonomik olmadığında, 
                    araç yaşı 15'i geçtiğinde motor aralı aracınızı satmanız daha mantıklıdır.
                  </p>
                </div>
                <div className="bg-white rounded-lg shadow p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    Motor aralı araç fiyatını ne belirler?
                  </h3>
                  <p className="text-gray-600">
                    Araç markası, modeli, yılı, motor hasarının boyutu, şanzıman durumu, 
                    kasa hasarı, döşeme durumu ve genel bakım durumu fiyatı belirler.
                  </p>
                </div>
                <div className="bg-white rounded-lg shadow p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    Motor aralı araç için hangi belgeler gerekli?
                  </h3>
                  <p className="text-gray-600">
                    Araç ruhsatı, kimlik fotokopisi, noter satış belgesi yeterlidir. 
                    Eksik belge durumunda size yardımcı oluyoruz.
                  </p>
                </div>
                <div className="bg-white rounded-lg shadow p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    Motor aralı araç ne kadar sürede teslim alınır?
                  </h3>
                  <p className="text-gray-600">
                    Ekspertiz sonrası anlaşmaya vardığımızda, belgeler tamamlandıktan sonra 
                    aynı gün çekici ile aracınızı teslim alıyoruz.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Call to Action */}
          <section className="py-16 bg-red-600">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <h2 className="text-3xl font-bold text-white mb-4">
                Motor Aralı Aracınızı Hemen Değerlendirin
              </h2>
              <p className="text-red-100 mb-8 text-lg">
                Marmara bölgesinde en uygun fiyatla motor aralı araç alım garantisi
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button 
                  onClick={() => window.gtag?.('event', 'phone_call', { event_category: 'Motor Aralı Araç' })}
                  className="bg-white text-red-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                >
                  📞 Hemen Ara: 0533 123 4567
                </button>
                <button 
                  onClick={() => window.gtag?.('event', 'whatsapp_click', { event_category: 'Motor Aralı Araç' })}
                  className="bg-green-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-600 transition-colors"
                >
                  💬 WhatsApp: Teklif Al
                </button>
              </div>
            </div>
          </section>
        </main>
      </Layout>
    </>
  );
}