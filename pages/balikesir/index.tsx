import { NextSeo } from 'next-seo';
import Layout from '../../components/Layout';
import { useEffect } from 'react';

export default function Balikesir() {
  useEffect(() => {
    // Google Analytics tracking
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'page_view', {
        page_title: 'Balıkesir Hasarlı Araç Alan',
        page_location: window.location.href,
      });
    }
  }, []);

  const jsonLdData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Balıkesir Hasarlı Araç Alan",
    "description": "Balıkesir'de hasarlı araç alım hizmeti. Bandırma, Edremit, Ayvalık, Gönen'de 30 dakikada nakit teklif, ücretsiz ekspertiz ve çekici hizmeti.",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Balıkesir",
      "addressRegion": "Balıkesir",
      "addressCountry": "TR"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 39.6484,
      "longitude": 27.8826
    },
    "url": process.env.NODE_ENV === 'production' ? 'https://marmarahasarliarac.com/balikesir' : 'http://localhost:3000/balikesir',
    "telephone": "+905331234567",
    "areaServed": [
      "Balıkesir Merkez", "Bandırma", "Edremit", "Ayvalık", "Gönen", "Susurluk",
      "Bigadiç", "Burhaniye", "Dursunbey", "Havran", "İvrindi", "Kepsut",
      "Manyas", "Marmara", "Savaştepe", "Sındırgı", "Erdek"
    ],
    "openingHours": "Mo-Su 00:00-23:59",
    "priceRange": "$$"
  };

  return (
    <>
      <NextSeo
        title="Balıkesir Hasarlı Araç Alan - Bandırma Edremit Ayvalık | 30 Dakikada Nakit"
        description="Balıkesir'de hasarlı araç alım uzmanı. Bandırma, Edremit, Ayvalık, Gönen'de kazalı, hasarlı, pert araç alıyoruz. 30 dakikada nakit teklif, ücretsiz çekici."
        canonical={`${process.env.NODE_ENV === 'production' ? 'https://marmarahasarliarac.com' : 'http://localhost:3000'}/balikesir`}
        openGraph={{
          title: 'Balıkesir Hasarlı Araç Alan - En Uygun Fiyat Garantisi',
          description: 'Balıkesir hasarlı araç satmak istiyorsanız doğru yerdesiniz. Bandırma, Edremit, Ayvalık geneli 30 dakikada nakit teklif.',
          images: [
            {
              url: '/images/balikesir-hasarli-arac-og.jpg',
              width: 1200,
              height: 630,
              alt: 'Balıkesir Hasarlı Araç Alan',
            },
          ],
          type: 'website',
        }}
        additionalMetaTags={[
          {
            name: 'keywords',
            content: 'balıkesir hasarlı araç alan, bandırma hasarlı araç, edremit kazalı araç alan, ayvalık hasarlı araç, gönen araç alan, balıkesir araç satan yerler, bandırma araç ekspertizi'
          },
          {
            name: 'geo.region',
            content: 'TR-10'
          },
          {
            name: 'geo.placename',
            content: 'Balıkesir, Bandırma, Edremit, Ayvalık'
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
          <section className="bg-gradient-to-r from-purple-600 to-purple-700 text-white py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div>
                  <h1 className="text-4xl md:text-5xl font-bold mb-4">
                    <span className="text-yellow-300">Balıkesir</span> Hasarlı Araç Alan
                  </h1>
                  <p className="text-xl mb-6 text-purple-100">
                    Bandırma, Edremit, Ayvalık, Gönen'de hasarlı aracınızı en uygun fiyata alıyoruz. 
                    30 dakikada ekspertiz, anında nakit ödeme.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <button 
                      onClick={() => window.gtag?.('event', 'phone_call', { event_category: 'Balıkesir Hero' })}
                      className="bg-yellow-400 text-gray-900 px-8 py-3 rounded-lg font-semibold hover:bg-yellow-300 transition-colors flex items-center justify-center"
                    >
                      📞 Hemen Ara: 0533 123 4567
                    </button>
                    <button 
                      onClick={() => window.gtag?.('event', 'whatsapp_click', { event_category: 'Balıkesir Hero' })}
                      className="bg-green-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-600 transition-colors flex items-center justify-center"
                    >
                      💬 WhatsApp Teklif Al
                    </button>
                  </div>
                </div>
                <div className="text-center lg:text-right">
                  <div className="bg-white bg-opacity-10 p-8 rounded-lg backdrop-blur-sm">
                    <h3 className="text-2xl font-bold mb-6 text-yellow-300">Balıkesir Geneli Hizmet</h3>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <ul className="space-y-2 text-left">
                          <li>• Bandırma hasarlı araç</li>
                          <li>• Edremit kazalı araç</li>
                          <li>• Ayvalık hasarlı araç</li>
                          <li>• Gönen araç alım</li>
                        </ul>
                      </div>
                      <div>
                        <ul className="space-y-2 text-left">
                          <li>• Susurluk araç</li>
                          <li>• Burhaniye araç</li>
                          <li>• Erdek araç</li>
                          <li>• Manyas araç</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Balıkesir Districts */}
          <section className="py-16 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
                Balıkesir İlçelerinde Hasarlı Araç Alım Hizmeti
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div className="bg-white p-6 rounded-lg shadow-lg">
                  <h3 className="text-xl font-semibold mb-4 text-purple-600">Bandırma Hasarlı Araç Alan</h3>
                  <p className="text-gray-600 mb-4">
                    Bandırma liman şehri ve çevre bölgelerde hasarlı araç alım hizmeti. 
                    Marmara Denizi kıyısı turizm bölgesi araçları.
                  </p>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Bandırma merkez</li>
                    <li>• Liman bölgesi</li>
                    <li>• Şehir merkezi</li>
                    <li>• Sahil kesimi</li>
                  </ul>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-lg">
                  <h3 className="text-xl font-semibold mb-4 text-purple-600">Edremit Hasarlı Araç Alan</h3>
                  <p className="text-gray-600 mb-4">
                    Edremit Körfezi ve zeytinlik bölgelerde hasarlı araç alım hizmeti. 
                    Ege Denizi kıyısı turizm araçları özel hizmet.
                  </p>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Edremit merkez</li>
                    <li>• Körfez bölgesi</li>
                    <li>• Zeytinlik alanlar</li>
                    <li>• Kıyı şeridi</li>
                  </ul>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-lg">
                  <h3 className="text-xl font-semibold mb-4 text-purple-600">Ayvalık Hasarlı Araç Alan</h3>
                  <p className="text-gray-600 mb-4">
                    Ayvalık turizm bölgesi ve Cunda Adası çevresinde hasarlı araç alım. 
                    Tatil bölgesi araçları için özel hizmet.
                  </p>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Ayvalık merkez</li>
                    <li>• Cunda Adası yakını</li>
                    <li>• Turizm bölgesi</li>
                    <li>• Sahil kasabaları</li>
                  </ul>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-lg">
                  <h3 className="text-xl font-semibold mb-4 text-purple-600">Gönen Hasarlı Araç Alan</h3>
                  <p className="text-gray-600 mb-4">
                    Gönen ilçesi kaplıca turizmi ve merkez bölgelerde hasarlı araç alım. 
                    Termal turizm araçları değerlendirme.
                  </p>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Gönen merkez</li>
                    <li>• Kaplıca bölgesi</li>
                    <li>• Termal tesisler</li>
                    <li>• Çevre köyler</li>
                  </ul>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-lg">
                  <h3 className="text-xl font-semibold mb-4 text-purple-600">Susurluk-Burhaniye Araç</h3>
                  <p className="text-gray-600 mb-4">
                    Susurluk ve Burhaniye ilçelerinde hasarlı araç alım hizmeti. 
                    Karayolu güzergahı araç alımı.
                  </p>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Susurluk merkez</li>
                    <li>• Burhaniye merkez</li>
                    <li>• Karayolu güzergahı</li>
                    <li>• Çevre mahalleler</li>
                  </ul>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-lg">
                  <h3 className="text-xl font-semibold mb-4 text-purple-600">Diğer İlçeler</h3>
                  <p className="text-gray-600 mb-4">
                    Erdek, Manyas, Bigadiç, Dursunbey, Havran, İvrindi, 
                    Kepsut, Savaştepe ilçelerinde de hizmet veriyoruz.
                  </p>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Erdek araç alım</li>
                    <li>• Manyas araç alım</li>
                    <li>• Bigadiç araç alım</li>
                    <li>• Havran araç alım</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Tourism Focus */}
          <section className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
                Turizm Bölgesi Özel Hizmeti
              </h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                  <h3 className="text-2xl font-bold text-purple-600 mb-6">
                    Ege ve Marmara Kıyıları Turizm Araçları
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Balıkesir'in turizm bölgelerinde tatil sırasında hasar gören araçlar için özel hizmet. 
                    Ayvalık, Edremit, Bandırma kıyı şeridinde 7/24 acil hizmet.
                  </p>
                  <ul className="space-y-3 text-gray-600">
                    <li className="flex items-start">
                      <span className="text-purple-600 mr-2 mt-1">•</span>
                      <span><strong>Ayvalık Turizm:</strong> Cunda Adası çevresi özel hizmet</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-purple-600 mr-2 mt-1">•</span>
                      <span><strong>Edremit Körfezi:</strong> Sahil kesimi tatil araçları</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-purple-600 mr-2 mt-1">•</span>
                      <span><strong>Erdek Plajları:</strong> Marmara sahili turizm araçları</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-purple-600 mr-2 mt-1">•</span>
                      <span><strong>Gönen Kaplıcaları:</strong> Termal turizm araç alımı</span>
                    </li>
                  </ul>
                </div>
                <div className="bg-purple-50 p-8 rounded-lg shadow-lg">
                  <h4 className="text-xl font-semibold mb-4 text-purple-600">Turizm Sezonu Avantajları</h4>
                  <div className="space-y-4">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center mr-4">
                        <span className="text-sm">🏖️</span>
                      </div>
                      <span>Tatil bölgesi hızlı müdahale</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center mr-4">
                        <span className="text-sm">🚗</span>
                      </div>
                      <span>Kiralık araç hasarları özel değerlendirme</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center mr-4">
                        <span className="text-sm">📞</span>
                      </div>
                      <span>Turist araçları çoklu dil desteği</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center mr-4">
                        <span className="text-sm">⚡</span>
                      </div>
                      <span>Tatil süresince acil çekici hizmeti</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Agricultural and Port Services */}
          <section className="py-16 bg-purple-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
                Özel Sektör Araçları
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white p-8 rounded-lg shadow-lg">
                  <h3 className="text-2xl font-semibold mb-6 text-purple-600">Tarım ve Hayvancılık</h3>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-gray-900">Zeytinlik Araçları</h4>
                      <p className="text-gray-600 text-sm">Edremit Körfezi zeytinlik bölgesi tarım araçları hasarlı alım</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Hayvancılık Araçları</h4>
                      <p className="text-gray-600 text-sm">Süt üretimi, çiftlik araçları hasarlı alım</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Tarımsal Ekipman</h4>
                      <p className="text-gray-600 text-sm">Traktör, tarım makineleri hasarlı değerlendirme</p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white p-8 rounded-lg shadow-lg">
                  <h3 className="text-2xl font-semibold mb-6 text-purple-600">Liman ve Denizcilik</h3>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-gray-900">Bandırma Limanı</h4>
                      <p className="text-gray-600 text-sm">Liman işçi araçları, kargo araçları hasarlı alım</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Balıkçılık Araçları</h4>
                      <p className="text-gray-600 text-sm">Balık nakliye, denizcilik araçları hasarlı</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Turizm Tekneleri</h4>
                      <p className="text-gray-600 text-sm">Tekne treyler, deniz turizmi araçları</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Highway Services */}
          <section className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
                Karayolu Güzergahları Hizmeti
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-gray-50 p-8 rounded-lg">
                  <h3 className="text-2xl font-semibold mb-6 text-purple-600">Ana Karayolları</h3>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-gray-900">E90 Karayolu</h4>
                      <p className="text-gray-600 text-sm">İstanbul-İzmir karayolu Balıkesir geçiş bölgesi</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Çanakkale Yolu</h4>
                      <p className="text-gray-600 text-sm">Bandırma-Çanakkale arası kaza araçları</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Bursa Bağlantısı</h4>
                      <p className="text-gray-600 text-sm">Susurluk-Bursa arası karayolu araçları</p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-gray-50 p-8 rounded-lg">
                  <h3 className="text-2xl font-semibold mb-6 text-purple-600">Bölgesel Avantajlar</h3>
                  <ul className="space-y-3 text-gray-600">
                    <li className="flex items-start">
                      <span className="text-green-500 mr-2 mt-1">✓</span>
                      <span><strong>Stratejik Konum:</strong> Marmara-Ege geçiş noktası</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-500 mr-2 mt-1">✓</span>
                      <span><strong>Çoklu Erişim:</strong> Kara, deniz, hava ulaşımı</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-500 mr-2 mt-1">✓</span>
                      <span><strong>Turizm Merkezi:</strong> Yaz sezonu yoğun hizmet</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-500 mr-2 mt-1">✓</span>
                      <span><strong>Tarım Bölgesi:</strong> Özel tarımsal araç tecrübesi</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Call to Action */}
          <section className="py-16 bg-purple-600">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <h2 className="text-3xl font-bold text-white mb-4">
                Balıkesir'de Hasarlı Aracınızı Hemen Değerlendirin
              </h2>
              <p className="text-purple-100 mb-8 text-lg">
                Bandırma, Edremit, Ayvalık geneli en uygun fiyat garantisi
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button 
                  onClick={() => window.gtag?.('event', 'phone_call', { event_category: 'Balıkesir CTA' })}
                  className="bg-white text-purple-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                >
                  📞 Hemen Ara: 0533 123 4567
                </button>
                <button 
                  onClick={() => window.gtag?.('event', 'whatsapp_click', { event_category: 'Balıkesir CTA' })}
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