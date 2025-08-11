set -e

write_page () {
  # $1: path   $2: title   $3: description
  cat > "$1" <<'TSX'
TSX
}

# -------------------------------------------------------------------
# KAZALI
# -------------------------------------------------------------------
cat > pages/hizmetler/kazali-arac-alan/index.tsx <<'TSX'
import Head from "next/head";
import Link from "next/link";
import Layout from "../../../components/Layout";
import ServiceHero from "../../../components/service/ServiceHero";
import ServicePitch from "../../../components/service/ServicePitch";
import ServiceIssuesGrid from "../../../components/service/ServiceIssuesGrid";
import ServiceProcess from "../../../components/service/ServiceProcess";
import ServiceTrustBar from "../../../components/service/ServiceTrustBar";
import ServiceTestimonials from "../../../components/service/ServiceTestimonials";
import ServiceFAQ from "../../../components/service/ServiceFAQ";
import ServiceCoverageStrip from "../../../components/service/ServiceCoverageStrip";
import ServiceCTA from "../../../components/service/ServiceCTA";

export default function KazaliPage() {
  const issues = [
    { title: "Kaporta / Şasi", points: ["Ağır hasar kaydı", "Şasi düzeltme", "Airbag açmış"] },
    { title: "Mekanik", points: ["Radyatör / yürür aksam", "Süspansiyon / fren", "Elektrik arızaları"] },
    { title: "İç / Dış Donanım", points: ["Tramer kayıtlı hasarlar", "Sel/su hasarı", "Tavan • sütun hasarı"] },
  ];

  const faq = [
    { q: "Kazalı aracımı çalışmıyorken de alır mısınız?", a: "Evet. Marmara genelinde çekici ücretsizdir; yürümeyen araçları adresinizden teslim alırız." },
    { q: "Fiyatı nasıl belirliyorsunuz?", a: "Marka, model, yıl, km, hasarın kapsamı, parça bulunurluğu ve güncel piyasa verileri dikkate alınarak şeffaf bir şekilde hesaplıyoruz." },
    { q: "Ödeme ne zaman yapılır?", a: "Noter devrinden hemen sonra nakit veya EFT ile anında ödeme yapılır." },
  ];

  // JSON-LD (FAQ + breadcrumbs)
  const faqLd = {
    "@context":"https://schema.org",
    "@type":"FAQPage",
    "mainEntity": faq.map(f => ({ "@type":"Question", "name": f.q, "acceptedAnswer": { "@type":"Answer", "text": f.a }}))
  };

  const breadcrumbsLd = {
    "@context":"https://schema.org",
    "@type":"BreadcrumbList",
    "itemListElement":[
      {"@type":"ListItem","position":1,"name":"Anasayfa","item":"https://yoursite.com/"},
      {"@type":"ListItem","position":2,"name":"Hizmetler","item":"https://yoursite.com/hizmetler/"},
      {"@type":"ListItem","position":3,"name":"Kazalı Araç Alan","item":"https://yoursite.com/hizmetler/kazali-arac-alan"}
    ]
  };

  return (
    <Layout>
      <Head>
        <title>Kazalı Araç Alan • Kazalı Araç Alımı | Marmara PERT</title>
        <meta
          name="description"
          content="Kazalı araç alan firma: yerinde ekspertiz, ücretsiz çekici, aynı gün noter devri ve anında ödeme. İstanbul, Bursa, Kocaeli, Sakarya ve tüm Marmara."
        />
        <link rel="canonical" href="https://yoursite.com/hizmetler/kazali-arac-alan" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsLd) }} />
      </Head>

      <ServiceHero
        service="Kazalı Araç Alan"
        description="Kaza yapmış, tramer kaydı bulunan araçlarınızı değerinde alıyoruz."
        gradientFrom="from-sky-900"
        gradientTo="to-cyan-700"
        tags={["Kapsamlı Değerlendirme","Aynı Gün Devir","Ücretsiz Çekici"]}
        stat1={{label:"Teklif",value:"30-60 dk"}}
        stat2={{label:"Müşteri Memnuniyet",value:"%96"}}
        stat3={{label:"Destek",value:"7/24"}}
      />

      <ServicePitch />
      <ServiceIssuesGrid issues={issues} />
      <ServiceProcess />

      {/* Long-form SEO copy */}
      <section className="bg-white py-16">
        <div className="max-w-5xl mx-auto px-4 md:px-6">
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">Kazalı Araç Alımı – Şeffaf, Hızlı ve Güvenli</h2>
          <p className="mt-4 text-slate-700">
            Marmara PERT; <strong>kazalı araç alan</strong>, <strong>kazalı araç satın alan</strong> ve{" "}
            <strong>kazalı araç alımı</strong> alanında uzman kadrosuyla İstanbul, Bursa, Kocaeli, Sakarya, Yalova,
            Tekirdağ, Edirne, Kırklareli, Balıkesir, Bilecik ve Çanakkale’de hizmet verir. Ağır hasar kayıtlı, airbag
            açmış, şasi düzeltme görmüş veya kaporta-mekanik kombin hasarlı araçlarınızı <em>yerinde ekspertiz</em> ile
            değerlendirip <em>aynı gün noter devri</em> ve <em>anında ödeme</em> ile satın alıyoruz.
          </p>

          <h3 className="mt-8 text-xl font-bold text-slate-900">Anahtar Kelime Odaklı Avantajlarımız</h3>
          <ul className="mt-3 grid md:grid-cols-2 gap-3 text-slate-700">
            <li>• <strong>Kazalı araç alan firma</strong>: Markadan modele tüm segmentlerde alım</li>
            <li>• <strong>Ücretsiz çekici</strong>: Yürümeyen araçlarda dahi adresten teslim</li>
            <li>• <strong>Hızlı teklif</strong>: 30–60 dk içinde adil ve kanıtlanabilir fiyat</li>
            <li>• <strong>Güvenli ödeme</strong>: Noter devrinden hemen sonra nakit/EFT</li>
          </ul>

          <h3 className="mt-8 text-xl font-bold text-slate-900">Hangi Şehirlerdeyiz?</h3>
          <p className="mt-2 text-slate-700">
            Tüm Marmara’da aynı standart:{" "}
            <Link href="/istanbul" className="text-cyan-600 hover:underline">İstanbul</Link>,{" "}
            <Link href="/bursa" className="text-cyan-600 hover:underline">Bursa</Link>,{" "}
            <Link href="/kocaeli" className="text-cyan-600 hover:underline">Kocaeli</Link>, Sakarya, Yalova, Tekirdağ,
            Edirne, Kırklareli, Balıkesir, Bilecik, Çanakkale.
          </p>
        </div>
      </section>

      <ServiceTrustBar />
      <ServiceTestimonials />
      <ServiceFAQ items={faq} />
      <ServiceCoverageStrip />
      <ServiceCTA />
    </Layout>
  );
}
TSX

