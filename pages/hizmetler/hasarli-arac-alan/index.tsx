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
