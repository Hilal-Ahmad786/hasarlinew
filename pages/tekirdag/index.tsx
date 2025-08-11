import { NextSeo } from 'next-seo';
import Layout from '../../components/Layout';
import { useEffect } from 'react';

export default function Tekirdag() {
  useEffect(() => {
    // Google Analytics tracking
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'page_view', {
        page_title: 'Tekirdağ Hasarlı Araç Alan',
        page_location: window.location.href,
      });
    }
  }, []);

  const jsonLdData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Tekirdağ Hasarlı Araç Alan",
    "description": "Tekirdağ'da hasarlı araç alım hizmeti. Süleymanpaşa, Çorlu, Çerkezköy, Malkara'da 30 dakikada nakit teklif, ücretsiz ekspertiz ve çekici hizmeti.",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Tekirdağ",
      "addressRegion": "Tekirdağ",
      "addressCountry": "TR"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 40.9833,
      "longitude": 27.5167
    },
    "url": process.env.NODE_ENV === 'production' ? 'https://marmarahasarliarac.com/tekirdag' : 'http://localhost:3000/tekirdag',
    "telephone": "+905331234567",
    "areaServed": [
      "Süleymanpaşa", "Çorlu", "Çerkezköy", "Malkara", "Muratlı", "Saray",
      "Şarköy", "Marmaraereğlisi", "Hayrabolu", "Ergene", "Kapaklı"
    ],
    "openingHours": "Mo-Su 00:00-23:59",
    "priceRange": "$$"
  };

  return (
    <>
      <NextSeo
        title="Tekirdağ Hasarlı Araç Alan - Çorlu Çerkezköy Süleymanpaşa | 30 Dakikada Nakit"
        description="Tekirdağ'da hasarlı araç alım uzmanı. Çorlu, Çerkezköy, Süleymanpaşa, Malkara'da kazalı, hasarlı, pert araç alıyoruz. 30 dakikada nakit teklif, ücretsiz çekici."
        canonical={`${process.env.NODE_ENV === 'production' ? 'https://marmarahasarliarac.com' : 'http://localhost:3000'}/tekirdag`}
        openGraph={{
          title: 'Tekirdağ Hasarlı Araç Alan - En Uygun Fiyat Garantisi',
          description: 'Tekirdağ hasarlı araç satmak istiyorsanız doğru yerdesiniz. Çorlu, Çerkezköy, Süleymanpaşa geneli 30 dakikada nakit teklif.',
          images: [
            {
              url: '/images/tekirdag-hasarli-arac-og.jpg',
              width: 1200,
              height: 630,
              alt: 'Tekirdağ Hasarlı Araç Alan',
            },
          ],
          type: 'website',
        }}
        additionalMetaTags={[
          {
            name: 'keywords',
            content: 'tekirdağ hasarlı araç alan, çorlu hasarlı araç, çerkezköy kazalı araç alan, süleymanpaşa hasarlı araç, malkara araç alan, tekirdağ araç satan yerler, çorlu araç ekspertizi'
          },
          {
            name: 'geo.region',
            content: 'TR-59'
          },
          {
            name: 'geo.placename',
            content: 'Tekirdağ, Çorlu, Çerkezköy, Süleymanpaşa'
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
          <section className="bg-gradient-to-r from-indigo-600 to-indigo-700 text-white py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div>
                  <h1 className="text-4xl md:text-5xl font-bold mb-4">
                    <span className="text-yellow-300">Tekirdağ</span> Hasarlı Araç Alan
                  </h1>
                  <p className="text-xl mb-6 text-indigo-100">
                    Çorlu, Çerkezköy, Süleymanpaşa, Malkara'da hasarlı aracınızı en uygun fiyata alıyoruz. 
                    30 dakikada ekspertiz, anında nakit ödeme.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <button 
                      onClick={() => window.gtag?.('event', 'phone_call', { event_category: 'Tekirdağ Hero' })}
                      className="bg-yellow-400 text-gray-900 px-8 py-3 rounded-lg font-semibold hover:bg-yellow-300 transition-colors flex items-center justify-center"
                    >
                      📞 Hemen Ara: 0533 123 4567
                    </button>
                    <button 
                      onClick={() => window.gtag?.('event', 'whatsapp_click', { event_category: 'Tekirdağ Hero' })}
                      className="bg-green-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-600 transition-colors flex items-center justify-center"
                    >
                      💬 WhatsApp Teklif Al
                    </button>
                  </div>
                </div>
                <div className="text-center lg:text-right">
                  <div className="bg-white bg-opacity-10 p-8 rounded-lg backdrop-blur-sm">
                    <h3 className="text-2xl font-bold mb-6 text-yellow-300">Tekirdağ Geneli Hizmet</h3>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <ul className="space-y-2 text-left">
                          <li>• Çorlu hasarlı araç</li>
                          <li>• Çerkezköy kazalı araç</li>
                          <li>• Süleymanpaşa hasarlı</li>
                          <li>• Malkara araç alım</li>
                        </ul>
                      </div>
                      <div>
                        <ul className="space-y-2 text-left">
                          <li>• Muratlı araç</li>
                          <li>• Saray araç</li>
                          <li>• Şarköy araç</li>
                          <li>• Ergene araç</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Tekirdağ Districts */}
          <section className="py-16 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
                Tekirdağ İlçelerinde Hasarlı Araç Alım Hizmeti
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div className="bg-white p-6 rounded-lg shadow-lg">
                  <h3 className="text-xl font-semibold mb-4 text-indigo-600">Çorlu Hasarlı Araç Alan</h3>
                  <p className="text-gray-600 mb-4">
                    Çorlu sanayi bölgesi ve merkez ilçede hasarlı araç alım hizmeti. 
                    TEM otoyolu ve E-5 karayolu kaza araçları acil hizmet.
                  </p>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Çorlu merkez</li>
                    <li>• Sanayi bölgesi</li>
                    <li>• TEM otoyolu yakını</li>
                    <li>• E-5 karayolu</li>
                  </ul>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-lg">
                  <h3 className="text-xl font-semibold mb-4 text-indigo-600">Çerkezköy Hasarlı Araç Alan</h3>
                  <p className="text-gray-600 mb-4">
                    Çerkezköy Organize Sanayi Bölgesi ve çevre endüstri alanlarında 
                    hasarlı araç alım. İş araçları özel değerlendirme.
                  </p>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Çerkezköy OSB</li>
                    <li>• Endüstri bölgesi</li>
                    <li>• Fabrika araçları</li>
                    <li>• İşçi servis araçları</li>
                  </ul>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-lg">
                  <h3 className="text-xl font-semibold mb-4 text-indigo-600">Süleymanpaşa Hasarlı Araç</h3>
                  <p className="text-gray-600 mb-4">
                    Tekirdağ merkez ilçe Süleymanpaşa'da hasarlı araç alım hizmeti. 
                    Şehir merkezi ve çevre mahalleler kapsamlı hizmet.
                  </p>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Süleymanpaşa merkez</li>
                    <li>• Şehir merkezi</li>
                    <li>• İdari bölge</li>
                    <li>• Çevre mahalleler</li>
                  </ul>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-lg">
                  <h3 className="text-xl font-semibold mb-4 text-indigo-600">Malkara Hasarlı Araç Alan</h3>
                  <p className="text-gray-600 mb-4">
                    Malkara ilçesi tarım bölgesi ve merkez mahallelerinde hasarlı araç alım. 
                    Kırsal alan araçları özel hizmet.
                  </p>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Malkara merkez</li>
                    <li>• Tarım bölgesi</li>
                    <li>• Kırsal mahalleler</li>
                    <li>• Çiftlik araçları</li>
                  </ul>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-lg">
                  <h3 className="text-xl font-semibold mb-4 text-indigo-600">Muratlı-Ergene Araç Alan</h3>
                  <p className="text-gray-600 mb-4">
                    Muratlı ve Ergene ilçelerinde hasarlı araç alım hizmeti. 
                    Karayolu geçiş bölgesi araçları hızlı hizmet.
                  </p>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Muratlı merkez</li>
                    <li>• Ergene ilçesi</li>
                    <li>• Karayolu güzergahı</li>
                    <li>• Transit geçiş</li>
                  </ul>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-lg">
                  <h3 className="text-xl font-semibold mb-4 text-indigo-600">Diğer İlçeler</h3>
                  <p className="text-gray-600 mb-4">
                    Saray, Şarköy, Marmaraereğlisi, Hayrabolu, Kapaklı 
                    ilçelerinde de hasarlı araç alım hizmeti veriyoruz.
                  </p>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Saray araç alım</li>
                    <li>• Şarköy araç alım</li>
                    <li>• Marmaraereğlisi araç</li>
                    <li>• Hayrabolu araç</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Industrial Focus */}
          <section className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
                Sanayi Bölgesi Özel Hizmeti
              </h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                  <h3 className="text-2xl font-bold text-indigo-600 mb-6">
                    Çerkezköy OSB ve Çorlu Sanayi
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Tekirdağ'ın büyük sanayi bölgelerinde çalışan firmalara özel hasarlı araç alım hizmeti. 
                    Çerkezköy OSB ve Çorlu sanayi bölgesinde 7/24 acil müdahale.
                  </p>
                  <ul className="space-y-3 text-gray-600">
                    <li className="flex items-start">
                      <span className="text-indigo-600 mr-2 mt-1">•</span>
                      <span><strong>Çerkezköy OSB:</strong> Organize sanayi araçları özel fiyat</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-indigo-600 mr-2 mt-1">•</span>
                      <span><strong>Çorlu Sanayi:</strong> Endüstriyel araç alım uzmanı</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-indigo-600 mr-2 mt-1">•</span>
                      <span><strong>Fabrika Araçları:</strong> İşçi servisi, nakliye araçları</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-indigo-600 mr-2 mt-1">•</span>
                      <span><strong>Lojistik Araçları:</strong> Kargo, taşımacılık araçları</span>
                    </li>
                  </ul>
                </div>
                <div className="bg-indigo-50 p-8 rounded-lg shadow-lg">
                  <h4 className="text-xl font-semibold mb-4 text-indigo-600">Sanayi Araçları Avantajları</h4>
                  <div className="space-y-4">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center mr-4">
                        <span className="text-sm">🏭</span>
                      </div>
                      <span>Filo araçları toplu alım indirimi</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center mr-4">
                        <span className="text-sm">⚡</span>
                      </div>
                      <span>İş kazası araçları acil müdahale</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center mr-4">
                        <span className="text-sm">📋</span>
                      </div>
                      <span>Kurumsal fatura ve vergi evrakları</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center mr-4">
                        <span className="text-sm">🚛</span>
                      </div>
                      <span>OSB içi ücretsiz çekici hizmeti</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Highway and Logistics */}
          <section className="py-16 bg-indigo-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
                Karayolu ve Lojistik Merkezi
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white p-8 rounded-lg shadow-lg">
                  <h3 className="text-2xl font-semibold mb-6 text-indigo-600">Ana Karayolları</h3>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-gray-900">TEM Otoyolu</h4>
                      <p className="text-gray-600 text-sm">İstanbul-Edirne arası ana güzergah, Çorlu-Çerkezköy geçiş</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">E-5 Karayolu</h4>
                      <p className="text-gray-600 text-sm">Avrupa geçiş güzergahı, uluslararası nakliye araçları</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">D-020 Devlet Yolu</h4>
                      <p className="text-gray-600 text-sm">Tekirdağ-Edirne arası bölgesel bağlantı yolu</p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white p-8 rounded-lg shadow-lg">
                  <h3 className="text-2xl font-semibold mb-6 text-indigo-600">Lojistik Avantajları</h3>
                  <ul className="space-y-3 text-gray-600">
                    <li className="flex items-start">
                      <span className="text-green-500 mr-2 mt-1">✓</span>
                      <span><strong>Avrupa Kapısı:</strong> Uluslararası transit geçiş</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-500 mr-2 mt-1">✓</span>
                      <span><strong>İstanbul Yakınlığı:</strong> Büyükşehir erişim kolaylığı</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-500 mr-2 mt-1">✓</span>
                      <span><strong>Sanayi Merkezi:</strong> Endüstriyel araç uzmanlığı</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-500 mr-2 mt-1">✓</span>
                      <span><strong>Liman Erişimi:</strong> Tekirdağ Limanı yakınlık</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Agricultural and Tourism */}
          <section className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
                Tarım ve Turizm Araçları
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-gray-50 p-8 rounded-lg">
                  <h3 className="text-2xl font-semibold mb-6 text-indigo-600">Tarımsal Araçlar</h3>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-gray-900">Malkara Tarım Bölgesi</h4>
                      <p className="text-gray-600 text-sm">Traktör, biçerdöver, tarım ekipmanları hasarlı alım</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Çiftlik Araçları</h4>
                      <p className="text-gray-600 text-sm">Hayvancılık, süt üretimi araçları değerlendirme</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Kırsal Alan Araçları</h4>
                      <p className="text-gray-600 text-sm">Köy yolları, arazi araçları, tarımsal nakliye</p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-gray-50 p-8 rounded-lg">
                  <h3 className="text-2xl font-semibold mb-6 text-indigo-600">Turizm ve Hizmet</h3>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-gray-900">Şarköy Turizm Araçları</h4>
                      <p className="text-gray-600 text-sm">Sahil turizmi, bağcılık turizmi araçları</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Hizmet Araçları</h4>
                      <p className="text-gray-600 text-sm">Taksi, minibüs, servis araçları hasarlı alım</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Ticari Araçlar</h4>
                      <p className="text-gray-600 text-sm">Kamyonet, hafif ticari araç hasarlı değerlendirme</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* European Gateway */}
          <section className="py-16 bg-indigo-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
                Avrupa Kapısı Özel Hizmeti
              </h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white p-8 rounded-lg shadow-lg">
                  <h3 className="text-2xl font-semibold mb-6 text-indigo-600">Uluslararası Araçlar</h3>
                  <p className="text-gray-600 mb-6">
                    Tekirdağ'ın Avrupa kapısı konumu nedeniyle uluslararası plaka araçlar için özel hizmet. 
                    Transit geçiş sırasında hasar gören araçlar için acil müdahale.
                  </p>
                  <ul className="space-y-3 text-gray-600">
                    <li className="flex items-start">
                      <span className="text-indigo-600 mr-2 mt-1">•</span>
                      <span>Yabancı plaka araçlar için özel prosedür</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-indigo-600 mr-2 mt-1">•</span>
                      <span>Uluslararası sigorta evrakları desteği</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-indigo-600 mr-2 mt-1">•</span>
                      <span>Transit araçlar acil çekici hizmeti</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-indigo-600 mr-2 mt-1">•</span>
                      <span>Çoklu dil desteği (İngilizce, Bulgarca)</span>
                    </li>
                  </ul>
                </div>
                
                <div className="bg-white p-8 rounded-lg shadow-lg">
                  <h3 className="text-2xl font-semibold mb-6 text-indigo-600">Gümrük ve Nakliye</h3>
                  <div className="space-y-4">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center mr-4">
                        <span className="text-sm">🚛</span>
                      </div>
                      <span>TIR ve kamyon hasarlı araç alımı</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center mr-4">
                        <span className="text-sm">🌍</span>
                      </div>
                      <span>Uluslararası nakliye araçları</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center mr-4">
                        <span className="text-sm">📋</span>
                      </div>
                      <span>Gümrük evrakları rehberlik</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center mr-4">
                        <span className="text-sm">⚡</span>
                      </div>
                      <span>Kapı geçişi araçları hızlı hizmet</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Call to Action */}
          <section className="py-16 bg-indigo-600">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <h2 className="text-3xl font-bold text-white mb-4">
                Tekirdağ'da Hasarlı Aracınızı Hemen Değerlendirin
              </h2>
              <p className="text-indigo-100 mb-8 text-lg">
                Çorlu, Çerkezköy, Süleymanpaşa geneli en uygun fiyat garantisi
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button 
                  onClick={() => window.gtag?.('event', 'phone_call', { event_category: 'Tekirdağ CTA' })}
                  className="bg-white text-indigo-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                >
                  📞 Hemen Ara: 0533 123 4567
                </button>
                <button 
                  onClick={() => window.gtag?.('event', 'whatsapp_click', { event_category: 'Tekirdağ CTA' })}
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