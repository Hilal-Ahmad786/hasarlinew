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
