#!/usr/bin/env bash
set -euo pipefail
write(){ mkdir -p "$(dirname "$1")"; cat > "$1"; }

# ========== Shared Service Components ==========
write components/service/ServiceHero.tsx <<'TSX'
import WhatsAppIcon from "../icons/WhatsApp";
import PhoneIcon from "../icons/Phone";

type Props = {
  title: string;
  subtitle?: string;
  tags?: string[];
};

export default function ServiceHero({ title, subtitle, tags = [] }: Props) {
  const PHONE = "0536 929 86 06";
  const WA = "https://wa.me/905369298606";

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-800">
      <div className="pointer-events-none absolute inset-0 opacity-25 [background:radial-gradient(700px_300px_at_15%_20%,#67e8f9_0%,transparent_60%),radial-gradient(600px_260px_at_85%_15%,#22d3ee_0%,transparent_60%)]" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white">{title}</h1>
        {subtitle && <p className="mt-3 text-lg text-slate-200">{subtitle}</p>}

        {!!tags.length && (
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            {tags.map((t) => (
              <span key={t} className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-sm text-white/90 backdrop-blur">
                {t}
              </span>
            ))}
          </div>
        )}

        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href={`tel:+90${PHONE.replace(/\D/g, "")}`}
            className="inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-base font-semibold text-slate-900 bg-cyan-400 hover:bg-cyan-300 transition shadow-lg shadow-cyan-500/20"
          >
            <PhoneIcon className="h-5 w-5" /> Uzmanı Ara
          </a>
          <a
            href={WA}
            className="inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-base font-semibold text-white bg-[#25D366] hover:bg-[#128C7E] transition shadow-lg"
          >
            <WhatsAppIcon className="h-5 w-5 text-white" /> WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
TSX

write components/service/ServiceHighlights.tsx <<'TSX'
type Item = { title: string; desc: string; icon?: string };
export default function ServiceHighlights({ items }: { items: Item[] }) {
  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-slate-900 text-center">Neden Biz?</h2>
        <p className="mt-2 text-slate-600 text-center">Şeffaf süreç, hızlı teklif, güvenli devir.</p>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((it) => (
            <div
              key={it.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md hover:border-cyan-200"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-50 text-2xl">{it.icon ?? "⭐"}</div>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">{it.title}</h3>
              <p className="mt-1 text-slate-600">{it.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
TSX

write components/service/ServiceProcess.tsx <<'TSX'
export default function ServiceProcess({ steps }: { steps: [string, string][] }) {
  return (
    <section className="bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-slate-900 text-center">Sürecimiz</h2>
        <div className="mt-10 relative grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
          {steps.map(([title, desc], i) => (
            <div key={title} className="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md">
              <div className="absolute -top-4 left-6 flex h-10 w-10 items-center justify-center rounded-full bg-cyan-500 text-white font-bold shadow-lg">
                {i + 1}
              </div>
              <h3 className="mt-3 text-lg font-semibold text-slate-900">{title}</h3>
              <p className="mt-1 text-slate-600">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
TSX

write components/service/ServiceFAQ.tsx <<'TSX'
export default function ServiceFAQ({ faqs }: { faqs: [string, string][] }) {
  return (
    <section className="bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-slate-900 text-center">Sıkça Sorulan Sorular</h2>
        <div className="mt-8 space-y-4">
          {faqs.map(([q, a]) => (
            <details key={q} className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm open:shadow-md transition">
              <summary className="marker:hidden flex cursor-pointer list-none items-center justify-between">
                <span className="text-lg font-semibold text-slate-900">{q}</span>
                <span className="ml-4 rounded-full bg-slate-100 px-2 py-0.5 text-slate-700 text-sm group-open:hidden">+</span>
                <span className="ml-4 rounded-full bg-slate-100 px-2 py-0.5 text-slate-700 text-sm hidden group-open:inline">−</span>
              </summary>
              <p className="mt-3 text-slate-600">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
TSX

write components/service/ServiceCTA.tsx <<'TSX'
import WhatsAppIcon from "../icons/WhatsApp";
import PhoneIcon from "../icons/Phone";

export default function ServiceCTA() {
  const PHONE = "0536 929 86 06";
  const WA = "https://wa.me/905369298606";

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-teal-800 via-cyan-800 to-slate-900">
      <div className="pointer-events-none absolute inset-0 opacity-30 [background:radial-gradient(600px_280px_at_20%_30%,#67e8f9_0%,transparent_60%),radial-gradient(520px_240px_at_80%_60%,#22d3ee_0%,transparent_60%)]" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 text-center">
        <h2 className="text-3xl font-bold text-white">Hemen Teklif Alın</h2>
        <p className="mt-2 text-lg text-slate-200">Yerinde ekspertiz + aynı gün devir + anında ödeme.</p>
        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          <a href={`tel:+90${PHONE.replace(/\D/g, "")}`} className="inline-flex items-center gap-2 rounded-xl px-6 py-3 text-base font-semibold text-slate-900 bg-cyan-400 hover:bg-cyan-300 transition shadow-lg shadow-cyan-500/20">
            <PhoneIcon className="h-5 w-5" /> Hemen Ara
          </a>
          <a href={WA} className="inline-flex items-center gap-2 rounded-xl px-6 py-3 text-base font-semibold text-white bg-[#25D366] hover:bg-[#128C7E] transition shadow-lg">
            <WhatsAppIcon className="h-5 w-5 text-white" /> WhatsApp: Teklif Al
          </a>
        </div>
      </div>
    </section>
  );
}
TSX

# ========== Pages: Hizmetler ==========
# Kazalı Araç
write pages/hizmetler/kazali-arac-alan/index.tsx <<'TSX'
import Head from "next/head";
import Layout from "../../../components/Layout";
import ServiceHero from "../../../components/service/ServiceHero";
import ServiceHighlights from "../../../components/service/ServiceHighlights";
import ServiceProcess from "../../../components/service/ServiceProcess";
import ServiceFAQ from "../../../components/service/ServiceFAQ";
import ServiceCTA from "../../../components/service/ServiceCTA";

export default function KazaliArac() {
  return (
    <Layout>
      <Head>
        <title>Kazalı Araç Alan | Hızlı Teklif • Marmara PERT</title>
        <meta name="description" content="Kazalı araç alımı: ücretsiz ekspertiz, yerinde değerlendirme, aynı gün devir ve anında ödeme." />
        <link rel="canonical" href="https://yoursite.com/hizmetler/kazali-arac-alan" />
      </Head>

      <ServiceHero
        title="Kazalı Araç Alan"
        subtitle="Ücretsiz ekspertiz + aynı gün devir + anında ödeme"
        tags={["Ücretsiz Çekici", "Yerinde Ekspertiz", "Şeffaf Fiyat"]}
      />

      <ServiceHighlights
        items={[
          { icon: "🛠️", title: "Detaylı İnceleme", desc: "Kaporta/şasi ve mekanik hasarlar profesyonelce incelenir." },
          { icon: "⚡", title: "Hızlı Teklif", desc: "30 dk içinde adil ve şeffaf teklif veriyoruz." },
          { icon: "🧾", title: "Noter İşlemleri", desc: "Devir ve resmi süreçler aynı gün tamamlanır." },
        ]}
      />

      <ServiceProcess
        steps={[
          ["Ücretsiz İnceleme", "Aracınızı yerinizde veya yerimizde inceliyoruz."],
          ["Hızlı Teklif", "Ayrıntılı değerlendirme sonucunda fiyat sunuyoruz."],
          ["Ödeme", "Anında Nakit/EFT ile ödüyoruz."],
          ["Aynı Gün Devir", "Noter + çekici ile aracı teslim alıyoruz."],
        ]}
      />

      <ServiceFAQ
        faqs={[
          ["Kazalı araçta fiyatı ne belirler?", "Marka/model, yıl-km, hasar boyutu, şasi durumu, piyasa fiyatları."],
          ["Çekici ücretsiz mi?", "Evet, anlaşma sonrası çekici tamamen ücretsizdir."],
          ["Evraklar neler?", "Ruhsat, kimlik; noter işlemlerini birlikte tamamlıyoruz."],
        ]}
      />

      <ServiceCTA />
    </Layout>
  );
}
TSX

# Hasarlı Araç
write pages/hizmetler/hasarli-arac-alan/index.tsx <<'TSX'
import Head from "next/head";
import Layout from "../../../components/Layout";
import ServiceHero from "../../../components/service/ServiceHero";
import ServiceHighlights from "../../../components/service/ServiceHighlights";
import ServiceProcess from "../../../components/service/ServiceProcess";
import ServiceFAQ from "../../../components/service/ServiceFAQ";
import ServiceCTA from "../../../components/service/ServiceCTA";

export default function HasarliArac() {
  return (
    <Layout>
      <Head>
        <title>Hasarlı Araç Alan | Değerinde Alım • Marmara PERT</title>
        <meta name="description" content="Mekanik veya kaporta hasarlı araçlarınızı değerinde alıyoruz. Ücretsiz ekspertiz ve hızlı teklif." />
        <link rel="canonical" href="https://yoursite.com/hizmetler/hasarli-arac-alan" />
      </Head>

      <ServiceHero
        title="Hasarlı Araç Alan"
        subtitle="Mekanik/kaporta hasarlı araçlar için değerinde alım"
        tags={["Mekanik & Kaporta", "Hızlı Teklif", "Aynı Gün Devir"]}
      />

      <ServiceHighlights
        items={[
          { icon: "🧰", title: "Mekanik Uzmanlığı", desc: "Motor, şanzıman, elektrik aksamı uzman kontrolünde." },
          { icon: "🧾", title: "Şeffaf Süreç", desc: "Ekspertiz notları ve fiyatlandırma kalemleri net." },
          { icon: "🚚", title: "Ücretsiz Çekici", desc: "Tüm Marmara’da aracınızı çekiyoruz." },
        ]}
      />

      <ServiceProcess
        steps={[
          ["Randevu/İnceleme", "Uygun zamanda ücretsiz inceleme yapılır."],
          ["Teklif & Anlaşma", "Piyasa koşullarına göre adil teklif sunulur."],
          ["Ödeme", "Anında nakit/EFT ile ödeme yapılır."],
          ["Devir & Teslim", "Noter ve çekici ile aynı gün tamamlanır."],
        ]}
      />

      <ServiceFAQ
        faqs={[
          ["Hasarlı araçta marka-model önemli mi?", "Evet, parça/işçilik maliyetleri fiyatı etkiler."],
          ["Ekspertiz nerede yapılır?", "Yerinizde veya servis noktamızda."],
          ["Ödeme nasıl?", "Anında nakit/EFT, sözleşme ve noter eşliğinde."],
        ]}
      />

      <ServiceCTA />
    </Layout>
  );
}
TSX

# Pert Araç
write pages/hizmetler/pert-arac-alan/index.tsx <<'TSX'
import Head from "next/head";
import Layout from "../../../components/Layout";
import ServiceHero from "../../../components/service/ServiceHero";
import ServiceHighlights from "../../../components/service/ServiceHighlights";
import ServiceProcess from "../../../components/service/ServiceProcess";
import ServiceFAQ from "../../../components/service/ServiceFAQ";
import ServiceCTA from "../../../components/service/ServiceCTA";

export default function PertArac() {
  return (
    <Layout>
      <Head>
        <title>Pert Araç Alan | Sigorta Çıkması • Marmara PERT</title>
        <meta name="description" content="Pert kayıtlı araçlarınızı hızlı ve güvenli şekilde alıyoruz. Sigorta çıkması/pert araçlarda profesyonel süreç." />
        <link rel="canonical" href="https://yoursite.com/hizmetler/pert-arac-alan" />
      </Head>

      <ServiceHero
        title="Pert Araç Alan"
        subtitle="Pert kayıtlı & sigorta çıkması araçlarda profesyonel alım"
        tags={["Resmi Süreç", "Piyasa Uyumlu Teklif", "Aynı Gün Devir"]}
      />

      <ServiceHighlights
        items={[
          { icon: "⚖️", title: "Resmi Uyum", desc: "Noter, vergi, evrak süreçleri eksiksiz yönetilir." },
          { icon: "📊", title: "Piyasa Analizi", desc: "Güncel piyasa ve parça değeri ile adil fiyat." },
          { icon: "🚛", title: "Çekici Desteği", desc: "Çalışmaz durumdaki araçlar için ücretsiz çekici." },
        ]}
      />

      <ServiceProcess
        steps={[
          ["Evrak Kontrol", "Pert kayıt ve sigorta belgeleri incelenir."],
          ["Değerleme", "Hasar/şasi durumu ve piyasa verileri ile fiyat."],
          ["Ödeme", "Anında nakit/EFT ile ödeme."],
          ["Devir", "Noter ve teslim aynı gün sağlanır."],
        ]}
      />

      <ServiceFAQ
        faqs={[
          ["Pert araçta hangi evraklar gerekir?", "Ruhsat, kimlik; sigorta/pert belgeleri varsa süreç hızlanır."],
          ["Çalışmayan araçları alıyor musunuz?", "Evet, ücretsiz çekici ile alıyoruz."],
          ["Fiyatlandırma nasıl yapılır?", "Şasi/hasar, parça ve piyasa değerleri dikkate alınır."],
        ]}
      />

      <ServiceCTA />
    </Layout>
  );
}
TSX

# Motor Arızalı Araç
write pages/hizmetler/motor-arali-arac-alan/index.tsx <<'TSX'
import Head from "next/head";
import Layout from "../../../components/Layout";
import ServiceHero from "../../../components/service/ServiceHero";
import ServiceHighlights from "../../../components/service/ServiceHighlights";
import ServiceProcess from "../../../components/service/ServiceProcess";
import ServiceFAQ from "../../../components/service/ServiceFAQ";
import ServiceCTA from "../../../components/service/ServiceCTA";

export default function MotorArizaliArac() {
  return (
    <Layout>
      <Head>
        <title>Motor Arızalı Araç Alan | Ücretsiz Ekspertiz • Marmara PERT</title>
        <meta name="description" content="Motor arızalı araçlarda ücretsiz ekspertiz ve hızlı teklif. Blok, kapak, piston, ECU arızaları dahil." />
        <link rel="canonical" href="https://yoursite.com/hizmetler/motor-arali-arac-alan" />
      </Head>

      <ServiceHero
        title="Motor Arızalı Araç Alan"
        subtitle="Blok, silindir kapağı, piston/segman, ECU arızalarında alım"
        tags={["Ücretsiz Ekspertiz", "Hızlı Ödeme", "Ücretsiz Çekici"]}
      />

      <ServiceHighlights
        items={[
          { icon: "🔧", title: "Motor Uzmanlığı", desc: "Alt/üst motor, ECU ve yakıt sistemi uzman değerlendirmesi." },
          { icon: "⏱️", title: "30 dk Teklif", desc: "Detaylı inceleme sonrası hızlı teklif." },
          { icon: "🧾", title: "Şeffaf Rapor", desc: "Tespit edilen arızalar ve maliyetler net şekilde paylaşılır." },
        ]}
      />

      <ServiceProcess
        steps={[
          ["Arıza Tespiti", "Yerinde/serviste bilgisayarlı kontrol."],
          ["Değerleme", "Arıza boyutu + onarım maliyeti ile adil fiyat."],
          ["Ödeme", "Anında nakit/EFT ödeme."],
          ["Devir & Çekici", "Aynı gün noter ve ücretsiz çekici."],
        ]}
      />

      <ServiceFAQ
        faqs={[
          ["Ağır motor arızalarını alıyor musunuz?", "Evet, blok/kapak/piston gibi büyük arızalarda da alım yapıyoruz."],
          ["Ekspertiz ücreti var mı?", "Hayır, tamamen ücretsizdir."],
          ["Ne kadar sürede sonuçlanır?", "Randevu sonrası çoğu araç aynı gün içinde tamamlanır."],
        ]}
      />

      <ServiceCTA />
    </Layout>
  );
}
TSX

echo "✅ Hizmetler components and pages updated."