# -------------------------------------------------------------------
# HASARLI
# -------------------------------------------------------------------
cat > pages/hizmetler/hasarli-arac-alan/index.tsx <<'TSX'
import Head from "next/head";
import Link from "next/link";
import Layout from "../../../components/Layout";
import ServiceHero from "../../../components/service/ServiceHero";
import ServicePitch from "../../../components/service/ServicePitch";
import ServiceIssuesGrid from "../../../components/service/ServiceIssuesGrid";
import ServiceProcess from "../../../components/service/ServiceProcess";
import ServiceTrustBar from "../../../components/service/ServiceTrustBar";
import ServiceTestimonials from "../../../components/service/ServiceTestimonials";
import ServiceFAQ from "../../../components/service/ServiceFAQ";
import ServiceCoverageStrip from "../../../components/service/ServiceCoverageStrip";
import ServiceCTA from "../../../components/service/ServiceCTA";

export default function HasarliPage() {
  const issues = [
    { title: "Dış Hasar", points: ["Kaput/çamurluk", "Ön/arka panel", "Boyasız göçük + değişen parçalar"] },
    { title: "Şasi & Güvenlik", points: ["Şasi düzeltme", "Airbag açmış", "ABS/ESP uyarıları"] },
    { title: "Elektrik/Mekanik", points: ["Beyin/elektronik", "Şanzıman/vites", "Motor performans kaybı"] },
  ];

  const faq = [
    { q: "Ekspertiz ücreti var mı?", a: "Hayır. Yerinde ekspertiz tamamen ücretsizdir." },
    { q: "Hasarlı araçta fiyatı etkileyen başlıca unsurlar neler?", a: "Marka, model, yıl, km, hasarın kapsamı, parçaların durumu ve piyasa verileri." },
    { q: "Ödeme nasıl yapılır?", a: "Noter devrinden hemen sonra nakit veya EFT; faturalı ve sözleşmeli ilerleriz." },
  ];

  const faqLd = {
    "@context":"https://schema.org",
    "@type":"FAQPage",
    "mainEntity": faq.map(f => ({ "@type":"Question", "name": f.q, "acceptedAnswer": { "@type":"Answer", "text": f.a }}))
  };

  const breadcrumbsLd = {
    "@context":"https://schema.org",
    "@type":"BreadcrumbList",
    "itemListElement":[
      {"@type":"ListItem","position":1,"name":"Anasayfa","item":"https://yoursite.com/"},
      {"@type":"ListItem","position":2,"name":"Hizmetler","item":"https://yoursite.com/hizmetler/"},
      {"@type":"ListItem","position":3,"name":"Hasarlı Araç Alan","item":"https://yoursite.com/hizmetler/hasarli-arac-alan"}
    ]
  };

  return (
    <Layout>
      <Head>
        <title>Hasarlı Araç Alan • Hasarlı Araç Alımı | Marmara PERT</title>
        <meta
          name="description"
          content="Hasarlı araç alan firma: ağır hasarlı, tramer kayıtlı, şasi düzeltmeli araçları değerinde alıyoruz. Ücretsiz çekici, aynı gün devir, anında ödeme."
        />
        <link rel="canonical" href="https://yoursite.com/hizmetler/hasarli-arac-alan" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsLd) }} />
      </Head>

      <ServiceHero
        service="Hasarlı Araç Alan"
        description="Şasi, kaporta, mekanik fark etmez — doğru fiyat + hızlı ödeme."
        gradientFrom="from-teal-900"
        gradientTo="to-emerald-700"
        tags={["Ekspertiz Yerinde","Anında Ödeme","7/24 Destek"]}
        stat1={{label:"Teklif",value:"30-60 dk"}}
        stat2={{label:"Memnuniyet",value:"%96"}}
        stat3={{label:"Çekici",value:"Ücretsiz"}}
      />

      <ServicePitch />
      <ServiceIssuesGrid issues={issues} />
      <ServiceProcess />

      <section className="bg-white py-16">
        <div className="max-w-5xl mx-auto px-4 md:px-6">
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">Hasarlı Araç Alımı – Anahtar Kelime Odaklı İçerik</h2>
          <p className="mt-4 text-slate-700">
            İstanbul, Bursa, Kocaeli ve tüm Marmara’da <strong>hasarlı araç alan</strong> ve{" "}
            <strong>hasarlı araç alımı</strong> yapan profesyonel ekibimiz; airbag açmış, şasi düzeltmeli, tramer
            kayıtlı veya elektrik-mekanik arızalı araçlarınızı <em>ücretsiz çekici</em> ile teslim alır, <em>aynı gün noter
            devri</em> ve <em>anında ödeme</em> ile süreci tamamlar.
          </p>
          <h3 className="mt-8 text-xl font-bold text-slate-900">Hızlı Satış İçin Öne Çıkan Aramalar</h3>
          <ul className="mt-3 grid md:grid-cols-2 gap-3 text-slate-700">
            <li>• <strong>Hasarlı araç alan firma</strong> Marmara</li>
            <li>• <strong>Ağır hasarlı araç satın alan</strong> şirket</li>
            <li>• <strong>Tramer kayıtlı araç alımı</strong> – şeffaf fiyat</li>
            <li>• <strong>Şasi düzeltmeli araç alan</strong> güvenilir alım</li>
          </ul>
          <p className="mt-4 text-slate-700">
            Hizmet bölgeleri: <Link href="/istanbul" className="text-cyan-600 hover:underline">İstanbul</Link>,{" "}
            <Link href="/bursa" className="text-cyan-600 hover:underline">Bursa</Link>,{" "}
            <Link href="/kocaeli" className="text-cyan-600 hover:underline">Kocaeli</Link> ve diğer Marmara illeri.
          </p>
        </div>
      </section>

      <ServiceTrustBar />
      <ServiceTestimonials />
      <ServiceFAQ items={faq} />
      <ServiceCoverageStrip />
      <ServiceCTA />
    </Layout>
  );
}
TSX

