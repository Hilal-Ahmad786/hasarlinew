import { NextSeo } from 'next-seo';
import Layout from '../../components/Layout';
import { useEffect } from 'react';

export default function Kocaeli() {
  useEffect(() => {
    // Google Analytics tracking
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'page_view', {
        page_title: 'Kocaeli Hasarlı Araç Alan',
        page_location: window.location.href,
      });
    }
  }, []);

  const jsonLdData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Kocaeli Hasarlı Araç Alan",
    "description": "Kocaeli'nde hasarlı araç alım hizmeti. İzmit, Gebze, Derince, Körfez'de 30 dakikada nakit teklif, ücretsiz ekspertiz ve çekici hizmeti.",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Kocaeli",
      "addressRegion": "Kocaeli",
      "addressCountry": "TR"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 40.8533,
      "longitude": 29.8815
    },
    "url": process.env.NODE_ENV === 'production' ? 'https://marmarahasarliarac.com/kocaeli' : 'http://localhost:3000/kocaeli',
    "telephone": "+905331234567",
    "areaServed": [
      "İzmit", "Gebze", "Derince", "Körfez", "Başiskele", "Çayırova", 
      "Darıca", "Dilovası", "Gölcük", "Kandıra", "Karamürsel", "Kartepe"
    ],
    "openingHours": "Mo-Su 00:00-23:59",
    "priceRange": "$$"
  };

  return (
    <>
      <NextSeo
        title="Kocaeli Hasarlı Araç Alan - İzmit Gebze Derince | 30 Dakikada Nakit"
        description="Kocaeli'nde hasarlı araç alım uzmanı. İzmit, Gebze, Derince, Körfez'de kazalı, hasarlı, pert araç alıyoruz. 30 dakikada nakit teklif, ücretsiz çekici."
        canonical={`${process.env.NODE_ENV === 'production' ? 'https://marmarahasarliarac.com' : 'http://localhost:3000'}/kocaeli`}
        openGraph={{
          title: 'Kocaeli Hasarlı Araç Alan - En Uygun Fiyat Garantisi',
          description: 'Kocaeli hasarlı araç satmak istiyorsanız doğru yerdesiniz. İzmit, Gebze, Derince geneli 30 dakikada nakit teklif.',
          images: [
            {
              url: '/images/kocaeli-hasarli-arac-og.jpg',
              width: 1200,
              height: 630,
              alt: 'Kocaeli Hasarlı Araç Alan',
            },
          ],
          type: 'website',
        }}
        additionalMetaTags={[
          {
            name: 'keywords',
            content: 'kocaeli hasarlı araç alan, izmit hasarlı araç, gebze kazalı araç alan, derince hasarlı araç, körfez araç alan, kocaeli araç satan yerler, izmit araç ekspertizi'
          },
          {
            name: 'geo.region',
            content: 'TR-41'
          },
          {
            name: 'geo.placename',
            content: 'Kocaeli, İzmit, Gebze, Derince'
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
          <section className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div>
                  <h1 className="text-4xl md:text-5xl font-bold mb-4">
                    <span className="text-yellow-300">Kocaeli</span> Hasarlı Araç Alan
                  </h1>
                  <p className="text-xl mb-6 text-blue-100">
                    İzmit, Gebze, Derince, Körfez'de hasarlı aracınızı en uygun fiyata alıyoruz. 
                    30 dakikada ekspertiz, anında nakit ödeme.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <button 
                      onClick={() => window.gtag?.('event', 'phone_call', { event_category: 'Kocaeli Hero' })}
                      className="bg-yellow-400 text-gray-900 px-8 py-3 rounded-lg font-semibold hover:bg-yellow-300 transition-colors flex items-center justify-center"
                    >
                      📞 Hemen Ara: 0533 123 4567
                    </button>
                    <button 
                      onClick={() => window.gtag?.('event', 'whatsapp_click', { event_category: 'Kocaeli Hero' })}
                      className="bg-green-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-600 transition-colors flex items-center justify-center"
                    >
                      💬 WhatsApp Teklif Al
                    </button>
                  </div>
                </div>
                <div className="text-center lg:text-right">
                  <div className="bg-white bg-opacity-10 p-8 rounded-lg backdrop-blur-sm">
                    <h3 className="text-2xl font-bold mb-6 text-yellow-300">Kocaeli Geneli Hizmet</h3>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <ul className="space-y-2 text-left">
                          <li>• İzmit hasarlı araç</li>
                          <li>• Gebze kazalı araç</li>
                          <li>• Derince hasarlı araç</li>
                          <li>• Körfez araç alım</li>
                        </ul>
                      </div>
                      <div>
                        <ul className="space-y-2 text-left">
                          <li>• Başiskele araç</li>
                          <li>• Çayırova araç</li>
                          <li>• Darıca araç</li>
                          <li>• Dilovası araç</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Kocaeli Districts */}
          <section className="py-16 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
                Kocaeli İlçelerinde Hasarlı Araç Alım Hizmeti
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div className="bg-white p-6 rounded-lg shadow-lg">
                  <h3 className="text-xl font-semibold mb-4 text-blue-600">İzmit Hasarlı Araç Alan</h3>
                  <p className="text-gray-600 mb-4">
                    İzmit merkez ve mahallelerinde hasarlı araç alım hizmeti veriyoruz. 
                    Körfez köprüsü yakını, OSB bölgesi için özel hizmet.
                  </p>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Merkez mahalleler</li>
                    <li>• OSB civarı</li>
                    <li>• Körfez köprüsü yakını</li>
                    <li>• İzmit Belediyesi çevresi</li>
                  </ul>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-lg">
                  <h3 className="text-xl font-semibold mb-4 text-blue-600">Gebze Hasarlı Araç Alan</h3>
                  <p className="text-gray-600 mb-4">
                    Gebze OSB, GOSB bölgesinde çalışan araç sahiplerine özel hizmet. 
                    Sanayi bölgesi iş kazası araçları için acil hizmet.
                  </p>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Gebze OSB</li>
                    <li>• GOSB sanayi bölgesi</li>
                    <li>• Gebze merkez</li>
                    <li>• TEM otoyolu yakını</li>
                  </ul>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-lg">
                  <h3 className="text-xl font-semibold mb-4 text-blue-600">Derince Hasarlı Araç Alan</h3>
                  <p className="text-gray-600 mb-4">
                    Derince liman bölgesi ve sanayi alanındaki hasarlı araçlar için 
                    hızlı çekici hizmeti sunuyoruz.
                  </p>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Derince limanı çevresi</li>
                    <li>• Sanayi mahallesi</li>
                    <li>• TÜPRAŞ yakını</li>
                    <li>• Derince merkez</li>
                  </ul>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-lg">
                  <h3 className="text-xl font-semibold mb-4 text-blue-600">Körfez Hasarlı Araç Alan</h3>
                  <p className="text-gray-600 mb-4">
                    Körfez ilçesinde deniz kenarı ve merkez bölgelerde 
                    hasarlı araç alım hizmeti veriyoruz.
                  </p>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Körfez merkez</li>
                    <li>• Deniz kenarı</li>
                    <li>• Yahya Kaptan mahallesi</li>
                    <li>• İncirlik bölgesi</li>
                  </ul>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-lg">
                  <h3 className="text-xl font-semibold mb-4 text-blue-600">Çayırova-Darıca Araç Alan</h3>
                  <p className="text-gray-600 mb-4">
                    Çayırova ve Darıca ilçelerinde sanayi ve konut bölgelerinde 
                    hasarlı araç alım hizmeti.
                  </p>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Çayırova merkez</li>
                    <li>• Darıca OSB</li>
                    <li>• Kazımpaşa mahallesi</li>
                    <li>• Bayramoğlu bölgesi</li>
                  </ul>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-lg">
                  <h3 className="text-xl font-semibold mb-4 text-blue-600">Diğer İlçeler</h3>
                  <p className="text-gray-600 mb-4">
                    Başiskele, Dilovası, Gölcük, Kandıra, Karamürsel, Kartepe 
                    ilçelerinde de hizmet veriyoruz.
                  </p>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Başiskele araç alım</li>
                    <li>• Dilovası araç alım</li>
                    <li>• Gölcük araç alım</li>
                    <li>• Kandıra araç alım</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Services */}
          <section className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
                Kocaeli'nde Aldığımız Araç Türleri
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-blue-50 p-6 rounded-lg text-center">
                  <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🚗</span>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Hasarlı Araç</h3>
                  <p className="text-gray-600 text-sm">Kaza hasarı bulunan her türlü araç</p>
                </div>
                <div className="bg-blue-50 p-6 rounded-lg text-center">
                  <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">💥</span>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Kazalı Araç</h3>
                  <p className="text-gray-600 text-sm">TEM, D-100 kaza araçları</p>
                </div>
                <div className="bg-blue-50 p-6 rounded-lg text-center">
                  <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🔧</span>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Motor Aralı</h3>
                  <p className="text-gray-600 text-sm">Motor hasarlı ve aralı araçlar</p>
                </div>
                <div className="bg-blue-50 p-6 rounded-lg text-center">
                  <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">📋</span>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Pert Araç</h3>
                  <p className="text-gray-600 text-sm">Sigorta pert araçları</p>
                </div>
              </div>
            </div>
          </section>

          {/* Industrial Focus */}
          <section className="py-16 bg-blue-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
                Kocaeli Sanayi Bölgesi Özel Hizmeti
              </h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                  <h3 className="text-2xl font-bold text-blue-600 mb-6">
                    OSB ve Sanayi Tesisleri İçin Özel Çözümler
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Kocaeli'nin büyük sanayi bölgelerinde çalışan firmalara özel hasarlı araç 
                    alım hizmeti sunuyoruz. İş kazası geçiren araçlar için acil müdahale.
                  </p>
                  <ul className="space-y-3 text-gray-600">
                    <li className="flex items-start">
                      <span className="text-blue-600 mr-2 mt-1">•</span>
                      <span><strong>Gebze OSB:</strong> 7/24 acil çekici hizmeti</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-600 mr-2 mt-1">•</span>
                      <span><strong>GOSB:</strong> Sanayi araçları özel fiyatlandırma</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-600 mr-2 mt-1">•</span>
                      <span><strong>Derince OSB:</strong> Liman bölgesi hızlı hizmet</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-600 mr-2 mt-1">•</span>
                      <span><strong>TÜPRAŞ Bölgesi:</strong> Endüstriyel araç alımı</span>
                    </li>
                  </ul>
                </div>
                <div className="bg-white p-8 rounded-lg shadow-lg">
                  <h4 className="text-xl font-semibold mb-4 text-blue-600">Sanayi Araçları İçin Avantajlar</h4>
                  <div className="space-y-4">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center mr-4">
                        <span className="text-sm">✓</span>
                      </div>
                      <span>Filo araçları için toplu alım</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center mr-4">
                        <span className="text-sm">✓</span>
                      </div>
                      <span>İş kazası araçları acil müdahale</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center mr-4">
                        <span className="text-sm">✓</span>
                      </div>
                      <span>Kurumsal fatura ve belgeler</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center mr-4">
                        <span className="text-sm">✓</span>
                      </div>
                      <span>Sanayi bölgesi içi ücretsiz çekici</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Traffic Routes */}
          <section className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
                Kocaeli Yol Güzergahları Kaza Hizmeti
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-gray-50 p-8 rounded-lg">
                  <h3 className="text-2xl font-semibold mb-6 text-blue-600">Ana Yol Güzergahları</h3>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-gray-900">TEM Otoyolu Kaza Araçları</h4>
                      <p className="text-gray-600 text-sm">İstanbul-Ankara yönü, Gebze-İzmit arası kaza araçları için hızlı müdahale</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">D-100 Kaza Araçları</h4>
                      <p className="text-gray-600 text-sm">Gebze-Adapazarı arası sahil yolu kaza araçları</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">D-130 Kaza Araçları</h4>
                      <p className="text-gray-600 text-sm">İzmit-Sapanca-Sakarya yönü kaza araçları</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Körfez Köprüsü</h4>
                      <p className="text-gray-600 text-sm">Köprü geçiş bölgesi kaza araçları özel hizmet</p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-gray-50 p-8 rounded-lg">
                  <h3 className="text-2xl font-semibold mb-6 text-blue-600">Bölgesel Avantajlarımız</h3>
                  <ul className="space-y-3 text-gray-600">
                    <li className="flex items-start">
                      <span className="text-green-500 mr-2 mt-1">✓</span>
                      <span><strong>Hızlı Erişim:</strong> Kocaeli geneli 30 dakikada</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-500 mr-2 mt-1">✓</span>
                      <span><strong>Otoyol Yakını:</strong> TEM ve D-100 çıkış avantajı</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-500 mr-2 mt-1">✓</span>
                      <span><strong>Sanayi Uzmanlığı:</strong> Endüstriyel araç tecrübesi</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-500 mr-2 mt-1">✓</span>
                      <span><strong>Körfez Bölgesi:</strong> Denizcilik sektörü araçları</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-500 mr-2 mt-1">✓</span>
                      <span><strong>İstanbul Yakınlığı:</strong> Büyükşehir erişim kolaylığı</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Call to Action */}
          <section className="py-16 bg-blue-600">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <h2 className="text-3xl font-bold text-white mb-4">
                Kocaeli'nde Hasarlı Aracınızı Hemen Değerlendirin
              </h2>
              <p className="text-blue-100 mb-8 text-lg">
                İzmit, Gebze, Derince geneli en uygun fiyat garantisi
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button 
                  onClick={() => window.gtag?.('event', 'phone_call', { event_category: 'Kocaeli CTA' })}
                  className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                >
                  📞 Hemen Ara: 0533 123 4567
                </button>
                <button 
                  onClick={() => window.gtag?.('event', 'whatsapp_click', { event_category: 'Kocaeli CTA' })}
                  className="bg-green-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-600 transition-colors"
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