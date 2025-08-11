import Head from "next/head";
import Layout from "../../components/Layout";
import ContactHero from "../../components/contact/ContactHero";
import ContactCards from "../../components/contact/ContactCards";
import ContactForm from "../../components/contact/ContactForm";

export default function ContactPage() {
  const businessLd = {
    "@context":"https://schema.org",
    "@type":"LocalBusiness",
    "name":"Marmara PERT",
    "url":"https://yoursite.com/iletisim",
    "telephone":"+90 536 929 86 06",
    "areaServed":"Marmara Bölgesi",
    "contactPoint":{
      "@type":"ContactPoint",
      "telephone":"+90 536 929 86 06",
      "contactType":"customer service",
      "availableLanguage":["tr"]
    }
  };

  const breadcrumbsLd = {
    "@context":"https://schema.org",
    "@type":"BreadcrumbList",
    "itemListElement":[
      {"@type":"ListItem","position":1,"name":"Anasayfa","item":"https://yoursite.com/"},
      {"@type":"ListItem","position":2,"name":"İletişim","item":"https://yoursite.com/iletisim"}
    ]
  };

  return (
    <Layout>
      <Head>
        <title>İletişim • Marmara PERT</title>
        <meta name="description" content="Hasarlı • pert • motor arızalı araç alımı için hemen iletişim kurun. Telefon, WhatsApp veya form ile 30–60 dk içinde teklif." />
        <link rel="canonical" href="https://yoursite.com/iletisim" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(businessLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsLd) }} />
      </Head>

      <ContactHero />
      <ContactCards />
      <ContactForm />

      {/* Map */}
      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
            <iframe
              title="Marmara Bölgesi Harita"
              className="w-full h-[380px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d489658.9323163469!2d28.507!3d41.107!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14cab98f147b9a25%3A0x62a0f7e7d8a3a9a4!2sMarmara%20Region!5e0!3m2!1str!2str!4v1680000000000"
            />
          </div>
        </div>
      </section>
    </Layout>
  );
}