# -------------------------------------------------------------------
# PERT
# -------------------------------------------------------------------
cat > pages/hizmetler/pert-arac-alan/index.tsx <<'TSX'
import Head from "next/head";
import Link from "next/link";
import Layout from "../../../components/Layout";
import ServiceHero from "../../../components/service/ServiceHero";
import ServicePitch from "../../../components/service/ServicePitch";
import ServiceIssuesGrid from "../../../components/service/ServiceIssuesGrid";
import ServiceProcess from "../../../components/service/ServiceProcess";
import ServiceTrustBar from "../../../components/service/ServiceTrustBar";
import ServiceTestimonials from "../../../components/service/ServiceTestimonials";
import ServiceFAQ from "../../../components/service/ServiceFAQ";
import ServiceCoverageStrip from "../../../components/service/ServiceCoverageStrip";
import ServiceCTA from "../../../components/service/ServiceCTA";

export default function PertPage() {
  const issues = [
    { title: "Pert Kayıtlı Araçlar", points: ["Ağır hasar kaydı", "Sigorta perte çıkarmış", "Eksik parçalı"] },
    { title: "Mekanik • Elektrik", points: ["Akü/alternatör", "Beyin/immobilizer", "Enjeksiyon/ateşleme"] },
    { title: "Karoser", points: ["Panel değişimi", "Tavan/sütun hasarı", "Şase düzeltme"] },
  ];

  const faq = [
    { q: "Pert araçlarda ödeme nasıl olur?", a: "Noter devrinden hemen sonra nakit veya EFT. Çekici ücretsizdir." },
    { q: "Eksik belge sorun olur mu?", a: "Duruma göre yönlendirir ve resmi süreçleri birlikte tamamlarız." },
    { q: "Çekme belgeli araçlar da alınır mı?", a: "Evet, çekme belgeli/perte ayrılmış araçlarınızı da satın alıyoruz." },
  ];

  const faqLd = {
    "@context":"https://schema.org",
    "@type":"FAQPage",
    "mainEntity": faq.map(f => ({ "@type":"Question", "name": f.q, "acceptedAnswer": { "@type":"Answer", "text": f.a }}))
  };

  const breadcrumbsLd = {
    "@context":"https://schema.org",
    "@type":"BreadcrumbList",
    "itemListElement":[
      {"@type":"ListItem","position":1,"name":"Anasayfa","item":"https://yoursite.com/"},
      {"@type":"ListItem","position":2,"name":"Hizmetler","item":"https://yoursite.com/hizmetler/"},
      {"@type":"ListItem","position":3,"name":"Pert Araç Alan","item":"https://yoursite.com/hizmetler/pert-arac-alan"}
    ]
  };

  return (
    <Layout>
      <Head>
        <title>Pert Araç Alan • Perte Çıkmış Araç Alımı | Marmara PERT</title>
        <meta
          name="description"
          content="Pert kayıtlı araç alan firma: perte çıkmış/ağır hasar kayıtlı araçlarınızı değerinde alır. Ücretsiz çekici, aynı gün noter, anında ödeme."
        />
        <link rel="canonical" href="https://yoursite.com/hizmetler/pert-arac-alan" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsLd) }} />
      </Head>

      <ServiceHero
        service="Pert Araç Alan"
        description="Perte ayrılmış/ağır hasarlı araçlarınızı hızlı ve güvenli şekilde satın alıyoruz."
        gradientFrom="from-indigo-900"
        gradientTo="to-violet-700"
        tags={["Pert Kayıt Uyumlu","Hızlı Evrak","Güvenli Ödeme"]}
        stat1={{label:"Teklif",value:"30-60 dk"}}
        stat2={{label:"Şehir",value:"Marmara"}}
        stat3={{label:"Çekici",value:"Ücretsiz"}}
      />

      <ServicePitch />
      <ServiceIssuesGrid issues={issues} />
      <ServiceProcess />

      <section className="bg-white py-16">
        <div className="max-w-5xl mx-auto px-4 md:px-6">
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">Pert Araç Alımı – Aradığınız Anahtar Kelimeler</h2>
          <p className="mt-4 text-slate-700">
            <strong>pert araç alan</strong>, <strong>perte çıkmış araç satın alan</strong>,{" "}
            <strong>ağır hasar kayıtlı araç alımı</strong> gibi aramalarda güvenilir, belgeli ve hızlı bir süreç sunuyoruz.
            İstanbul, Bursa, Kocaeli başta olmak üzere tüm Marmara illerinde <em>ücretsiz çekici</em> ve <em>aynı gün noter</em> ile hizmet veriyoruz.
          </p>
          <h3 className="mt-8 text-xl font-bold text-slate-900">İç Bağlantılar</h3>
          <p className="mt-2 text-slate-700">
            Bölge bazlı hizmet detayları için{" "}
            <Link href="/istanbul" className="text-cyan-600 hover:underline">İstanbul</Link>,{" "}
            <Link href="/bursa" className="text-cyan-600 hover:underline">Bursa</Link>,{" "}
            <Link href="/kocaeli" className="text-cyan-600 hover:underline">Kocaeli</Link>{" "}
            sayfalarımızı ziyaret edin.
          </p>
        </div>
      </section>

      <ServiceTrustBar />
      <ServiceTestimonials />
      <ServiceFAQ items={faq} />
      <ServiceCoverageStrip />
      <ServiceCTA />
    </Layout>
  );
}
TSX

