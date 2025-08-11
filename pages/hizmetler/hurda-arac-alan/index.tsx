// pages/hizmetler/hurda-arac-alan/index.tsx
import React, { useEffect } from 'react';
import { NextSeo } from 'next-seo';
import Layout from '../../../components/Layout';
import { conversions } from '../../../lib/gtag';

const HurdaAracPage: React.FC = () => {
  useEffect(() => {
    conversions.PAGE_VIEW('hurda_arac_service');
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
    "name": "Marmara Hurda Araç Alımı",
    "description": "Marmara bölgesinde hurda araç alımı yapan güvenilir hizmet",
    "provider": {
      "@type": "LocalBusiness",
      "name": "Marmara Hurda Araç Alan",
      "telephone": "+905369298606",
      "areaServed": ["İstanbul", "Bursa", "Kocaeli", "Sakarya", "Balıkesir", "Tekirdağ"]
    },
    "offers": {
      "@type": "Offer",
      "description": "Eski ve hurda araçlarda 30 dakikada nakit teklif, ücretsiz ekspertiz"
    }
  };

  return (
    <Layout
      title="Marmara Hurda Araç Alan | Eski Araç Alımı • Marmara PERT"
      description="Marmara hurda araç alan uzman firma! Eski, kullanım ömrü dolmuş araçları İstanbul, Bursa, Kocaeli genelinde değerinde alıyoruz. Geri dönüşüm için çevre dostu hizmet."
      canonical="https://marmarapert.com/hizmetler/hurda-arac-alan/"
      structuredData={structuredData}
    >
      {/* Hero Section */}
      <section className="hero section bg-gradient">
        <div className="container">
          <div className="grid grid-2">
            <div className="animate-fade-in-left">
              <h1 className="hero-title">
                Marmara Bölgesi <span className="text-secondary">Hurda Araç Alan</span> Uzman Firma
              </h1>
              <p className="hero-subtitle">
                Eski ve kullanım ömrü dolmuş aracınızı çevre dostu geri dönüşüm için en uygun fiyatla alıyoruz. 
                30 dakikada ekspertiz, anında nakit ödeme.
              </p>
              <div className="hero-buttons">
                <button 
                  onClick={handlePhoneClick}
                  className="btn btn-primary btn-lg"
                >
                  <i className="fas fa-phone"></i>
                  Hemen Ara: 0536 929 86 06
                </button>
                <button 
                  onClick={handleWhatsAppClick}
                  className="btn btn-success btn-lg"
                >
                  <i className="fab fa-whatsapp"></i>
                  WhatsApp Teklif Al
                </button>
              </div>
            </div>
            <div className="animate-fade-in-right">
              <div className="card card-glass p-8 text-center">
                <h3 className="text-2xl font-bold mb-6 text-secondary">Hurda Araç Alım Garantisi</h3>
                <ul className="space-y-2 text-left">
                  <li className="flex items-center">
                    <i className="fas fa-check text-success mr-3"></i>
                    30 dakikada nakit teklif
                  </li>
                  <li className="flex items-center">
                    <i className="fas fa-check text-success mr-3"></i>
                    Ücretsiz hurda ekspertizi
                  </li>
                  <li className="flex items-center">
                    <i className="fas fa-check text-success mr-3"></i>
                    Çevre dostu geri dönüşüm
                  </li>
                  <li className="flex items-center">
                    <i className="fas fa-check text-success mr-3"></i>
                    Resmi belgeli işlem
                  </li>
                  <li className="flex items-center">
                    <i className="fas fa-check text-success mr-3"></i>
                    Marmara geneli hizmet
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hurda Vehicle Types */}
      <section className="section bg-light">
        <div className="container">
          <h2 className="text-center mb-12">
            Aldığımız <span className="text-primary">Hurda Araç Türleri</span>
          </h2>
          <div className="grid grid-3">
            <div className="card text-center">
              <div className="card-body">
                <div className="feature-icon mb-6">
                  <i className="fas fa-car"></i>
                </div>
                <h3 className="feature-title">Eski Model Araçlar</h3>
                <ul className="text-gray-600 space-y-2 text-left">
                  <li>• 20+ yaş eski araçlar</li>
                  <li>• Klasik otomobiller</li>
                  <li>• Antika araçlar</li>
                  <li>• Restorasyon gerektiren</li>
                  <li>• Ekonomik ömrü dolmuş</li>
                </ul>
              </div>
            </div>

            <div className="card text-center">
              <div className="card-body">
                <div className="feature-icon mb-6">
                  <i className="fas fa-tools"></i>
                </div>
                <h3 className="feature-title">Arızalı Hurda Araçlar</h3>
                <ul className="text-gray-600 space-y-2 text-left">
                  <li>• Motor tamamen bozuk</li>
                  <li>• Şanzıman arızalı</li>
                  <li>• Elektrik sistemi bozuk</li>
                  <li>• Çoklu arıza var</li>
                  <li>• Tamir edilemez durumda</li>
                </ul>
              </div>
            </div>

            <div className="card text-center">
              <div className="card-body">
                <div className="feature-icon mb-6">
                  <i className="fas fa-recycle"></i>
                </div>
                <h3 className="feature-title">Geri Dönüşüm Araçları</h3>
                <ul className="text-gray-600 space-y-2 text-left">
                  <li>• Metal geri dönüşümü</li>
                  <li>• Parça değerlendirmesi</li>
                  <li>• Çevre dostu işlem</li>
                  <li>• Lisanslı geri dönüşüm</li>
                  <li>• Belgeli hurdaya çıkarma</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Environmental Benefits */}
      <section className="section">
        <div className="container">
          <div className="grid grid-2">
            <div>
              <h2 className="mb-6">
                Çevre Dostu <span className="text-primary">Hurda Araç Geri Dönüşümü</span>
              </h2>
              <p className="text-gray-600 mb-6 text-lg">
                Hurda araçların çevre dostu şekilde geri dönüştürülmesi hem doğayı korur hem de ekonomiye katkı sağlar. 
                Lisanslı geri dönüşüm tesislerimizle işbirliği yapıyoruz.
              </p>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start">
                  <i className="fas fa-leaf text-success mr-3 mt-1"></i>
                  <span><strong>Çevre Koruma:</strong> Zararlı maddelerin güvenli bertarafı</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-leaf text-success mr-3 mt-1"></i>
                  <span><strong>Metal Geri Dönüşümü:</strong> %95 oranında geri kazanım</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-leaf text-success mr-3 mt-1"></i>
                  <span><strong>Enerji Tasarrufu:</strong> Doğal kaynakların korunması</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-leaf text-success mr-3 mt-1"></i>
                  <span><strong>Lisanslı Tesis:</strong> Çevre mevzuatına uygun işlem</span>
                </li>
              </ul>
            </div>
            <div className="bg-gray-100 p-8 rounded-2xl">
              <h4 className="text-xl font-semibold mb-4 text-primary">Geri Dönüşüm Süreci</h4>
              <div className="space-y-4">
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center mr-4 font-bold">1</div>
                  <span>Araç teslim alma ve belgeli işlem</span>
                </div>
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center mr-4 font-bold">2</div>
                  <span>Zararlı maddelerin güvenli boşaltılması</span>
                </div>
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center mr-4 font-bold">3</div>
                  <span>Kullanılabilir parçaların ayrıştırılması</span>
                </div>
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center mr-4 font-bold">4</div>
                  <span>Metal ve malzemelerin geri dönüşümü</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* City Coverage */}
      <section className="section bg-light">
        <div className="container">
          <h2 className="text-center mb-12">
            Marmara Bölgesi Hurda Araç Alım Hizmeti
          </h2>
          <div className="grid grid-2">
            <div className="card">
              <div className="card-body">
                <h3 className="text-xl font-semibold mb-4 text-primary">İstanbul Hurda Araç Alan</h3>
                <p className="text-gray-600 mb-4">
                  İstanbul'un tüm ilçelerinde hurda araç alım hizmeti veriyoruz. 
                  Avrupa ve Anadolu yakasında çevre dostu geri dönüşüm için araç teslim alımı.
                </p>
                <div className="grid grid-2 gap-4 text-sm text-gray-600">
                  <div>
                    <h4 className="font-semibold mb-2">Avrupa Yakası:</h4>
                    <ul className="space-y-1">
                      <li>• Beyoğlu hurda araç</li>
                      <li>• Şişli hurda araç</li>
                      <li>• Bakırköy hurda araç</li>
                      <li>• Zeytinburnu hurda araç</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Anadolu Yakası:</h4>
                    <ul className="space-y-1">
                      <li>• Kadıköy hurda araç</li>
                      <li>• Üsküdar hurda araç</li>
                      <li>• Maltepe hurda araç</li>
                      <li>• Pendik hurda araç</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="card">
              <div className="card-body">
                <h3 className="text-xl font-semibold mb-4 text-primary">Diğer Marmara Şehirleri</h3>
                <p className="text-gray-600 mb-4">
                  Bursa, Kocaeli, Sakarya, Balıkesir ve Tekirdağ illerinde de 
                  hurda araç alım hizmetimiz bulunmaktadır.
                </p>
                <div className="space-y-4 text-sm text-gray-600">
                  <div>
                    <h4 className="font-semibold text-primary">Bursa Hurda Araç:</h4>
                    <p>Osmangazi, Nilüfer, Yıldırım hurda araç alım</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-primary">Kocaeli Hurda Araç:</h4>
                    <p>İzmit, Gebze, Derince hurda araç alım</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-primary">Sakarya Hurda Araç:</h4>
                    <p>Adapazarı, Serdivan hurda araç alım</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Legal Process */}
      <section className="section">
        <div className="container">
          <h2 className="text-center mb-12">
            Hurda Araç Alım İşlemleri ve Gerekli Belgeler
          </h2>
          <div className="grid grid-3">
            <div className="card text-center">
              <div className="card-body">
                <div className="feature-icon mb-6">
                  <i className="fas fa-file-contract"></i>
                </div>
                <h3 className="feature-title">Gerekli Belgeler</h3>
                <ul className="text-gray-600 space-y-2 text-left">
                  <li>• Araç ruhsatı</li>
                  <li>• Kimlik fotokopisi</li>
                  <li>• Noter satış belgesi</li>
                  <li>• Hurdaya çıkarma belgesi</li>
                </ul>
              </div>
            </div>

            <div className="card text-center">
              <div className="card-body">
                <div className="feature-icon mb-6">
                  <i className="fas fa-stamp"></i>
                </div>
                <h3 className="feature-title">Resmi İşlemler</h3>
                <ul className="text-gray-600 space-y-2 text-left">
                  <li>• Trafik tescil iptali</li>
                  <li>• Plaka iade işlemi</li>
                  <li>• Vergi daire bildirimi</li>
                  <li>• Sigorta iptali</li>
                </ul>
              </div>
            </div>

            <div className="card text-center">
              <div className="card-body">
                <div className="feature-icon mb-6">
                  <i className="fas fa-certificate"></i>
                </div>
                <h3 className="feature-title">Sertifikalar</h3>
                <ul className="text-gray-600 space-y-2 text-left">
                  <li>• Hurdaya çıkarma sertifikası</li>
                  <li>• Geri dönüşüm belgesi</li>
                  <li>• Çevre izin belgesi</li>
                  <li>• İmha raporu</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section bg-light">
        <div className="container container-narrow">
          <h2 className="text-center mb-12">
            Hurda Araç Alım Hakkında Sıkça Sorulan Sorular
          </h2>
          <div className="space-y-6">
            <div className="card">
              <div className="card-body">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  Hurda araç ne zaman satmalıyım?
                </h3>
                <p className="text-gray-600">
                  Aracınızın tamir masrafı araç değerinin %80'ini aştığında, 20+ yaşında olduğunda, 
                  güvenlik muayenesinden geçemediğinde hurda olarak satmayı değerlendirebilirsiniz.
                </p>
              </div>
            </div>

            <div className="card">
              <div className="card-body">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  Hurda araç fiyatı nasıl belirlenir?
                </h3>
                <p className="text-gray-600">
                  Araç ağırlığı, metal türü, kullanılabilir parça durumu, marka-model ve güncel hurda fiyatları 
                  dikkate alınarak değerlendirme yapılır.
                </p>
              </div>
            </div>

            <div className="card">
              <div className="card-body">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  Hurda araç işlemleri ne kadar sürer?
                </h3>
                <p className="text-gray-600">
                  Belgeler hazır olduğunda, ekspertiz sonrası anlaşma sağlandıktan sonra 
                  aynı gün içinde tüm işlemler tamamlanır ve ödeme yapılır.
                </p>
              </div>
            </div>

            <div className="card">
              <div className="card-body">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  Çalışmayan araç da alıyor musunuz?
                </h3>
                <p className="text-gray-600">
                  Evet, çalışmayan, motor olmayan, kaza görmüş her türlü hurda aracı alıyoruz. 
                  Çekici ile yerinden teslim alırız.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta-section section">
        <div className="container">
          <div className="cta-content">
            <h2 className="cta-title">
              Hurda Aracınızı Çevre Dostu Şekilde Değerlendirin
            </h2>
            <p className="cta-subtitle">
              Marmara bölgesinde en uygun fiyatla hurda araç alım ve geri dönüşüm garantisi
            </p>
            <div className="hero-buttons">
              <button 
                onClick={handlePhoneClick}
                className="btn btn-primary btn-lg"
              >
                <i className="fas fa-phone"></i>
                Hemen Ara: 0536 929 86 06
              </button>
              <button 
                onClick={handleWhatsAppClick}
                className="btn btn-success btn-lg"
              >
                <i className="fab fa-whatsapp"></i>
                WhatsApp: Anında Teklif
              </button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default HurdaAracPage;