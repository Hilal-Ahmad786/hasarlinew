import React, { useEffect } from 'react';
import { NextSeo } from 'next-seo';
import Layout from '../../components/Layout';

export default function HasarliAracAlan() {
  useEffect(() => {
    // Google Analytics tracking
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'page_view', {
        page_title: 'Hasarlı Araç Alan - Marmara Bölgesi',
        page_location: window.location.href,
      });
    }

    // Scroll depth tracking
    let maxScroll = 0;
    const handleScroll = () => {
      const scrollPercent = Math.round(
        (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100
      );
      
      if (scrollPercent > maxScroll) {
        maxScroll = scrollPercent;
        if (scrollPercent >= 25 && maxScroll < 25) {
          window.gtag?.('event', 'scroll_depth', { scroll_depth: '25%', service: 'Hasarlı Araç' });
        } else if (scrollPercent >= 50 && maxScroll < 50) {
          window.gtag?.('event', 'scroll_depth', { scroll_depth: '50%', service: 'Hasarlı Araç' });
        } else if (scrollPercent >= 75 && maxScroll < 75) {
          window.gtag?.('event', 'scroll_depth', { scroll_depth: '75%', service: 'Hasarlı Araç' });
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const jsonLdData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Marmara Hasarlı Araç Alımı",
    "description": "Marmara bölgesinde hasarlı araç alımı yapan güvenilir hizmet. İstanbul, Bursa, Kocaeli, Sakarya, Balıkesir, Tekirdağ genelinde 30 dakikada nakit teklif.",
    "provider": {
      "@type": "LocalBusiness",
      "name": "Marmara Hasarlı Araç Alan",
      "telephone": "+905369298606",
      "areaServed": ["İstanbul", "Bursa", "Kocaeli", "Sakarya", "Balıkesir", "Tekirdağ"]
    },
    "offers": {
      "@type": "Offer",
      "description": "30 dakikada nakit teklif, ücretsiz ekspertiz ve çekici hizmeti"
    }
  };

  return (
    <>
      <NextSeo
        title="Marmara Hasarlı Araç Alan | 30 Dakikada Nakit Teklif • Marmara PERT"
        description="Marmara hasarlı araç alan lider firma! İstanbul, Bursa, Kocaeli, Sakarya, Balıkesir, Tekirdağ genelinde 30 dakikada ücretsiz ekspertiz ve anında nakit ödeme. Hasarlı araç alan yerler, firmalar ve adımlar hakkında detaylı rehber."
        canonical={`${process.env.NODE_ENV === 'production' ? 'https://marmarahasarliarac.com' : 'http://localhost:3000'}/hizmetler/hasarli-arac-alan`}
        openGraph={{
          title: 'Marmara Hasarlı Araç Alan • 30 Dakikada Nakit Teklif',
          description: 'Marmara genelinde hasarlı araç alan, ücretsiz ekspertiz yapan ve anında nakit ödeyen firma. Hemen teklif alın!',
          images: [
            {
              url: '/images/hasarli-arac-og.jpg',
              width: 1200,
              height: 630,
              alt: 'Marmara Hasarlı Araç Alan',
            },
          ],
        }}
        additionalMetaTags={[
          {
            name: 'keywords',
            content: 'hasarlı araç alan, marmara hasarlı araç, hasarlı araç alan yerler, hasarlı araç alan firmalar, hasarlı aracımı satmak istiyorum, hasarlı oto alım satım'
          },
          {
            name: 'geo.region',
            content: 'TR-34'
          },
          {
            name: 'geo.placename',
            content: 'İstanbul, Bursa, Kocaeli, Marmara Bölgesi'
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
          <section className="bg-gradient-to-r from-red-600 to-red-700 text-white py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div>
                  <p className="text-red-100 text-lg mb-4 uppercase font-semibold">
                    Marmara Bölgesi'nde <strong>Hasarlı Araç Alan</strong> Güvenilir Merkez
                  </p>
                  <h1 className="text-4xl md:text-5xl font-bold mb-4">
                    Marmara Hasarlı Araç Alan
                  </h1>
                  <h2 className="text-2xl md:text-3xl mb-6">
                    <span className="text-yellow-300 font-bold">30 Dakikada Nakit Teklif</span><br />
                    <span className="block mt-2">
                      Hasarlı • Pert • Hurda Araç Alımında <strong>#1</strong>
                    </span>
                  </h2>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <button 
                      onClick={() => window.gtag?.('event', 'phone_call', { event_category: 'Hasarlı Araç Hero' })}
                      className="bg-white text-red-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center"
                    >
                      📞 Hemen Teklif Al: 0533 123 4567
                    </button>
                    <button 
                      onClick={() => window.gtag?.('event', 'whatsapp_click', { event_category: 'Hasarlı Araç Hero' })}
                      className="bg-green-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-600 transition-colors flex items-center justify-center"
                    >
                      💬 WhatsApp Teklif Al
                    </button>
                  </div>
                </div>
                <div className="text-center lg:text-right">
                  <div className="bg-white bg-opacity-10 p-8 rounded-lg backdrop-blur-sm">
                    <h3 className="text-2xl font-bold mb-6 text-yellow-300">Hasarlı Araç Alım Garantisi</h3>
                    <ul className="space-y-2 text-left">
                      <li className="flex items-center"><span className="text-green-400 mr-2">✓</span> 30 dakikada nakit teklif</li>
                      <li className="flex items-center"><span className="text-green-400 mr-2">✓</span> Ücretsiz ekspertiz hizmeti</li>
                      <li className="flex items-center"><span className="text-green-400 mr-2">✓</span> Ücretsiz çekici ile araç teslim</li>
                      <li className="flex items-center"><span className="text-green-400 mr-2">✓</span> Noter onaylı devir işlemleri</li>
                      <li className="flex items-center"><span className="text-green-400 mr-2">✓</span> Marmara geneli 7/24 hizmet</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Intro Keyword Section */}
          <section className="py-16 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <p className="text-lg text-gray-700 mb-8 max-w-4xl mx-auto leading-relaxed">
                Marmara PERT olarak İstanbul, Bursa, Kocaeli, Sakarya, Balıkesir, Tekirdağ genelinde <strong className="text-red-600">7/24 hasarlı araç alan yerler</strong> ve 
                <strong className="text-red-600"> hasarlı araç alan firmalar</strong> arasında öne çıkıyoruz.  
                Ücretsiz ekspertiz, noter onaylı işlem ve <strong className="text-red-600">30 dakikada nakit teklif</strong> garantisiyle
                "<em>Hasarlı aracımı satmak istiyorum</em>" diyen herkesi hemen yönlendiriyoruz.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
                <a href="#neden-biz" className="flex items-center gap-3 p-4 bg-white rounded-lg shadow hover:shadow-lg transition-shadow">
                  <span className="text-2xl">📍</span>
                  <span className="font-semibold text-gray-700">Hasarlı Araç Alan Yerler</span>
                </a>
                <a href="#neden-biz" className="flex items-center gap-3 p-4 bg-white rounded-lg shadow hover:shadow-lg transition-shadow">
                  <span className="text-2xl">🏢</span>
                  <span className="font-semibold text-gray-700">Hasarlı Araç Alan Firmalar</span>
                </a>
                <button 
                  onClick={() => window.gtag?.('event', 'whatsapp_click', { event_category: 'Quick Links' })}
                  className="flex items-center gap-3 p-4 bg-green-50 rounded-lg shadow hover:shadow-lg transition-shadow"
                >
                  <span className="text-2xl">💬</span>
                  <span className="font-semibold text-green-700">30 Dakikada Nakit Teklif</span>
                </button>
                <a href="#surec" className="flex items-center gap-3 p-4 bg-white rounded-lg shadow hover:shadow-lg transition-shadow">
                  <span className="text-2xl">📋</span>
                  <span className="font-semibold text-gray-700">Hasarlı Oto Alım Satım</span>
                </a>
              </div>
            </div>
          </section>

          {/* Why Choose Us Section */}
          <section id="neden-biz" className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  Neden <span className="text-red-600">Hasarlı Araç Alan Yerler & Firmalar</span> Marmara PERT?
                </h2>
                <p className="text-lg text-gray-600">
                  30 dakikada teklif • <strong>7/24</strong> nakit ödeme garantisi • <strong>Marmara geneli</strong>
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                <div className="text-center p-6 bg-red-50 rounded-lg">
                  <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">⏱️</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">30 Dakikada Teklif</h3>
                  <p className="text-gray-600">
                    Ekspertiz sonrası <strong>30 dakika içinde</strong><br />nakit teklif alın.
                  </p>
                </div>
                <div className="text-center p-6 bg-red-50 rounded-lg">
                  <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🔍</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Ücretsiz Ekspertiz</h3>
                  <p className="text-gray-600">
                    Yerinde veya noter yanında ekspertiz—<br />KVKK ve sigorta mevzuatına %100 uygun.
                  </p>
                </div>
                <div className="text-center p-6 bg-red-50 rounded-lg">
                  <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🚛</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Ücretsiz Çekici</h3>
                  <p className="text-gray-600">
                    Aracınızı yerinden alırız—<br />ekspertiz, çekici ve evrak masrafları <strong>0 TL</strong>.
                  </p>
                </div>
                <div className="text-center p-6 bg-red-50 rounded-lg">
                  <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🎧</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">7/24 Destek</h3>
                  <p className="text-gray-600">
                    Her adımda yanınızdayız—<br />çağrı merkezi ve WhatsApp desteğiyle anında yanıt alın.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Hasarlı Araç Türleri */}
          <section className="py-16 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  Aldığımız <span className="text-red-600">Hasarlı Araç Türleri</span>
                </h2>
                <p className="text-lg text-gray-600">
                  Her türlü hasar durumunda <strong>profesyonel değerlendirme</strong>
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-white p-8 rounded-lg shadow-lg">
                  <div className="text-center mb-6">
                    <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-2xl">🚗</span>
                    </div>
                    <h3 className="text-xl font-semibold text-red-600">Kaza Hasarlı Araçlar</h3>
                    <p className="text-gray-600 mt-2">Çarpma, ezilme, devrilme sonucu oluşan hasarlar</p>
                  </div>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-start">
                      <span className="text-red-600 mr-2 mt-1">•</span>
                      <span>Ön/arka çarpma hasarı</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-red-600 mr-2 mt-1">•</span>
                      <span>Yan darbe hasarları</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-red-600 mr-2 mt-1">•</span>
                      <span>Çoklu çarpışma hasarları</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-red-600 mr-2 mt-1">•</span>
                      <span>Devrilme hasarları</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-white p-8 rounded-lg shadow-lg">
                  <div className="text-center mb-6">
                    <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-2xl">🌧️</span>
                    </div>
                    <h3 className="text-xl font-semibold text-red-600">Doğal Afet Hasarlı</h3>
                    <p className="text-gray-600 mt-2">Hava koşulları ve doğal olaylardan kaynaklı hasarlar</p>
                  </div>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-start">
                      <span className="text-red-600 mr-2 mt-1">•</span>
                      <span>Dolu hasarı araçlar</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-red-600 mr-2 mt-1">•</span>
                      <span>Sel/su hasarı araçlar</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-red-600 mr-2 mt-1">•</span>
                      <span>Rüzgar hasarı araçlar</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-red-600 mr-2 mt-1">•</span>
                      <span>Deprem hasarı araçlar</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-white p-8 rounded-lg shadow-lg">
                  <div className="text-center mb-6">
                    <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-2xl">🔧</span>
                    </div>
                    <h3 className="text-xl font-semibold text-red-600">Mekanik Hasarlı</h3>
                    <p className="text-gray-600 mt-2">Motor ve mekanik aksamdan kaynaklı hasarlar</p>
                  </div>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-start">
                      <span className="text-red-600 mr-2 mt-1">•</span>
                      <span>Motor hasarı araçlar</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-red-600 mr-2 mt-1">•</span>
                      <span>Şanzıman hasarı araçlar</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-red-600 mr-2 mt-1">•</span>
                      <span>Diferansiyel hasarları</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-red-600 mr-2 mt-1">•</span>
                      <span>Fren sistemi hasarları</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Process Section */}
          <section id="surec" className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  Hasarlı Araç Alım Satımı Sürecimiz — <span className="text-red-600">4 Adımda Tamam!</span>
                </h2>
                <p className="text-lg text-gray-600">
                  Başvurudan <strong>nakit ödemeye</strong> kadar tüm aşamalar burada.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div className="text-center">
                  <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl text-white font-bold">1</span>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Bize Ulaşın</h3>
                  <p className="text-gray-600 text-sm">7/24 çağrı merkezi | WhatsApp fotoğraf gönder.</p>
                </div>
                <div className="text-center">
                  <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl text-white font-bold">2</span>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Ücretsiz Ekspertiz</h3>
                  <p className="text-gray-600 text-sm">Yerinde inceleme + pert/hasar raporu hazırlığı.</p>
                </div>
                <div className="text-center">
                  <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl text-white font-bold">3</span>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Teklif & Onay</h3>
                  <p className="text-gray-600 text-sm">Piyasa üstü <strong>en iyi fiyat</strong>; onayınızla süreç başlar.</p>
                </div>
                <div className="text-center">
                  <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl text-white font-bold">4</span>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Noter Satışı & Nakit</h3>
                  <p className="text-gray-600 text-sm">Noter huzurunda devir → <strong>anında nakit/EFT</strong>.</p>
                </div>
              </div>
            </div>
          </section>

          {/* Info Callout */}
          <section className="py-12 bg-red-50">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <h3 className="text-2xl font-bold text-red-600 mb-4">Hasarlı Araç Alımı - Bilmeniz Gerekenler</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                <div className="bg-white p-4 rounded-lg border-l-4 border-red-600">
                  <strong className="text-red-600">7/24 hasarlı araç alan yerlerimiz</strong> ile size en yakın ekspertiz ekibini anında yönlendiriyoruz.
                </div>
                <div className="bg-white p-4 rounded-lg border-l-4 border-red-600">
                  <strong className="text-red-600">Hasarlı araç alan firmalar</strong> olarak noter onaylı devir ve ücretsiz çekici hizmeti sunuyoruz.
                </div>
                <div className="bg-white p-4 rounded-lg border-l-4 border-red-600">
                  "<em>Hasarlı aracımı satmak istiyorum</em>" diyen herkese WhatsApp üzerinden <strong className="text-red-600">30 dakikada nakit teklif</strong> garantisi veriyoruz.
                </div>
                <div className="bg-white p-4 rounded-lg border-l-4 border-red-600">
                  <strong className="text-red-600">Hasarlı oto alım satım</strong> sürecimizin tüm adımlarını tek elden takip edin.
                </div>
              </div>
            </div>
          </section>

          {/* Other Services */}
          <section className="py-16 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  <span className="text-yellow-500">Diğer</span> Araç Alım Hizmetlerimiz
                </h2>
                <p className="text-lg text-gray-600">
                  Marmara genelinde tüm araç türlerinde hizmet
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-white p-6 rounded-lg shadow-lg text-center">
                  <div className="w-16 h-16 bg-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">⚠️</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Kazalı Araç Alımı</h3>
                  <p className="text-gray-600 mb-4">Kaza geçirmiş araçları uzman ekspertiz ile alıyoruz</p>
                  <a href="/hizmetler/kazali-arac-alan/" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors">Detaylı Bilgi</a>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-lg text-center">
                  <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🛡️</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Pert Araç Alımı</h3>
                  <p className="text-gray-600 mb-4">Sigorta pert çıkmış araçların değerli alımı</p>
                  <a href="/hizmetler/pert-arac-alan/" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors">Detaylı Bilgi</a>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-lg text-center">
                  <div className="w-16 h-16 bg-yellow-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">⚙️</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Motor Aralı Araç</h3>
                  <p className="text-gray-600 mb-4">Motor arızalı araçları onarım maliyeti hesaplayarak alıyoruz</p>
                  <a href="/hizmetler/motor-arali-arac-alan/" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors">Detaylı Bilgi</a>
                </div>
              </div>
            </div>
          </section>

          {/* Customer Testimonials */}
          <section className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  Hasarlı Araç Alanlar & Alım Satımı ❤️ Mutlu Müşterilerimiz
                </h2>
                <p className="text-lg text-gray-600">Gerçek yorumlar, gerçek <strong>sosyal kanıt</strong>.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-gray-50 p-6 rounded-lg shadow text-center">
                  <div className="text-yellow-500 text-xl mb-3">
                    ⭐⭐⭐⭐⭐
                  </div>
                  <blockquote className="text-gray-600 mb-4 italic">
                    "30 dakikada fiyat verdiler, noterde anında ödeme aldım. Marmara'da hasarlı araç alan en güvenilir ekip!"
                  </blockquote>
                  <cite className="text-gray-500 font-semibold">Ali Y. – Çankaya / Ankara</cite>
                </div>
                <div className="bg-gray-50 p-6 rounded-lg shadow text-center">
                  <div className="text-yellow-500 text-xl mb-3">
                    ⭐⭐⭐⭐⭐
                  </div>
                  <blockquote className="text-gray-600 mb-4 italic">
                    "Hasarlı aracımı İstanbul'dan sattım; çekici ücreti yok, <span className="text-green-600 font-semibold">24 saat içinde</span> hesabıma EFT geldi."
                  </blockquote>
                  <cite className="text-gray-500 font-semibold">Zeynep K. – Kadıköy / İstanbul</cite>
                </div>
                <div className="bg-gray-50 p-6 rounded-lg shadow text-center">
                  <div className="text-yellow-500 text-xl mb-3">
                    ⭐⭐⭐⭐⭐
                  </div>
                  <blockquote className="text-gray-600 mb-4 italic">
                    "Hasarlı arabamı Bursa'dan sattım, rakipsiz fiyat verdiler. Tek kelimeyle süper hizmet!"
                  </blockquote>
                  <cite className="text-gray-500 font-semibold">Serkan D. – Osmangazi / Bursa</cite>
                </div>
              </div>
            </div>
          </section>

          {/* FAQ Section */}
          <section className="py-16 bg-gray-50">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
                Sık Sorulan Sorular – Hasarlı Araç Alanlar & Alım Satımı
              </h2>
              <div className="space-y-6">
                <div className="bg-white rounded-lg shadow p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    Hasarlı araç alan yerler nerede bulunur?
                  </h3>
                  <p className="text-gray-600">
                    Marmara bölgesinin her büyük şehrinde ve ilçesinde hizmet veriyoruz; 7/24 şube ve saha ekibimizle yanınızdayız.
                  </p>
                </div>
                <div className="bg-white rounded-lg shadow p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    "Hasarlı aracımı satmak istiyorum" ne yapmalıyım?
                  </h3>
                  <p className="text-gray-600">
                    Hemen WhatsApp ile fotoğraf gönderin veya çağrı merkezimizi arayın; 30 dakika içinde teklif alırsınız.
                  </p>
                </div>
                <div className="bg-white rounded-lg shadow p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    Hasarlı oto alım satım nasıl yapılıyor?
                  </h3>
                  <p className="text-gray-600">
                    Noter onaylı süreçle ekspertiz→teklif→noter→ödeme adımlarını izliyoruz; tüm evrak ve çekici ücretsiz.
                  </p>
                </div>
                <div className="bg-white rounded-lg shadow p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    Hangi türde hasarlı araçları alıyorsunuz?
                  </h3>
                  <p className="text-gray-600">
                    Kaza hasarlı, doğal afet hasarlı, mekanik hasarlı, dolu hasarlı, sel hasarlı tüm araç türlerini değerinde alıyoruz.
                  </p>
                </div>
                <div className="bg-white rounded-lg shadow p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    Hasarlı araç satım işlemleri hakkında bilgi verir misiniz?
                  </h3>
                  <p className="text-gray-600">
                    Satış süreci; ekspertiz→teklif→noter devri→ödeme şeklinde 4 adımda tamamlanır. Ortalama 24 saatte tüm işlemler bitirilir.
                  </p>
                </div>
                <div className="bg-white rounded-lg shadow p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    Marmara bölgesinde hangi şehirlerde hizmet veriyorsunuz?
                  </h3>
                  <p className="text-gray-600">
                    İstanbul, Bursa, Kocaeli, Sakarya, Balıkesir ve Tekirdağ şehirlerinde aktif hizmet sunuyoruz; her şehirde yerel ekiplerimiz bulunur.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Final CTA */}
          <section className="py-16 bg-gradient-to-r from-gray-800 to-gray-900 text-white text-center">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <h3 className="text-yellow-400 font-semibold mb-2 uppercase">7/24 BİZE ULAŞIN... HASARLI ARAÇ FARKINI KEŞFEDİN...</h3>
              <h2 className="text-4xl font-bold mb-2">BİZE ULAŞIN</h2>
              <h1 className="text-5xl font-bold text-red-500 mb-6">0 (533) 123 45 67</h1>
              <p className="text-lg mb-8 leading-relaxed">
                Sizlere hasarlı araç alımı hakkında pek çok bilgi verdik,
                <span className="font-bold text-yellow-400"> 0 (533) 123 45 67</span>
                numaralı telefonumuzdan bizi aramadan hasarlı, kazalı, pert, motor aralı, yanmış aracınızı satmayın...
                <span className="text-red-400 font-bold">En iyi teklifi yakalayın…</span>
              </p>
              <button 
                onClick={() => window.gtag?.('event', 'whatsapp_click', { event_category: 'Final CTA' })}
                className="bg-green-500 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-green-600 transition-colors shadow-lg"
              >
                💬 WHATSAPP
              </button>
            </div>
          </section>
        </main>
      </Layout>
    </>
  );
}