# -------------------------------------------------------------------
# MOTOR ARIZALI
# -------------------------------------------------------------------
cat > pages/hizmetler/motor-arali-arac-alan/index.tsx <<'TSX'
import Head from "next/head";
import Link from "next/link";
import Layout from "../../../components/Layout";
import ServiceHero from "../../../components/service/ServiceHero";
import ServicePitch from "../../../components/service/ServicePitch";
import ServiceIssuesGrid from "../../../components/service/ServiceIssuesGrid";
import ServiceProcess from "../../../components/service/ServiceProcess";
import ServiceTrustBar from "../../../components/service/ServiceTrustBar";
import ServiceTestimonials from "../../../components/service/ServiceTestimonials";
import ServiceFAQ from "../../../components/service/ServiceFAQ";
import ServiceCoverageStrip from "../../../components/service/ServiceCoverageStrip";
import ServiceCTA from "../../../components/service/ServiceCTA";

export default function MotorArizaliPage() {
  const issues = [
    { title: "Alt Motor", points: ["Piston/segman", "Yatak sarma", "Yağ pompası arızası"] },
    { title: "Üst Motor", points: ["Silindir kapak", "Subap/valf", "Conta yanığı"] },
    { title: "Destek Sistemleri", points: ["Turbo/EGR", "Enjektör/yakıt", "Soğutma/radyatör"] },
  ];

  const faq = [
    { q: "Çalışmayan motorlu araçları alır mısınız?", a: "Evet, çekici ile adresinizden ücretsiz teslim alırız." },
    { q: "Motor maliyetlerini kim üstlenir?", a: "Satın alma sonrası tüm onarım ve maliyet bize aittir." },
    { q: "Teklif ne kadar sürede gelir?", a: "Yerinde ekspertizden sonra genellikle 30–60 dakika içinde teklif oluşturulur." },
  ];

  const faqLd = {
    "@context":"https://schema.org",
    "@type":"FAQPage",
    "mainEntity": faq.map(f => ({ "@type":"Question", "name": f.q, "acceptedAnswer": { "@type":"Answer", "text": f.a }}))
  };

  const breadcrumbsLd = {
    "@context":"https://schema.org",
    "@type":"BreadcrumbList",
    "itemListElement":[
      {"@type":"ListItem","position":1,"name":"Anasayfa","item":"https://yoursite.com/"},
      {"@type":"ListItem","position":2,"name":"Hizmetler","item":"https://yoursite.com/hizmetler/"},
      {"@type":"ListItem","position":3,"name":"Motor Arızalı Araç Alan","item":"https://yoursite.com/hizmetler/motor-arali-arac-alan"}
    ]
  };

  return (
    <Layout>
      <Head>
        <title>Motor Arızalı Araç Alan • Motor Arızalı Araç Alımı | Marmara PERT</title>
        <meta
          name="description"
          content="Motor arızalı araç alan firma: blok, piston, kapak arızalı; yatak sarmış, yağ yakan, turbo/enjektör sorunlu araçlarınızı değerinde alıyoruz."
        />
        <link rel="canonical" href="https://yoursite.com/hizmetler/motor-arali-arac-alan" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsLd) }} />
      </Head>

      <ServiceHero
        service="Motor Arızalı Araç Alan"
        description="Alt/üst motor ve destek sistem arızalarında adil fiyat."
        gradientFrom="from-amber-900"
        gradientTo="to-orange-700"
        tags={["Çekici Ücretsiz","30 dk Teklif","Aynı Gün Devir"]}
        stat1={{label:"Teklif",value:"30-60 dk"}}
        stat2={{label:"Bölgeler",value:"Marmara"}}
        stat3={{label:"Ödeme",value:"Anında"}}
      />

      <ServicePitch />
      <ServiceIssuesGrid issues={issues} />
      <ServiceProcess />

      <section className="bg-white py-16">
        <div className="max-w-5xl mx-auto px-4 md:px-6">
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">Motor Arızalı Araç Alımı – Hedefli Anahtar Kelimeler</h2>
          <p className="mt-4 text-slate-700">
            <strong>motor arızalı araç alan</strong>, <strong>motoru arızalı araç satın alan</strong>,{" "}
            <strong>yatak sarmış araç alımı</strong>, <strong>piston/kapak arızalı araç alan</strong> gibi
            aramalarda hızlı ve güvenilir çözümler sunuyoruz. Yerinde ekspertiz, ücretsiz çekici ve noter sonrası anında ödeme ile
            süreci uzatmadan tamamlarız.
          </p>
          <p className="mt-4 text-slate-700">
            Bölgesel sayfalar: <Link href="/istanbul" className="text-cyan-600 hover:underline">İstanbul</Link>,{" "}
            <Link href="/bursa" className="text-cyan-600 hover:underline">Bursa</Link>,{" "}
            <Link href="/kocaeli" className="text-cyan-600 hover:underline">Kocaeli</Link> ve diğer Marmara illeri.
          </p>
        </div>
      </section>

      <ServiceTrustBar />
      <ServiceTestimonials />
      <ServiceFAQ items={faq} />
      <ServiceCoverageStrip />
      <ServiceCTA />
    </Layout>
  );
}
TSX

