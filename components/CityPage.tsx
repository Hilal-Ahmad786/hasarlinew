import Layout from "@/components/Layout";
import Head from "next/head";

export default function CityPage(props: {
  seoTitle: string;
  seoDesc: string;
  city: string;
  intro: string;
  bullets?: string[];
}) {
  const { seoTitle, seoDesc, city, intro, bullets = [] } = props;

  return (
    <Layout>
      <Head>
        <title>{seoTitle}</title>
        <meta name="description" content={seoDesc} />
      </Head>

      {/* Hero (same palette, no images) */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-900 via-brand-700 to-brand-600 on-dark">

        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_20%_20%,white,transparent_25%),radial-gradient(circle_at_80%_30%,white,transparent_25%)]" />
        <div className="relative container py-20 sm:py-24 text-center text-white">
          <h1 className="text-4xl font-extrabold sm:text-5xl">{city} Hasarlı / Pert / Motor Arızalı Araç Alımı</h1>
          <p className="mt-3 text-white/90">{intro}</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
  <a href="tel:+905369298606" className="btn btn-phone">📞 Uzmanı Ara</a>
  <a href="https://wa.me/905369298606" className="btn btn-whatsapp">💬 WhatsApp</a>
</div>
        </div>
      </section>

      {bullets.length > 0 && (
        <section className="section">
          <div className="container">
            <h2 className="mb-8 text-center text-3xl font-bold">{city}’da Neler Yapıyoruz?</h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {bullets.map((b, i) => (
                <div key={i} className="card">
                  <h3 className="text-lg font-semibold">{b}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </Layout>
  );
}
