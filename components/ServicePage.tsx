import Layout from "@/components/Layout";

type Step = { title: string; desc: string };
type FAQ  = { q: string; a: string };

export default function ServicePage(props: {
  seoTitle: string;
  seoDesc: string;
  h1: string;
  tagline?: string;
  bullets?: string[];
  steps?: Step[];
  faqs?: FAQ[];
}) {
  const { seoTitle, seoDesc, h1, tagline, bullets = [], steps = [], faqs = [] } = props;

  return (
    <Layout>
      {/* SEO (basic) */}
      <head>
        <title>{seoTitle}</title>
        <meta name="description" content={seoDesc} />
      </head>

      {/* Hero */}
      <section  className="relative overflow-hidden bg-gradient-to-br from-brand-900 via-brand-700 to-brand-600 on-dark">

        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_20%_20%,white,transparent_25%),radial-gradient(circle_at_80%_30%,white,transparent_25%)]" />
        <div className="relative container py-20 sm:py-24 text-center text-white">
          <h1 className="text-4xl font-extrabold sm:text-5xl">{h1}</h1>
          {tagline && <p className="mt-3 text-white/90">{tagline}</p>}

          {bullets.length > 0 && (
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
              {bullets.map((b, i) => (
                <span key={i} className="badge badge-accent">{b}</span>
              ))}
            </div>
          )}
<div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
  <a href="tel:+905369298606" className="btn btn-phone">📞 Uzmanı Ara</a>
  <a href="https://wa.me/905369298606" className="btn btn-whatsapp">💬 WhatsApp</a>
</div>
        </div>
      </section>

      {/* Steps */}
      {steps.length > 0 && (
        <section className="section">
          <div className="container">
            <h2 className="mb-8 text-center text-3xl font-bold">Sürecimiz</h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {steps.map((s, i) => (
                <div key={i} className="card text-center">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-brand-600 text-2xl font-bold text-white">{i + 1}</div>
                  <h3 className="mb-2 text-lg font-semibold">{s.title}</h3>
                  <p className="text-slate-600">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQs */}
      {faqs.length > 0 && (
        <section className="bg-slate-100 py-16">
          <div className="container">
            <h2 className="mb-8 text-center text-3xl font-bold">Sıkça Sorulan Sorular</h2>
            <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6">
              {faqs.map((f, i) => (
                <div key={i} className="card">
                  <h3 className="mb-2 text-lg font-semibold">{f.q}</h3>
                  <p className="text-slate-600">{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="bg-brand-600 py-16">
        <div className="container text-center">
          <h2 className="mb-3 text-3xl font-bold text-white">Hemen Değerlendirelim</h2>
          <p className="mb-8 text-lg text-brand-100">En uygun fiyat, aynı gün devir ve ödeme.</p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <a href="tel:+905369298606" className="btn btn-secondary">📞 Hemen Ara</a>
            <a href="https://wa.me/905369298606" className="btn btn-primary">💬 WhatsApp: Teklif Al</a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
