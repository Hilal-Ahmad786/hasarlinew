import { NextSeo } from 'next-seo';
import Layout from '../../components/Layout';
import { useEffect } from 'react';

export default function PertAracAlan() {
  useEffect(() => {
    // Google Analytics tracking
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'page_view', {
        page_title: 'Pert Araç Alan - Marmara Bölgesi',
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
          window.gtag?.('event', 'scroll_depth', { scroll_depth: '25%', service: 'Pert Araç' });
        } else if (scrollPercent >= 50 && maxScroll < 50) {
          window.gtag?.('event', 'scroll_depth', { scroll_depth: '50%', service: 'Pert Araç' });
        } else if (scrollPercent >= 75 && maxScroll < 75) {
          window.gtag?.('event', 'scroll_depth', { scroll_depth: '75%', service: 'Pert Araç' });
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const jsonLdData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Pert Araç Alan - Marmara Bölgesi",
    "description": "Marmara bölgesinde pert araç alım hizmeti. İstanbul, Bursa, Kocaeli, Sakarya, Balıkesir, Tekirdağ'da pert aracınızı en uygun fiyata alıyoruz.",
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
        title="Pert Araç Alan Firma - Marmara Bölgesi | 30 Dakikada Nakit Teklif"
        description="Marmara bölgesinde pert araç alım uzmanı. İstanbul, Bursa, Kocaeli, Sakarya, Balıkesir, Tekirdağ'da pert aracınızı en uygun fiyata alıyoruz. Ücretsiz ekspertiz."
        canonical={`${process.env.NODE_ENV === 'production' ? 'https://marmarahasarliarac.com' : 'http://localhost:3000'}/hizmetler/pert-arac-alan`}
        openGraph={{
          title: 'Pert Araç Alan - Marmara Bölgesi En Uygun Fiyat Garantisi',
          description: 'Pert aracınızı satmak istiyorsanız doğru yerdesiniz. Marmara geneli 30 dakikada nakit teklif, ücretsiz çekici hizmeti.',
          images: [
            {
              url: '/images/pert-arac-og.jpg',
              width: 1200,
              height: 630,
              alt: 'Pert Araç Alan Marmara Bölgesi',
            },
          ],
          type: 'website',
        }}
        additionalMetaTags={[
          {
            name: 'keywords',
            content: 'pert araç alan, marmara pert araç, istanbul pert araç alan, bursa pert araç, kocaeli pert araç alan, pert aracımı satmak istiyorum, pert araç satan yerler, pert araç değerlendirme, pert araç ekspertiz'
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
          <section className="bg-gradient-to-r from-red-600 to-red-700 text-white py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div>
                  <h1 className="text-4xl md:text-5xl font-bold mb-4">
                    Marmara Bölgesi <span className="text-yellow-300">Pert Araç Alan</span> Uzman Firma
                  </h1>
                  <p className="text-xl mb-6 text-red-100">
                    Pert aracınızı en uygun fiyatla alıyoruz. 30 dakikada ekspertiz, 
                    anında nakit ödeme, ücretsiz çekici hizmeti.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <button 
                      onClick={() => window.gtag?.('event', 'phone_call', { event_category: 'Pert Araç Hero' })}
                      className="bg-yellow-400 text-gray-900 px-8 py-3 rounded-lg font-semibold hover:bg-yellow-300 transition-colors flex items-center justify-center"
                    >
                      📞 Hemen Ara: 0533 123 4567
                    </button>
                    <button 
                      onClick={() => window.gtag?.('event', 'whatsapp_click', { event_category: 'Pert Araç Hero' })}
                      className="bg-green-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-600 transition-colors flex items-center justify-center"
                    >
                      💬 WhatsApp Teklif Al
                    </button>
                  </div>
                </div>
                <div className="text-center lg:text-right">
                  <div className="bg-white bg-opacity-10 p-8 rounded-lg backdrop-blur-sm">
                    <h3 className="text-2xl font-bold mb-4 text-yellow-300">Pert Araç Alım Garantisi</h3>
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

          {/* Service Features */}
          <section className="py-16 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
                Neden Bizi Tercih Etmelisiniz?
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div className="bg-white p-6 rounded-lg shadow-lg text-center">
                  <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">💰</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-4">En Uygun Fiyat Garantisi</h3>
                  <p className="text-gray-600">
                    Marmara bölgesinde pert araç alım konusunda en rekabetçi fiyatları sunuyoruz. 
                    Başka yerden aldığınız teklifi geçemediğimiz takdirde %10 fazlasını veriyoruz.
                  </p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-lg text-center">
                  <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">⚡</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-4">Hızlı İşlem Süreci</h3>
                  <p className="text-gray-600">
                    Pert aracınızı sadece 30 dakikada değerlendiriyoruz. Anlaşma sonrası 
                    belgeler hazırlanıp aynı gün içinde ödemeni yapıyoruz.
                  </p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-lg text-center">
                  <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🚛</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-4">Ücretsiz Çekici Hizmeti</h3>
                  <p className="text-gray-600">
                    Pert aracınızın bulunduğu konuma kadar ücretsiz çekici gönderiyoruz. 
                    Marmara bölgesi genelinde 7/24 çekici hizmetimiz mevcuttur.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* What is Pert Car */}
          <section className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-6">
                    Pert Araç Nedir?
                  </h2>
                  <p className="text-gray-600 mb-6 text-lg">
                    Pert araç, tamir masrafı araç değerinin %70'ini aşan, ekonomik olarak 
                    tamiri mantıklı olmayan hasarlı araçlardır. Bu araçlar genellikle:
                  </p>
                  <ul className="space-y-3 text-gray-600">
                    <li className="flex items-start">
                      <span className="text-red-600 mr-2 mt-1">•</span>
                      <span>Kaza sonucu ağır kasa hasarı almış araçlar</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-red-600 mr-2 mt-1">•</span>
                      <span>Motor hasarı bulunan yüksek kilometreli araçlar</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-red-600 mr-2 mt-1">•</span>
                      <span>Şanzıman arızası olan araçlar</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-red-600 mr-2 mt-1">•</span>
                      <span>Sigorta şirketi tarafından pert ilan edilen araçlar</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-red-600 mr-2 mt-1">•</span>
                      <span>Flood, yangın gibi doğal afet hasarı bulunan araçlar</span>
                    </li>
                  </ul>
                </div>
                <div className="bg-gray-100 p-8 rounded-lg">
                  <h3 className="text-2xl font-bold text-red-600 mb-6">Pert Araç Alım Süreci</h3>
                  <div className="space-y-4">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-red-600 text-white rounded-full flex items-center justify-center mr-4">
                        <span className="text-sm font-bold">1</span>
                      </div>
                      <span>Telefon ile araç bilgilerini paylaşın</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-red-600 text-white rounded-full flex items-center justify-center mr-4">
                        <span className="text-sm font-bold">2</span>
                      </div>
                      <span>Ücretsiz ekspertiz için randevu alın</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-red-600 text-white rounded-full flex items-center justify-center mr-4">
                        <span className="text-sm font-bold">3</span>
                      </div>
                      <span>30 dakikada değerlendirme ve nakit teklif</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-red-600 text-white rounded-full flex items-center justify-center mr-4">
                        <span className="text-sm font-bold">4</span>
                      </div>
                      <span>Anında ödeme ve devir işlemleri</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Pert Car Types */}
          <section className="py-16 bg-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
                Aldığımız Pert Araç Türleri
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div className="bg-white p-8 rounded-lg shadow-lg">
                  <h3 className="text-xl font-semibold mb-4 text-red-600">Kaza Pert Araçlar</h3>
                  <ul className="text-gray-600 space-y-2">
                    <li>• Ağır kasa hasarı olan araçlar</li>
                    <li>• Çoklu kaza geçirmiş araçlar</li>
                    <li>• Şase hasarı bulunan araçlar</li>
                    <li>• Airbag patlamış araçlar</li>
                    <li>• Pert ilan edilmiş araçlar</li>
                  </ul>
                </div>
                <div className="bg-white p-8 rounded-lg shadow-lg">
                  <h3 className="text-xl font-semibold mb-4 text-red-600">Sigorta Pert Araçlar</h3>
                  <ul className="text-gray-600 space-y-2">
                    <li>• Sigorta şirketi pert araçları</li>
                    <li>• Kasko pert araçları</li>
                    <li>• Trafik sigortası pert araçları</li>
                    <li>• Ekspertiz pert araçları</li>
                    <li>• Toplam zarar pert araçları</li>
                  </ul>
                </div>
                <div className="bg-white p-8 rounded-lg shadow-lg">
                  <h3 className="text-xl font-semibold mb-4 text-red-600">Doğal Afet Pert</h3>
                  <ul className="text-gray-600 space-y-2">
                    <li>• Su baskını geçirmiş araçlar</li>
                    <li>• Sel hasarı bulunan araçlar</li>
                    <li>• Dolu hasarı alan araçlar</li>
                    <li>• Yangın hasarı bulunan araçlar</li>
                    <li>• Deprem hasarı geçiren araçlar</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* City Coverage for Pert Cars */}
          <section className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
                Marmara Bölgesi Pert Araç Alım Noktalarımız
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-gray-50 p-8 rounded-lg">
                  <h3 className="text-2xl font-semibold mb-6 text-red-600">İstanbul Pert Araç Alan</h3>
                  <p className="text-gray-600 mb-4">
                    İstanbul'un 39 ilçesinde pert araç alım hizmeti veriyoruz. Avrupa ve Anadolu yakası 
                    genelinde 7/24 çekici hizmeti ile pert aracınızı teslim alıyoruz.
                  </p>
                  <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                    <div>
                      <h4 className="font-semibold mb-2">Avrupa Yakası:</h4>
                      <ul className="space-y-1">
                        <li>• Beyoğlu pert araç</li>
                        <li>• Şişli pert araç</li>
                        <li>• Beşiktaş pert araç</li>
                        <li>• Fatih pert araç</li>
                        <li>• Bakırköy pert araç</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Anadolu Yakası:</h4>
                      <ul className="space-y-1">
                        <li>• Kadıköy pert araç</li>
                        <li>• Üsküdar pert araç</li>
                        <li>• Maltepe pert araç</li>
                        <li>• Kartal pert araç</li>
                        <li>• Pendik pert araç</li>
                      </ul>
                    </div>
                  </div>
                </div>
                
                <div className="bg-gray-50 p-8 rounded-lg">
                  <h3 className="text-2xl font-semibold mb-6 text-red-600">Bursa Pert Araç Alan</h3>
                  <p className="text-gray-600 mb-4">
                    Bursa merkez ve tüm ilçelerinde pert araç alım hizmeti sunuyoruz. 
                    Osmangazi, Nilüfer, Yıldırım bölgelerinde aynı gün çekici hizmeti.
                  </p>
                  <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                    <div>
                      <h4 className="font-semibold mb-2">Merkez İlçeler:</h4>
                      <ul className="space-y-1">
                        <li>• Osmangazi pert araç</li>
                        <li>• Nilüfer pert araç</li>
                        <li>• Yıldırım pert araç</li>
                        <li>• Gürsu pert araç</li>
                        <li>• Kestel pert araç</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Diğer İlçeler:</h4>
                      <ul className="space-y-1">
                        <li>• Gemlik pert araç</li>
                        <li>• İnegöl pert araç</li>
                        <li>• Mudanya pert araç</li>
                        <li>• Orhangazi pert araç</li>
                        <li>• İznik pert araç</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 p-8 rounded-lg">
                  <h3 className="text-2xl font-semibold mb-6 text-red-600">Kocaeli Pert Araç Alan</h3>
                  <p className="text-gray-600 mb-4">
                    Kocaeli ili genelinde pert araç alım hizmeti veriyoruz. İzmit, Gebze, 
                    Derince, Körfez bölgelerinde ücretsiz ekspertiz ve çekici hizmeti.
                  </p>
                  <div className="text-sm text-gray-600">
                    <ul className="grid grid-cols-2 gap-1">
                      <li>• İzmit pert araç</li>
                      <li>• Gebze pert araç</li>
                      <li>• Derince pert araç</li>
                      <li>• Körfez pert araç</li>
                      <li>• Başiskele pert araç</li>
                      <li>• Çayırova pert araç</li>
                      <li>• Darıca pert araç</li>
                      <li>• Dilovası pert araç</li>
                      <li>• Gölcük pert araç</li>
                      <li>• Kandıra pert araç</li>
                    </ul>
                  </div>
                </div>

                <div className="bg-gray-50 p-8 rounded-lg">
                  <h3 className="text-2xl font-semibold mb-6 text-red-600">Diğer Marmara Şehirleri</h3>
                  <p className="text-gray-600 mb-4">
                    Sakarya, Balıkesir ve Tekirdağ illerinde de pert araç alım hizmetimiz bulunmaktadır.
                  </p>
                  <div className="text-sm text-gray-600">
                    <div className="grid grid-cols-1 gap-3">
                      <div>
                        <h4 className="font-semibold">Sakarya:</h4>
                        <span>Adapazarı, Serdivan, Arifiye, Ferizli pert araç</span>
                      </div>
                      <div>
                        <h4 className="font-semibold">Balıkesir:</h4>
                        <span>Merkez, Bandırma, Edremit, Ayvalık pert araç</span>
                      </div>
                      <div>
                        <h4 className="font-semibold">Tekirdağ:</h4>
                        <span>Süleymanpaşa, Çorlu, Çerkezköy, Malkara pert araç</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* FAQ Section */}
          <section className="py-16 bg-gray-100">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
                Pert Araç Alım Hakkında Sıkça Sorulan Sorular
              </h2>
              <div className="space-y-6">
                <div className="bg-white rounded-lg shadow p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    Pert araç ne demektir ve hangi durumda pert ilan edilir?
                  </h3>
                  <p className="text-gray-600">
                    Pert araç, tamir masrafı araç değerinin %70'ini aştığında sigorta şirketi 
                    tarafından "toplam hasar" olarak ilan edilen araçlardır. Bu durumda tamir 
                    ekonomik olmayacağından araç pert ilan edilir.
                  </p>
                </div>
                <div className="bg-white rounded-lg shadow p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    Pert aracın fiyatını hangi faktörler belirler?
                  </h3>
                  <p className="text-gray-600">
                    Araç markası, modeli, yaşı, hasarın boyutu, kullanılabilir parçaların durumu, 
                    motor şanzıman durumu, kasa hasarının onarılabilirliği ve hurda değeri 
                    pert araç fiyatını belirleyen temel faktörlerdir.
                  </p>
                </div>
                <div className="bg-white rounded-lg shadow p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    Pert araç satışı için hangi belgeler gereklidir?
                  </h3>
                  <p className="text-gray-600">
                    Araç ruhsatı, kimlik fotokopisi, pert belgeleri (varsa), sigorta evrakları 
                    ve noter satış belgesi yeterlidir. Eksik belgeleriniz için size yardımcı oluyoruz.
                  </p>
                </div>
                <div className="bg-white rounded-lg shadow p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    Pert araç ne kadar sürede teslim alınır?
                  </h3>
                  <p className="text-gray-600">
                    Ekspertiz sonrası fiyat konusunda anlaştığımızda, gerekli belgeler 
                    tamamlandıktan sonra aynı gün çekici ile pert aracınızı teslim alıyoruz. 
                    Ödeme de aynı gün gerçekleştirilir.
                  </p>
                </div>
                <div className="bg-white rounded-lg shadow p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    Sigorta şirketi pert araçları da alıyor musunuz?
                  </h3>
                  <p className="text-gray-600">
                    Evet, sigorta şirketi tarafından pert ilan edilen araçları da alıyoruz. 
                    Bu tür araçlarda sigorta ile olan işlemlerinizde size rehberlik ediyoruz 
                    ve gerekli evrak süreçlerini yönetiyoruz.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Call to Action */}
          <section className="py-16 bg-red-600">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <h2 className="text-3xl font-bold text-white mb-4">
                Pert Aracınızı Hemen Değerlendirin
              </h2>
              <p className="text-red-100 mb-8 text-lg">
                Marmara bölgesinde en uygun fiyatla pert araç alım garantisi
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button 
                  onClick={() => window.gtag?.('event', 'phone_call', { event_category: 'Pert Araç CTA' })}
                  className="bg-white text-red-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                >
                  📞 Hemen Ara: 0533 123 4567
                </button>
                <button 
                  onClick={() => window.gtag?.('event', 'whatsapp_click', { event_category: 'Pert Araç CTA' })}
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