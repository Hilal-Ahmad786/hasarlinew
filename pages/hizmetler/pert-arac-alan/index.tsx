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
