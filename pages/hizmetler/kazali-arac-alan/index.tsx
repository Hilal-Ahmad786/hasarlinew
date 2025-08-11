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
