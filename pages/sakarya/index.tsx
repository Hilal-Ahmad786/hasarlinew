import { NextSeo } from 'next-seo';
import Layout from '../../components/Layout';
import { useEffect } from 'react';

export default function Sakarya() {
  useEffect(() => {
    // Google Analytics tracking
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'page_view', {
        page_title: 'Sakarya Hasarlı Araç Alan',
        page_location: window.location.href,
      });
    }
  }, []);

  const jsonLdData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Sakarya Hasarlı Araç Alan",
    "description": "Sakarya'da hasarlı araç alım hizmeti. Adapazarı, Serdivan, Arifiye, Ferizli'de 30 dakikada nakit teklif, ücretsiz ekspertiz ve çekici hizmeti.",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Sakarya",
      "addressRegion": "Sakarya", 
      "addressCountry": "TR"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 40.7569,
      "longitude": 30.3781
    },
    "url": process.env.NODE_ENV === 'production' ? 'https://marmarahasarliarac.com/sakarya' : 'http://localhost:3000/sakarya',
    "telephone": "+905331234567",
    "areaServed": [
      "Adapazarı", "Serdivan", "Arifiye", "Ferizli", "Geyve", "Hendek",
      "Karapürçek", "Karasu", "Kaynarca", "Kocaali", "Pamukova", "Sapanca",
      "Taraklı", "Akyazı", "Erenler", "Söğütlü"
    ],
    "openingHours": "Mo-Su 00:00-23:59",
    "priceRange": "$$"
  };

  return (
    <>
      <NextSeo
        title="Sakarya Hasarlı Araç Alan - Adapazarı Serdivan | 30 Dakikada Nakit"
        description="Sakarya'da hasarlı araç alım uzmanı. Adapazarı, Serdivan, Arifiye, Ferizli'de kazalı, hasarlı, pert araç alıyoruz. 30 dakikada nakit teklif, ücretsiz çekici."
        canonical={`${process.env.NODE_ENV === 'production' ? 'https://marmarahasarliarac.com' : 'http://localhost:3000'}/sakarya`}
        openGraph={{
          title: 'Sakarya Hasarlı Araç Alan - En Uygun Fiyat Garantisi',
          description: 'Sakarya hasarlı araç satmak istiyorsanız doğru yerdesiniz. Adapazarı, Serdivan geneli 30 dakikada nakit teklif.',
          images: [
            {
              url: '/images/sakarya-hasarli-arac-og.jpg',
              width: 1200,
              height: 630,
              alt: 'Sakarya Hasarlı Araç Alan',
            },
          ],
          type: 'website',
        }}
        additionalMetaTags={[
          {
            name: 'keywords',
            content: 'sakarya hasarlı araç alan, adapazarı hasarlı araç, serdivan kazalı araç alan, arifiye hasarlı araç, ferizli araç alan, sakarya araç satan yerler, adapazarı araç ekspertizi'
          },
          {
            name: 'geo.region',
            content: 'TR-54'
          },
          {
            name: 'geo.placename',
            content: 'Sakarya, Adapazarı, Serdivan, Arifiye'
          }
        ]}
      />
      
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdData) }}
      />

      <Layout>
        <main>
          {/* Hero Section */}
          <section className="bg-gradient-to-r from-green-600 to-green-700 text-white py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div>
                  <h1 className="text-4xl md:text-5xl font-bold mb-4">
                    <span className="text-yellow-300">Sakarya</span> Hasarlı Araç Alan
                  </h1>
                  <p className="text-xl mb-6 text-green-100">
                    Adapazarı, Serdivan, Arifiye, Ferizli'de hasarlı aracınızı en uygun fiyata alıyoruz. 
                    30 dakikada ekspertiz, anında nakit ödeme.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <button 
                      onClick={() => window.gtag?.('event', 'phone_call', { event_category: 'Sakarya Hero' })}
                      className="bg-yellow-400 text-gray-900 px-8 py-3 rounded-lg font-semibold hover:bg-yellow-300 transition-colors flex items-center justify-center"
                    >
                      📞 Hemen Ara: 0533 123 4567
                    </button>
                    <button 
                      onClick={() => window.gtag?.('event', 'whatsapp_click', { event_category: 'Sakarya Hero' })}
                      className="bg-blue-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors flex items-center justify-center"
                    >
                      💬 WhatsApp Teklif Al
                    </button>
                  </div>
                </div>
                <div className="text-center lg:text-right">
                  <div className="bg-white bg-opacity-10 p-8 rounded-lg backdrop-blur-sm">
                    <h3 className="text-2xl font-bold mb-6 text-yellow-300">Sakarya Geneli Hizmet</h3>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <ul className="space-y-2 text-left">
                          <li>• Adapazarı hasarlı araç</li>
                          <li>• Serdivan kazalı araç</li>
                          <li>• Arifiye hasarlı araç</li>
                          <li>• Ferizli araç alım</li>
                        </ul>
                      </div>
                      <div>
                        <ul className="space-y-2 text-left">
                          <li>• Hendek araç</li>
                          <li>• Sapanca araç</li>
                          <li>• Geyve araç</li>
                          <li>• Karasu araç</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Sakarya Districts */}
          <section className="py-16 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
                Sakarya İlçelerinde Hasarlı Araç Alım Hizmeti
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div className="bg-white p-6 rounded-lg shadow-lg">
                  <h3 className="text-xl font-semibold mb-4 text-green-600">Adapazarı Hasarlı Araç Alan</h3>
                  <p className="text-gray-600 mb-4">
                    Adapazarı merkez ve tüm mahallelerinde hasarlı araç alım hizmeti. 
                    D-100 ve TEM otoyolu kaza araçları için acil hizmet.
                  </p>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Merkez mahalleler</li>
                    <li>• Yeni mahalle</li>
                    <li>• Kemalpaşa mahallesi</li>
                    <li>• Cumhuriyet mahallesi</li>
                  </ul>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-lg">
                  <h3 className="text-xl font-semibold mb-4 text-green-600">Serdivan Hasarlı Araç Alan</h3>
                  <p className="text-gray-600 mb-4">
                    Serdivan ilçesi modern konut bölgelerinde hasarlı araç alım hizmeti. 
                    Sakarya Üniversitesi çevresi özel hizmet.
                  </p>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Serdivan merkez</li>
                    <li>• Kemalpaşa bölgesi</li>
                    <li>• Üniversite çevresi</li>
                    <li>• Orman mahallesi</li>
                  </ul>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-lg">
                  <h3 className="text-xl font-semibold mb-4 text-green-600">Arifiye Hasarlı Araç Alan</h3>
                  <p className="text-gray-600 mb-4">
                    Arifiye tren istasyonu ve çevre bölgelerde hasarlı araç alım. 
                    Demiryolu geçiş bölgesi kaza araçları.
                  </p>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Arifiye merkez</li>
                    <li>• Tren istasyonu çevresi</li>
                    <li>• Demiryolu bölgesi</li>
                    <li>• İstasyon mahallesi</li>
                  </ul>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-lg">
                  <h3 className="text-xl font-semibold mb-4 text-green-600">Ferizli Hasarlı Araç Alan</h3>
                  <p className="text-gray-600 mb-4">
                    Ferizli ilçesi kırsal ve merkez bölgelerde hasarlı araç alım hizmeti. 
                    Tarımsal alan araçları özel değerlendirme.
                  </p>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Ferizli merkez</li>
                    <li>• Kırsal mahalleler</li>
                    <li>• Tarım bölgesi</li>
                    <li>• Köy yolları</li>
                  </ul>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-lg">
                  <h3 className="text-xl font-semibold mb-4 text-green-600">Sapanca-Hendek Araç Alan</h3>
                  <p className="text-gray-600 mb-4">
                    Sapanca Gölü çevresi ve Hendek ilçesinde hasarlı araç alım. 
                    Doğal güzellik bölgesi araç alımı.
                  </p>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Sapanca göl çevresi</li>
                    <li>• Hendek merkez</li>
                    <li>• Turizm bölgesi</li>
                    <li>• Maşukiye bölgesi</li>
                  </ul>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-lg">
                  <h3 className="text-xl font-semibold mb-4 text-green-600">Diğer İlçeler</h3>
                  <p className="text-gray-600 mb-4">
                    Geyve, Karasu, Kaynarca, Kocaali, Pamukova, Taraklı, 
                    Akyazı, Erenler ilçelerinde de hizmet veriyoruz.
                  </p>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Geyve araç alım</li>
                    <li>• Karasu araç alım</li>
                    <li>• Pamukova araç alım</li>
                    <li>• Taraklı araç alım</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Services */}
          <section className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
                Sakarya'da Aldığımız Araç Türleri
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-green-50 p-6 rounded-lg text-center">
                  <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🚗</span>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Hasarlı Araç</h3>
                  <p className="text-gray-600 text-sm">Kaza hasarı bulunan her türlü araç</p>
                </div>
                <div className="bg-green-50 p-6 rounded-lg text-center">
                  <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">💥</span>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Kazalı Araç</h3>
                  <p className="text-gray-600 text-sm">TEM, D-100 kaza araçları</p>
                </div>
                <div className="bg-green-50 p-6 rounded-lg text-center">
                  <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🔧</span>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Motor Aralı</h3>
                  <p className="text-gray-600 text-sm">Motor hasarlı ve aralı araçlar</p>
                </div>
                <div className="bg-green-50 p-6 rounded-lg text-center">
                  <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🌊</span>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Su Hasarlı</h3>
                  <p className="text-gray-600 text-sm">Sel ve su hasarlı araçlar</p>
                </div>
              </div>
            </div>
          </section>

          {/* Nature and Tourism Focus */}
          <section className="py-16 bg-green-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
                Doğal Güzellikler Bölgesi Özel Hizmeti
              </h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                  <h3 className="text-2xl font-bold text-green-600 mb-6">
                    Sapanca Gölü ve Çevre Bölgeler
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Sakarya'nın doğal güzellikler bölgesinde bulunan hasarlı araçlar için özel hizmet. 
                    Sapanca Gölü, Maşukiye, doğa turizmi alanları için çevre dostu çekici hizmeti.
                  </p>
                  <ul className="space-y-3 text-gray-600">
                    <li className="flex items-start">
                      <span className="text-green-600 mr-2 mt-1">•</span>
                      <span><strong>Sapanca Gölü:</strong> Çevre dostu araç kaldırma</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-600 mr-2 mt-1">•</span>
                      <span><strong>Maşukiye:</strong> Doğa turizmi bölgesi özel hizmet</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-600 mr-2 mt-1">•</span>
                      <span><strong>Kartepe Yakını:</strong> Kayak merkezi araç alımı</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-600 mr-2 mt-1">•</span>
                      <span><strong>Ormanlık Alanlar:</strong> Doğal alan içi güvenli çekici</span>
                    </li>
                  </ul>
                </div>
                <div className="bg-white p-8 rounded-lg shadow-lg">
                  <h4 className="text-xl font-semibold mb-4 text-green-600">Doğa Dostu Hizmet Avantajları</h4>
                  <div className="space-y-4">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center mr-4">
                        <span className="text-sm">🌱</span>
                      </div>
                      <span>Çevre kirliliği önleyici önlemler</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center mr-4">
                        <span className="text-sm">🏞️</span>
                      </div>
                      <span>Doğal alan koruma hassasiyeti</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center mr-4">
                        <span className="text-sm">🚛</span>
                      </div>
                      <span>Özel off-road çekici ekipmanları</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center mr-4">
                        <span className="text-sm">⏰</span>
                      </div>
                      <span>7/24 doğa turizmi bölgesi hizmeti</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Agricultural Vehicles */}
          <section className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
                Tarımsal Araç ve Ticari Araç Alımı
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-gray-50 p-8 rounded-lg">
                  <h3 className="text-2xl font-semibold mb-6 text-green-600">Tarımsal Araçlar</h3>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-gray-900">Tarım Makineleri Hasarlı</h4>
                      <p className="text-gray-600 text-sm">Traktör, biçerdöver, tarımsal ekipman hasarlı araçlar</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Kırsal Alan Araçları</h4>
                      <p className="text-gray-600 text-sm">Köy yolları, arazi araçları, pick-up hasarlı araçlar</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Hayvancılık Araçları</h4>
                      <p className="text-gray-600 text-sm">Süt taşıma, hayvan nakliye araçları hasarlı alım</p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-gray-50 p-8 rounded-lg">
                  <h3 className="text-2xl font-semibold mb-6 text-green-600">Ticari Araçlar</h3>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-gray-900">Kamyonet ve Minibüs</h4>
                      <p className="text-gray-600 text-sm">Sakarya geneli ticari araç hasarlı alım</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Turizm Araçları</h4>
                      <p className="text-gray-600 text-sm">Sapanca turizm bölgesi araç hasarlı alım</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Kargo ve Nakliye</h4>
                      <p className="text-gray-600 text-sm">Hafif ticari araç, kargo araçları hasarlı</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* University Area Special Service */}
          <section className="py-16 bg-green-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
                Üniversite Bölgesi Özel Hizmeti
              </h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white p-8 rounded-lg shadow-lg">
                  <h3 className="text-2xl font-semibold mb-6 text-green-600">Sakarya Üniversitesi Çevresi</h3>
                  <p className="text-gray-600 mb-6">
                    Sakarya Üniversitesi ve çevre bölgelerde öğrenci araçları için özel hasarlı araç alım hizmeti. 
                    Genç sürücü kaza araçları için anlayışlı yaklaşım.
                  </p>
                  <ul className="space-y-3 text-gray-600">
                    <li className="flex items-start">
                      <span className="text-green-600 mr-2 mt-1">•</span>
                      <span>Öğrenci araçları özel fiyatlandırma</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-600 mr-2 mt-1">•</span>
                      <span>Üniversite kampüsü içi araç kaldırma</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-600 mr-2 mt-1">•</span>
                      <span>Eğitim süresince özel ödeme planları</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-600 mr-2 mt-1">•</span>
                      <span>Serdivan eğitim bölgesi hızlı hizmet</span>
                    </li>
                  </ul>
                </div>
                
                <div className="bg-white p-8 rounded-lg shadow-lg">
                  <h3 className="text-2xl font-semibold mb-6 text-green-600">Genç Sürücü Desteği</h3>
                  <div className="space-y-4">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center mr-4">
                        <span className="text-sm">🎓</span>
                      </div>
                      <span>Öğrenci kimliği ile ek indirim</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center mr-4">
                        <span className="text-sm">💰</span>
                      </div>
                      <span>Düşük bütçe araçlar için özel değerlendirme</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center mr-4">
                        <span className="text-sm">🤝</span>
                      </div>
                      <span>Sigorta işlemleri rehberlik hizmeti</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center mr-4">
                        <span className="text-sm">⚡</span>
                      </div>
                      <span>Kampüs içi 30 dakikalık hızlı hizmet</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Call to Action */}
          <section className="py-16 bg-green-600">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <h2 className="text-3xl font-bold text-white mb-4">
                Sakarya'da Hasarlı Aracınızı Hemen Değerlendirin
              </h2>
              <p className="text-green-100 mb-8 text-lg">
                Adapazarı, Serdivan, Sapanca geneli en uygun fiyat garantisi
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button 
                  onClick={() => window.gtag?.('event', 'phone_call', { event_category: 'Sakarya CTA' })}
                  className="bg-white text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                >
                  📞 Hemen Ara: 0533 123 4567
                </button>
                <button 
                  onClick={() => window.gtag?.('event', 'whatsapp_click', { event_category: 'Sakarya CTA' })}
                  className="bg-blue-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors"
                >
                  💬 WhatsApp: Anında Teklif
                </button>
              </div>
            </div>
          </section>
        </main>
      </Layout>
    </>
  );
}