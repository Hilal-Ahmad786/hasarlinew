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
