set -e

# Remove any old single-file pages that shadow folder routes
rm -f pages/istanbul.tsx pages/bursa.tsx pages/kocaeli.tsx

# Ensure folders exist
mkdir -p pages/istanbul pages/bursa pages/kocaeli pages/sakarya pages/yalova pages/balikesir pages/canakkale pages/tekirdag pages/edirne pages/kirklareli pages/bilecik

# Helper to write a city page (we'll just inline each for safe quoting)
# Template uses Tailwind and your Layout. Adjust PHONE/WA once here if needed.
PHONE="0536 929 86 06"
WA="https://wa.me/905369298606"

# ---------- İstanbul ----------
cat > pages/istanbul/index.tsx <<'TSX'
import Head from "next/head";
import Layout from "../../components/Layout";

export default function IstanbulPage() {
  const city = "İstanbul";
  return (
    <Layout>
      <Head>
        <title>İstanbul Hasarlı/Kazalı/Pert Araç Alan • Marmara PERT</title>
        <meta name="description" content="İstanbul genelinde hasarlı, kazalı, pert ve motor arızalı araç alımı. Ücretsiz ekspertiz, aynı gün noter devri, anında ödeme." />
        <link rel="canonical" href="https://yoursite.com/istanbul" />
      </Head>

      <section className="py-16 bg-gradient-to-br from-teal-700 to-emerald-600 text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="uppercase tracking-widest/relaxed text-white/80">Marmara Bölgesi</p>
          <h1 className="mt-2 text-4xl md:text-5xl font-extrabold">İstanbul Hasarlı / Kazalı / Pert Araç Alımı</h1>
          <p className="mt-4 text-lg text-white/90">Ücretsiz ekspertiz • Aynı gün noter • Anında nakit</p>
          <div className="mt-6 flex flex-wrap gap-3 justify-center">
            <a href={"tel:+90" + "05369298606"} className="rounded-xl bg-white text-teal-700 px-5 py-3 font-semibold shadow">Uzmanı Ara</a>
            <a href="https://wa.me/905369298606" className="rounded-xl px-5 py-3 font-semibold text-white shadow" style={{backgroundColor:"#25D366"}}>WhatsApp</a>
          </div>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-6">
          {[
            ["Hızlı Teklif", "30 dk içinde adil ve şeffaf fiyat"],
            ["Aynı Gün Devir", "Noter + sözleşme + güvenli ödeme"],
            ["Ücretsiz Çekici", "Yürümeyen araçlarda çekici bizden"],
          ].map(([t,d])=>(
            <div key={t} className="rounded-2xl border bg-white p-6 shadow-sm">
              <h3 className="text-lg font-bold">{t}</h3>
              <p className="mt-2 text-slate-600">{d}</p>
            </div>
          ))}
        </div>
      </section>
    </Layout>
  );
}
TSX

# ---------- Bursa ----------
cat > pages/bursa/index.tsx <<'TSX'
import Head from "next/head";
import Layout from "../../components/Layout";

