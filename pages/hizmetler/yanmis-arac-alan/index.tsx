import { NextSeo } from 'next-seo';
import Layout from '../../components/Layout';
import { useEffect } from 'react';

export default function YanmisAracAlan() {
  useEffect(() => {
    // Google Analytics tracking
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'page_view', {
        page_title: 'Yanmış Araç Alan - Marmara Bölgesi',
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
          window.gtag?.('event', 'scroll_depth', { scroll_depth: '25%', service: 'Yanmış Araç' });
        } else if (scrollPercent >= 50 && maxScroll < 50) {
          window.gtag?.('event', 'scroll_depth', { scroll_depth: '50%', service: 'Yanmış Araç' });
        } else if (scrollPercent >= 75 && maxScroll < 75) {
          window.gtag?.('event', 'scroll_depth', { scroll_depth: '75%', service: 'Yanmış Araç' });
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const jsonLdData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Yanmış Araç Alan - Marmara Bölgesi",
    "description": "Marmara bölgesinde yanmış araç alım hizmeti. İstanbul, Bursa, Kocaeli, Sakarya, Balıkesir, Tekirdağ'da yangın hasarı bulunan aracınızı en uygun fiyata alıyoruz.",
    "provider": {
      "@type": "Organization",
      "name": "Marmara Hasarlı Araç",
      "url": process.env.NODE_ENV === 'production' ? 'https://marmarahasarliarac.com' : 'http://localhost:3000'
    },
    "areaServed": [
      {
        "@type": "City",
        "name": "İstanbul"
      },
      {
        "@type": "City", 
        "name": "Bursa"
      },
      {
        "@type": "City",
        "name": "Kocaeli"
      },
      {
        "@type": "City",
        "name": "Sakarya"
      },
      {
        "@type": "City",
        "name": "Balıkesir"
      },
      {
        "@type": "City",
        "name": "Tekirdağ"
      }
    ],
    "offers": {
      "@type": "Offer",
      "description": "30 dakikada nakit teklif, ücretsiz ekspertiz ve çekici hizmeti"
    }
  };

  return (
    <>
      <NextSeo
        title="Yanmış Araç Alan Firma - Marmara Bölgesi | Yangın Hasarlı Araç Alım"
        description="Marmara bölgesinde yanmış araç alım uzmanı. İstanbul, Bursa, Kocaeli, Sakarya, Balıkesir, Tekirdağ'da yangın hasarlı aracınızı en uygun fiyata alıyoruz."
        canonical={`${process.env.NODE_ENV === 'production' ? 'https://marmarahasarliarac.com' : 'http://localhost:3000'}/hizmetler/yanmis-arac-alan`}
        openGraph={{
          title: 'Yanmış Araç Alan - Marmara Bölgesi En Uygun Fiyat Garantisi',
          description: 'Yangın hasarlı aracınızı satmak istiyorsanız doğru yerdesiniz. Marmara geneli 30 dakikada nakit teklif, ücretsiz çekici hizmeti.',
          images: [
            {
              url: '/images/yanmis-arac-og.jpg',
              width: 1200,
              height: 630,
              alt: 'Yanmış Araç Alan Marmara Bölgesi',
            },
          ],
          type: 'website',
        }}
        additionalMetaTags={[
          {
            name: 'keywords',
            content: 'yanmış araç alan, yangın hasarlı araç, marmara yanmış araç, istanbul yanmış araç alan, bursa yangın araç, kocaeli yanmış araç, yangın hasarlı aracımı satmak istiyorum'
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
          <section className="bg-gradient-to-r from-orange-600 to-red-600 text-white py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div>
                  <h1 className="text-4xl md:text-5xl font-bold mb-4">
                    Marmara Bölgesi <span className="text-yellow-300">Yanmış Araç Alan</span> Uzman Firma
                  </h1>
                  <p className="text-xl mb-6 text-orange-100">
                    Yangın hasarlı aracınızı en uygun fiyatla alıyoruz. 30 dakikada ekspertiz, 
                    anında nakit ödeme, ücretsiz çekici hizmeti.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <button 
                      onClick={() => window.gtag?.('event', 'phone_call', { event_category: 'Yanmış Araç Hero' })}
                      className="bg-yellow-400 text-gray-900 px-8 py-3 rounded-lg font-semibold hover:bg-yellow-300 transition-colors flex items-center justify-center"
                    >
                      📞 Hemen Ara: 0533 123 4567
                    </button>
                    <button 
                      onClick={() => window.gtag?.('event', 'whatsapp_click', { event_category: 'Yanmış Araç Hero' })}
                      className="bg-green-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-600 transition-colors flex items-center justify-center"
                    >
                      💬 WhatsApp Teklif Al
                    </button>
                  </div>
                </div>
                <div className="text-center lg:text-right">
                  <div className="bg-white bg-opacity-10 p-8 rounded-lg backdrop-blur-sm">
                    <h3 className="text-2xl font-bold mb-4 text-yellow-300">Yangın Hasarlı Araç Alım</h3>
                    <ul className="space-y-2 text-left">
                      <li className="flex items-center"><span className="text-green-400 mr-2">✓</span> 30 dakikada nakit teklif</li>
                      <li className="flex items-center"><span className="text-green-400 mr-2">✓</span> Ücretsiz yangın ekspertizi</li>
                      <li className="flex items-center"><span className="text-green-400 mr-2">✓</span> Özel çekici ile güvenli taşıma</li>
                      <li className="flex items-center"><span className="text-green-400 mr-2">✓</span> Sigorta evrak desteği</li>
                      <li className="flex items-center"><span className="text-green-400 mr-2">✓</span> Marmara geneli 7/24 hizmet</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Fire Damage Types */}
          <section className="py-16 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
                Yangın Hasarı Türleri ve Değerlendirmesi
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div className="bg-white p-6 rounded-lg shadow-lg">
                  <div className="w-16 h-16 bg-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🔥</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-4 text-orange-600">Kısmi Yangın Hasarı</h3>
                  <ul className="text-gray-600 space-y-2">
                    <li>• Motor bölümü yangın hasarı</li>
                    <li>• Elektrik yangını</li>
                    <li>• Dashboard yangın hasarı</li>
                    <li>• Koltuk yangın hasarı</li>
                    <li>• Bagaj yangın hasarı</li>
                  </ul>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-lg">
                  <div className="w-16 h-16 bg-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🚗</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-4 text-orange-600">Tam Yangın Hasarı</h3>
                  <ul className="text-gray-600 space-y-2">
                    <li>• Komple yanmış araçlar</li>
                    <li>• İskelet kalmış araçlar</li>
                    <li>• Ağır is hasarı bulunan</li>
                    <li>• Kasa erimesi olan araçlar</li>
                    <li>• Toplam hasar yangın araçları</li>
                  </ul>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-lg">
                  <div className="w-16 h-16 bg-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">💨</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-4 text-orange-600">İs ve Duman Hasarı</h3>
                  <ul className="text-gray-600 space-y-2">
                    <li>• İs hasarı bulunan araçlar</li>
                    <li>• Duman hasarı geçiren</li>
                    <li>• Koku sorunu olan araçlar</li>
                    <li>• İç döşeme is hasarı</li>
                    <li>• Klima sistemi hasarı</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Why Choose Us */}
          <section className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
                Neden Bizi Tercih Etmelisiniz?
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div className="bg-gray-50 p-6 rounded-lg text-center">
                  <div className="w-16 h-16 bg-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🏆</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-4">Yangın Hasarı Uzmanı</h3>
                  <p className="text-gray-600">
                    15 yıllık tecrübemizle yangın hasarlı araçları doğru değerlendiriyoruz. 
                    Sigorta şirketleri ile çalışan eksper kadromuz en adil fiyatı belirliyor.
                  </p>
                </div>
                <div className="bg-gray-50 p-6 rounded-lg text-center">
                  <div className="w-16 h-16 bg-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🚛</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-4">Özel Çekici Hizmeti</h3>
                  <p className="text-gray-600">
                    Yangın hasarlı araçlar için özel ekipmanlarla donatılmış çekici filomuz var. 
                    Güvenli taşıma ile çevre kirliliğini önlüyoruz.
                  </p>
                </div>
                <div className="bg-gray-50 p-6 rounded-lg text-center">
                  <div className="w-16 h-16 bg-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">💰</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-4">Anında Nakit Ödeme</h3>
                  <p className="text-gray-600">
                    Yangın hasarlı aracınız için teklif verdikten sonra anlaşma halinde 
                    ödemeyi aynı gün nakit olarak gerçekleştiriyoruz.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Fire Damage Assessment */}
          <section className="py-16 bg-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-6">
                    Yangın Hasarlı Araç Değerlendirme Süreci
                  </h2>
                  <p className="text-gray-600 mb-6 text-lg">
                    Yangın hasarlı araçların değerlendirmesi özel uzmanlık gerektirir. 
                    Deneyimli ekibimiz aşağıdaki kriterleri dikkate alarak değerlendirme yapar:
                  </p>
                  <ul className="space-y-3 text-gray-600">
                    <li className="flex items-start">
                      <span className="text-orange-600 mr-2 mt-1">•</span>
                      <span>Yangın hasarının boyutu ve etki alanı</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-orange-600 mr-2 mt-1">•</span>
                      <span>Motor ve şanzıman durumu değerlendirmesi</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-orange-600 mr-2 mt-1">•</span>
                      <span>Elektrik sistemi ve kablolama durumu</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-orange-600 mr-2 mt-1">•</span>
                      <span>Kasa ve şase yapısal hasarları</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-orange-600 mr-2 mt-1">•</span>
                      <span>Kullanılabilir parça ve aksam durumu</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-orange-600 mr-2 mt-1">•</span>
                      <span>Hurda metal değeri hesaplaması</span>
                    </li>
                  </ul>
                </div>
                <div className="bg-orange-50 p-8 rounded-lg">
                  <h3 className="text-2xl font-bold text-orange-600 mb-6">Yangın Ekspertiz Süreci</h3>
                  <div className="space-y-4">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-orange-600 text-white rounded-full flex items-center justify-center mr-4">
                        <span className="text-sm font-bold">1</span>
                      </div>
                      <span>Telefon ile yangın hasarı bilgilerini alıyoruz</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-orange-600 text-white rounded-full flex items-center justify-center mr-4">
                        <span className="text-sm font-bold">2</span>
                      </div>
                      <span>Yerimizde veya yerinde ekspertiz yapıyoruz</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-orange-600 text-white rounded-full flex items-center justify-center mr-4">
                        <span className="text-sm font-bold">3</span>
                      </div>
                      <span>30 dakikada detaylı değerlendirme tamamlanıyor</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-orange-600 text-white rounded-full flex items-center justify-center mr-4">
                        <span className="text-sm font-bold">4</span>
                      </div>
                      <span>Anında nakit teklif ve ödeme yapıyoruz</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* City Coverage */}
          <section className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
                Marmara Bölgesi Yanmış Araç Alım Hizmeti
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-gray-50 p-8 rounded-lg">
                  <h3 className="text-2xl font-semibold mb-6 text-orange-600">İstanbul Yanmış Araç Alan</h3>
                  <p className="text-gray-600 mb-4">
                    İstanbul'un tüm ilçelerinde yangın hasarlı araç alım hizmeti veriyoruz. 
                    Avrupa ve Anadolu yakasında 7/24 acil çekici hizmeti ile yanmış aracınızı alıyoruz.
                  </p>
                  <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                    <div>
                      <h4 className="font-semibold mb-2">Avrupa Yakası:</h4>
                      <ul className="space-y-1">
                        <li>• Beyoğlu yanmış araç</li>
                        <li>• Şişli yangın araç</li>
                        <li>• Beşiktaş yanmış araç</li>
                        <li>• Fatih yangın araç</li>
                        <li>• Bakırköy yanmış araç</li>
                        <li>• Zeytinburnu yangın araç</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Anadolu Yakası:</h4>
                      <ul className="space-y-1">
                        <li>• Kadıköy yanmış araç</li>
                        <li>• Üsküdar yangın araç</li>
                        <li>• Maltepe yanmış araç</li>
                        <li>• Kartal yangın araç</li>
                        <li>• Pendik yanmış araç</li>
                        <li>• Ataşehir yangın araç</li>
                      </ul>
                    </div>
                  </div>
                </div>
                
                <div className="bg-gray-50 p-8 rounded-lg">
                  <h3 className="text-2xl font-semibold mb-6 text-orange-600">Diğer Marmara Şehirleri</h3>
                  <p className="text-gray-600 mb-4">
                    Bursa, Kocaeli, Sakarya, Balıkesir ve Tekirdağ illerinde de 
                    yangın hasarlı araç alım hizmetimiz bulunmaktadır.
                  </p>
                  <div className="space-y-4 text-sm text-gray-600">
                    <div>
                      <h4 className="font-semibold text-orange-600">Bursa Yanmış Araç:</h4>
                      <p>Osmangazi, Nilüfer, Yıldırım, Gemlik, İnegöl yangın hasarlı araç alım</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-orange-600">Kocaeli Yanmış Araç:</h4>
                      <p>İzmit, Gebze, Derince, Körfez, Başiskele yangın hasarlı araç alım</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-orange-600">Sakarya Yanmış Araç:</h4>
                      <p>Adapazarı, Serdivan, Arifiye, Ferizli yangın hasarlı araç alım</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-orange-600">Balıkesir Yanmış Araç:</h4>
                      <p>Merkez, Bandırma, Edremit, Ayvalık yangın hasarlı araç alım</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-orange-600">Tekirdağ Yanmış Araç:</h4>
                      <p>Süleymanpaşa, Çorlu, Çerkezköy, Malkara yangın hasarlı araç alım</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Insurance Support */}
          <section className="py-16 bg-orange-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
                Sigorta İşlemleri ve Evrak Desteği
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div className="bg-white p-6 rounded-lg shadow">
                  <h3 className="text-xl font-semibold mb-4 text-orange-600">Kasko Yangın Hasarı</h3>
                  <ul className="text-gray-600 space-y-2">
                    <li>• Kasko poliçesi evrak işlemleri</li>
                    <li>• Sigorta şirketi ile koordinasyon</li>
                    <li>• Ekspertiz raporu desteği</li>
                    <li>• Hasar dosyası takip</li>
                  </ul>
                </div>
                <div className="bg-white p-6 rounded-lg shadow">
                  <h3 className="text-xl font-semibold mb-4 text-orange-600">Yangın Raporu</h3>
                  <ul className="text-gray-600 space-y-2">
                    <li>• İtfaiye yangın raporu</li>
                    <li>• Polis tutanak desteği</li>
                    <li>• Yangın nedeni araştırması</li>
                    <li>• Resmi evrak temini</li>
                  </ul>
                </div>
                <div className="bg-white p-6 rounded-lg shadow">
                  <h3 className="text-xl font-semibold mb-4 text-orange-600">Devir İşlemleri</h3>
                  <ul className="text-gray-600 space-y-2">
                    <li>• Noter onaylı satış belgesi</li>
                    <li>• Trafik tescil işlemleri</li>
                    <li>• Plaka iade işlemleri</li>
                    <li>• Vergi daire bildirimi</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* FAQ Section */}
          <section className="py-16 bg-gray-100">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
                Yanmış Araç Alım Hakkında Sıkça Sorulan Sorular
              </h2>
              <div className="space-y-6">
                <div className="bg-white rounded-lg shadow p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    Yangın hasarlı aracın değeri nasıl belirlenir?
                  </h3>
                  <p className="text-gray-600">
                    Yangın hasarının boyutu, araç markası ve modeli, kullanılabilir parçaların durumu, 
                    hurda metal ağırlığı ve pazar değeri gibi faktörler yangın hasarlı araç fiyatını belirler.
                  </p>
                </div>
                <div className="bg-white rounded-lg shadow p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    Sigorta şirketi yangın hasarını karşılamıyorsa ne yapmalıyım?
                  </h3>
                  <p className="text-gray-600">
                    Sigorta şirketiniz yangın hasarını karşılamadıysa, aracınızı bize satabilirsiniz. 
                    Sigorta evrakları ve yangın raporu ile birlikte size en uygun teklifi veriyoruz.
                  </p>
                </div>
                <div className="bg-white rounded-lg shadow p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    Yanmış araç için hangi belgeler gerekli?
                  </h3>
                  <p className="text-gray-600">
                    Araç ruhsatı, kimlik fotokopisi, yangın raporu (varsa), sigorta evrakları 
                    ve noter satış belgesi yeterlidir. Eksik belgeler için size rehberlik ediyoruz.
                  </p>
                </div>
                <div className="bg-white rounded-lg shadow p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    Kısmen yanmış araç da alıyor musunuz?
                  </h3>
                  <p className="text-gray-600">
                    Evet, tamamen yanmış araçların yanında kısmen yangın hasarı bulunan, 
                    sadece motor bölümü yanan veya iç kısım yangın hasarı olan araçları da alıyoruz.
                  </p>
                </div>
                <div className="bg-white rounded-lg shadow p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    Yanmış araç çekici hizmeti ücretli mi?
                  </h3>
                  <p className="text-gray-600">
                    Hayır, Marmara bölgesi genelinde yangın hasarlı araç çekici hizmetimiz 
                    tamamen ücretsizdir. Özel ekipmanlarla güvenli taşıma yapıyoruz.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Call to Action */}
          <section className="py-16 bg-gradient-to-r from-orange-600 to-red-600">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <h2 className="text-3xl font-bold text-white mb-4">
                Yanmış Aracınızı Hemen Değerlendirin
              </h2>
              <p className="text-orange-100 mb-8 text-lg">
                Marmara bölgesinde en uygun fiyatla yangın hasarlı araç alım garantisi
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button 
                  onClick={() => window.gtag?.('event', 'phone_call', { event_category: 'Yanmış Araç CTA' })}
                  className="bg-white text-orange-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                >
                  📞 Hemen Ara: 0533 123 4567
                </button>
                <button 
                  onClick={() => window.gtag?.('event', 'whatsapp_click', { event_category: 'Yanmış Araç CTA' })}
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