# -------------------------------------------------------------------
# HURDA
# -------------------------------------------------------------------
cat > pages/hizmetler/hurda-arac-alan/index.tsx <<'TSX'
import Head from "next/head";
import Link from "next/link";
import Layout from "../../../components/Layout";
import ServiceHero from "../../../components/service/ServiceHero";
import ServicePitch from "../../../components/service/ServicePitch";
import ServiceIssuesGrid from "../../../components/service/ServiceIssuesGrid";
import ServiceProcess from "../../../components/service/ServiceProcess";
import ServiceTrustBar from "../../../components/service/ServiceTrustBar";
import ServiceTestimonials from "../../../components/service/ServiceTestimonials";
import ServiceFAQ from "../../../components/service/ServiceFAQ";
import ServiceCoverageStrip from "../../../components/service/ServiceCoverageStrip";
import ServiceCTA from "../../../components/service/ServiceCTA";

export default function HurdaPage() {
  const issues = [
    { title: "Hurda/Söküm", points: ["Ağır hasarlı yürümeyen", "Eksik parçalı", "Söküm belgeli süreç"] },
    { title: "Evrak", points: ["Noter işlemleri", "Vergi/MTV danışmanlığı", "Söküm/pert yönlendirme"] },
    { title: "Lojistik", points: ["Adresinizden teslim", "Hızlı planlama", "Bölgesel koordinasyon"] },
  ];

  const faq = [
    { q: "Hurda araçta çekici ücreti var mı?", a: "Hayır, Marmara genelinde çekici ücretsizdir." },
    { q: "Söküm belgesi gerekiyor mu?", a: "Duruma göre yönlendirir, gerekli belgeleri birlikte tamamlarız." },
    { q: "Ödeme zamanı?", a: "Noter devrinden hemen sonra nakit/EFT." },
  ];

  const faqLd = {
    "@context":"https://schema.org",
    "@type":"FAQPage",
    "mainEntity": faq.map(f => ({ "@type":"Question", "name": f.q, "acceptedAnswer": { "@type":"Answer", "text": f.a }}))
  };

  const breadcrumbsLd = {
    "@context":"https://schema.org",
    "@type":"BreadcrumbList",
    "itemListElement":[
      {"@type":"ListItem","position":1,"name":"Anasayfa","item":"https://yoursite.com/"},
      {"@type":"ListItem","position":2,"name":"Hizmetler","item":"https://yoursite.com/hizmetler/"},
      {"@type":"ListItem","position":3,"name":"Hurda Araç Alan","item":"https://yoursite.com/hizmetler/hurda-arac-alan"}
    ]
  };

  return (
    <Layout>
      <Head>
        <title>Hurda Araç Alan • Hurda Araç Alımı | Marmara PERT</title>
        <meta
          name="description"
          content="Hurda araç alan firma: yürümeyen, eksik parçalı veya söküm belgeli araçlarınızı çekiciyle alır; aynı gün noter ve anında ödeme sağlar."
        />
        <link rel="canonical" href="https://yoursite.com/hizmetler/hurda-arac-alan" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsLd) }} />
      </Head>

      <ServiceHero
        service="Hurda Araç Alan"
        description="Yürümeyen/hurda araçlarınız için ücretsiz çekici + hızlı ödeme."
        gradientFrom="from-slate-900"
        gradientTo="to-zinc-700"
        tags={["Ücretsiz Çekici","Söküm & Evrak Desteği","Hızlı Ödeme"]}
        stat1={{label:"Teklif",value:"30-60 dk"}}
        stat2={{label:"Devir",value:"Aynı Gün"}}
        stat3={{label:"Ödeme",value:"Anında"}}
      />

      <ServicePitch />
      <ServiceIssuesGrid issues={issues} />
      <ServiceProcess />

      <section className="bg-white py-16">
        <div className="max-w-5xl mx-auto px-4 md:px-6">
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">Hurda Araç Alımı – Aradığınız Tüm Anahtar Kelimeler</h2>
          <p className="mt-4 text-slate-700">
            <strong>hurda araç alan</strong>, <strong>hurda araç satın alan</strong>,{" "}
            <strong>çekme belgeli araç alımı</strong> gibi aramalarda en hızlı çözümleri sunuyoruz. Adresinizden teslim,
            resmi evraklarda destek ve noter sonrası anında ödeme ile süreci sorunsuz tamamlarız.
          </p>
          <p className="mt-4 text-slate-700">
            Detaylı şehir sayfaları için{" "}
            <Link href="/istanbul" className="text-cyan-600 hover:underline">İstanbul</Link>,{" "}
            <Link href="/bursa" className="text-cyan-600 hover:underline">Bursa</Link>,{" "}
            <Link href="/kocaeli" className="text-cyan-600 hover:underline">Kocaeli</Link>{" "}
            bağlantılarını ziyaret edebilirsiniz.
          </p>
        </div>
      </section>

      <ServiceTrustBar />
      <ServiceTestimonials />
      <ServiceFAQ items={faq} />
      <ServiceCoverageStrip />
      <ServiceCTA />
    </Layout>
  );
}
TSX

echo "✅ Service pages enriched with long-form SEO content + JSON-LD."