export default function BursaPage() {
  const city = "Bursa";
  return (
    <Layout>
      <Head>
        <title>Bursa Hasarlı/Kazalı/Pert Araç Alan • Marmara PERT</title>
        <meta name="description" content="Bursa genelinde hasarlı, kazalı, pert ve motor arızalı araç alımı. Ücretsiz ekspertiz, aynı gün noter, anında nakit." />
        <link rel="canonical" href="https://yoursite.com/bursa" />
      </Head>

      <section className="py-16 bg-gradient-to-br from-teal-700 to-emerald-600 text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="uppercase tracking-widest/relaxed text-white/80">Marmara Bölgesi</p>
          <h1 className="mt-2 text-4xl md:text-5xl font-extrabold">Bursa Hasarlı / Kazalı / Pert Araç Alımı</h1>
          <p className="mt-4 text-lg text-white/90">Ücretsiz ekspertiz • Aynı gün noter • Anında nakit</p>
          <div className="mt-6 flex flex-wrap gap-3 justify-center">
            <a href={"tel:+90" + "05369298606"} className="rounded-xl bg-white text-teal-700 px-5 py-3 font-semibold shadow">Uzmanı Ara</a>
            <a href="https://wa.me/905369298606" className="rounded-xl px-5 py-3 font-semibold text-white shadow" style={{backgroundColor:"#25D366"}}>WhatsApp</a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
TSX

# ---------- Kocaeli ----------
cat > pages/kocaeli/index.tsx <<'TSX'
import Head from "next/head";
import Layout from "../../components/Layout";

export default function KocaeliPage() {
  const city = "Kocaeli";
  return (
    <Layout>
      <Head>
        <title>Kocaeli Hasarlı/Kazalı/Pert Araç Alan • Marmara PERT</title>
        <meta name="description" content="Kocaeli genelinde hasarlı, kazalı, pert ve motor arızalı araç alımı. Ücretsiz ekspertiz, aynı gün noter, anında nakit." />
        <link rel="canonical" href="https://yoursite.com/kocaeli" />
      </Head>

      <section className="py-16 bg-gradient-to-br from-teal-700 to-emerald-600 text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="uppercase tracking-widest/relaxed text-white/80">Marmara Bölgesi</p>
          <h1 className="mt-2 text-4xl md:text-5xl font-extrabold">Kocaeli Hasarlı / Kazalı / Pert Araç Alımı</h1>
          <p className="mt-4 text-lg text-white/90">Ücretsiz ekspertiz • Aynı gün noter • Anında nakit</p>
          <div className="mt-6 flex flex-wrap gap-3 justify-center">
            <a href={"tel:+90" + "05369298606"} className="rounded-xl bg-white text-teal-700 px-5 py-3 font-semibold shadow">Uzmanı Ara</a>
            <a href="https://wa.me/905369298606" className="rounded-xl px-5 py-3 font-semibold text-white shadow" style={{backgroundColor:"#25D366"}}>WhatsApp</a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
TSX

# ---------- Sakarya ----------
cat > pages/sakarya/index.tsx <<'TSX'
import Head from "next/head";
import Layout from "../../components/Layout";

export default function SakaryaPage() {
  const city = "Sakarya";
  return (
    <Layout>
      <Head>
        <title>Sakarya Hasarlı/Kazalı/Pert Araç Alan • Marmara PERT</title>
        <meta name="description" content="Sakarya genelinde hasarlı, kazalı, pert ve motor arızalı araç alımı. Ücretsiz ekspertiz, aynı gün noter, anında nakit." />
        <link rel="canonical" href="https://yoursite.com/sakarya" />
      </Head>

      <section className="py-16 bg-gradient-to-br from-teal-700 to-emerald-600 text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold">Sakarya Hasarlı / Kazalı / Pert Araç Alımı</h1>
          <p className="mt-4 text-lg text-white/90">Ücretsiz ekspertiz • Aynı gün noter • Anında nakit</p>
          <div className="mt-6 flex flex-wrap gap-3 justify-center">
            <a href={"tel:+90" + "05369298606"} className="rounded-xl bg-white text-teal-700 px-5 py-3 font-semibold shadow">Uzmanı Ara</a>
            <a href="https://wa.me/905369298606" className="rounded-xl px-5 py-3 font-semibold text-white shadow" style={{backgroundColor:"#25D366"}}>WhatsApp</a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
TSX

# ---------- Yalova ----------
cat > pages/yalova/index.tsx <<'TSX'
import Head from "next/head";
import Layout from "../../components/Layout";

export default function YalovaPage() {
  return (
    <Layout>
      <Head>
        <title>Yalova Hasarlı/Kazalı/Pert Araç Alan • Marmara PERT</title>
        <meta name="description" content="Yalova genelinde hasarlı, kazalı, pert ve motor arızalı araç alımı. Ücretsiz ekspertiz, aynı gün noter, anında nakit." />
        <link rel="canonical" href="https://yoursite.com/yalova" />
      </Head>
      <section className="py-16 bg-gradient-to-br from-teal-700 to-emerald-600 text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold">Yalova Hasarlı / Kazalı / Pert Araç Alımı</h1>
          <p className="mt-4 text-lg text-white/90">Ücretsiz ekspertiz • Aynı gün noter • Anında nakit</p>
          <div className="mt-6 flex flex-wrap gap-3 justify-center">
            <a href={"tel:+90" + "05369298606"} className="rounded-xl bg-white text-teal-700 px-5 py-3 font-semibold shadow">Uzmanı Ara</a>
            <a href="https://wa.me/905369298606" className="rounded-xl px-5 py-3 font-semibold text-white shadow" style={{backgroundColor:"#25D366"}}>WhatsApp</a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
TSX

# ---------- Balıkesir ----------
cat > pages/balikesir/index.tsx <<'TSX'
import Head from "next/head";
import Layout from "../../components/Layout";

export default function BalikesirPage() {
  return (
    <Layout>
      <Head>
        <title>Balıkesir Hasarlı/Kazalı/Pert Araç Alan • Marmara PERT</title>
        <meta name="description" content="Balıkesir genelinde hasarlı, kazalı, pert ve motor arızalı araç alımı. Ücretsiz ekspertiz, aynı gün noter, anında nakit." />
        <link rel="canonical" href="https://yoursite.com/balikesir" />
      </Head>
      <section className="py-16 bg-gradient-to-br from-teal-700 to-emerald-600 text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold">Balıkesir Hasarlı / Kazalı / Pert Araç Alımı</h1>
          <p className="mt-4 text-lg text-white/90">Ücretsiz ekspertiz • Aynı gün noter • Anında nakit</p>
          <div className="mt-6 flex flex-wrap gap-3 justify-center">
            <a href={"tel:+90" + "05369298606"} className="rounded-xl bg-white text-teal-700 px-5 py-3 font-semibold shadow">Uzmanı Ara</a>
            <a href="https://wa.me/905369298606" className="rounded-xl px-5 py-3 font-semibold text-white shadow" style={{backgroundColor:"#25D366"}}>WhatsApp</a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
TSX

# ---------- Çanakkale ----------
cat > pages/canakkale/index.tsx <<'TSX'
import Head from "next/head";
import Layout from "../../components/Layout";

export default function CanakkalePage() {
  return (
    <Layout>
      <Head>
        <title>Çanakkale Hasarlı/Kazalı/Pert Araç Alan • Marmara PERT</title>
        <meta name="description" content="Çanakkale genelinde hasarlı, kazalı, pert ve motor arızalı araç alımı. Ücretsiz ekspertiz, aynı gün noter, anında nakit." />
        <link rel="canonical" href="https://yoursite.com/canakkale" />
      </Head>
      <section className="py-16 bg-gradient-to-br from-teal-700 to-emerald-600 text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold">Çanakkale Hasarlı / Kazalı / Pert Araç Alımı</h1>
          <p className="mt-4 text-lg text-white/90">Ücretsiz ekspertiz • Aynı gün noter • Anında nakit</p>
          <div className="mt-6 flex flex-wrap gap-3 justify-center">
            <a href={"tel:+90" + "05369298606"} className="rounded-xl bg-white text-teal-700 px-5 py-3 font-semibold shadow">Uzmanı Ara</a>
            <a href="https://wa.me/905369298606" className="rounded-xl px-5 py-3 font-semibold text-white shadow" style={{backgroundColor:"#25D366"}}>WhatsApp</a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
TSX

# ---------- Tekirdağ (slug: tekirdag) ----------
cat > pages/tekirdag/index.tsx <<'TSX'
import Head from "next/head";
import Layout from "../../components/Layout";

export default function TekirdagPage() {
  return (
    <Layout>
      <Head>
        <title>Tekirdağ Hasarlı/Kazalı/Pert Araç Alan • Marmara PERT</title>
        <meta name="description" content="Tekirdağ genelinde hasarlı, kazalı, pert ve motor arızalı araç alımı. Ücretsiz ekspertiz, aynı gün noter, anında nakit." />
        <link rel="canonical" href="https://yoursite.com/tekirdag" />
      </Head>
      <section className="py-16 bg-gradient-to-br from-teal-700 to-emerald-600 text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold">Tekirdağ Hasarlı / Kazalı / Pert Araç Alımı</h1>
          <p className="mt-4 text-lg text-white/90">Ücretsiz ekspertiz • Aynı gün noter • Anında nakit</p>
          <div className="mt-6 flex flex-wrap gap-3 justify-center">
            <a href={"tel:+90" + "05369298606"} className="rounded-xl bg-white text-teal-700 px-5 py-3 font-semibold shadow">Uzmanı Ara</a>
            <a href="https://wa.me/905369298606" className="rounded-xl px-5 py-3 font-semibold text-white shadow" style={{backgroundColor:"#25D366"}}>WhatsApp</a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
TSX

# ---------- Edirne ----------
cat > pages/edirne/index.tsx <<'TSX'
import Head from "next/head";
import Layout from "../../components/Layout";

export default function EdirnePage() {
  return (
    <Layout>
      <Head>
        <title>Edirne Hasarlı/Kazalı/Pert Araç Alan • Marmara PERT</title>
        <meta name="description" content="Edirne genelinde hasarlı, kazalı, pert ve motor arızalı araç alımı. Ücretsiz ekspertiz, aynı gün noter, anında nakit." />
        <link rel="canonical" href="https://yoursite.com/edirne" />
      </Head>
      <section className="py-16 bg-gradient-to-br from-teal-700 to-emerald-600 text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold">Edirne Hasarlı / Kazalı / Pert Araç Alımı</h1>
          <p className="mt-4 text-lg text-white/90">Ücretsiz ekspertiz • Aynı gün noter • Anında nakit</p>
          <div className="mt-6 flex flex-wrap gap-3 justify-center">
            <a href={"tel:+90" + "05369298606"} className="rounded-xl bg-white text-teal-700 px-5 py-3 font-semibold shadow">Uzmanı Ara</a>
            <a href="https://wa.me/905369298606" className="rounded-xl px-5 py-3 font-semibold text-white shadow" style={{backgroundColor:"#25D366"}}>WhatsApp</a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
TSX

# ---------- Kırklareli (slug: kirklareli) ----------
cat > pages/kirklareli/index.tsx <<'TSX'
import Head from "next/head";
import Layout from "../../components/Layout";

export default function KirklareliPage() {
  return (
    <Layout>
      <Head>
        <title>Kırklareli Hasarlı/Kazalı/Pert Araç Alan • Marmara PERT</title>
        <meta name="description" content="Kırklareli genelinde hasarlı, kazalı, pert ve motor arızalı araç alımı. Ücretsiz ekspertiz, aynı gün noter, anında nakit." />
        <link rel="canonical" href="https://yoursite.com/kirklareli" />
      </Head>
      <section className="py-16 bg-gradient-to-br from-teal-700 to-emerald-600 text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold">Kırklareli Hasarlı / Kazalı / Pert Araç Alımı</h1>
          <p className="mt-4 text-lg text-white/90">Ücretsiz ekspertiz • Aynı gün noter • Anında nakit</p>
          <div className="mt-6 flex flex-wrap gap-3 justify-center">
            <a href={"tel:+90" + "05369298606"} className="rounded-xl bg-white text-teal-700 px-5 py-3 font-semibold shadow">Uzmanı Ara</a>
            <a href="https://wa.me/905369298606" className="rounded-xl px-5 py-3 font-semibold text-white shadow" style={{backgroundColor:"#25D366"}}>WhatsApp</a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
TSX

# ---------- Bilecik ----------
cat > pages/bilecik/index.tsx <<'TSX'
import Head from "next/head";
import Layout from "../../components/Layout";

export default function BilecikPage() {
  return (
    <Layout>
      <Head>
        <title>Bilecik Hasarlı/Kazalı/Pert Araç Alan • Marmara PERT</title>
        <meta name="description" content="Bilecik genelinde hasarlı, kazalı, pert ve motor arızalı araç alımı. Ücretsiz ekspertiz, aynı gün noter, anında nakit." />
        <link rel="canonical" href="https://yoursite.com/bilecik" />
      </Head>
      <section className="py-16 bg-gradient-to-br from-teal-700 to-emerald-600 text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold">Bilecik Hasarlı / Kazalı / Pert Araç Alımı</h1>
          <p className="mt-4 text-lg text-white/90">Ücretsiz ekspertiz • Aynı gün noter • Anında nakit</p>
          <div className="mt-6 flex flex-wrap gap-3 justify-center">
            <a href={"tel:+90" + "05369298606"} className="rounded-xl bg-white text-teal-700 px-5 py-3 font-semibold shadow">Uzmanı Ara</a>
            <a href="https://wa.me/905369298606" className="rounded-xl px-5 py-3 font-semibold text-white shadow" style={{backgroundColor:"#25D366"}}>WhatsApp</a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
TSX

echo "All city pages written."
