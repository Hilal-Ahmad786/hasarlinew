set -e

mkdir -p components/service

# --- Shared components for service pages ---

cat > components/service/ServicePitch.tsx <<'TSX'
import { FaHandshake, FaMoneyBillWave, FaTruck, FaClipboardCheck } from "react-icons/fa";

export default function ServicePitch() {
  const items = [
    { icon: <FaClipboardCheck />, title: "Yerinde Ekspertiz", desc: "30 dk içinde kapsamlı değerlendirme, adil fiyat." },
    { icon: <FaMoneyBillWave />, title: "Anında Ödeme", desc: "Nakit veya EFT, noter sonrası beklemeden." },
    { icon: <FaTruck />, title: "Ücretsiz Çekici", desc: "Yürümeyen araçlarda dahi adresinizden teslim." },
    { icon: <FaHandshake />, title: "Güvenli Süreç", desc: "Noter, sözleşme ve faturalı, %100 şeffaf." },
  ];

  return (
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 text-center">
          Neden Bizimle Satmalısınız?
        </h2>
        <p className="mt-3 text-slate-600 text-center max-w-3xl mx-auto">
          Marmara bölgesinde uzman ekip, hızlı teklif ve güvenli devir. Zaman kaybetmeyin, aracınızı değerinde satın.
        </p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it) => (
            <div key={it.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition">
              <div className="h-11 w-11 rounded-xl bg-slate-900/90 text-white flex items-center justify-center text-xl">
                {it.icon}
              </div>
              <h3 className="mt-4 font-semibold text-lg text-slate-900">{it.title}</h3>
              <p className="mt-2 text-slate-600">{it.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
TSX

cat > components/service/ServiceIssuesGrid.tsx <<'TSX'
type Issue = { title: string; points: string[] };

export default function ServiceIssuesGrid({ issues }: { issues: Issue[] }) {
  return (
    <section className="bg-slate-50 py-16">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 text-center">
          Sık Alım Yaptığımız Durumlar
        </h2>
        <p className="mt-3 text-slate-600 text-center max-w-3xl mx-auto">
          Aşağıdaki başlıklarda aracınızı hızlıca değerlendirir ve teklif sunarız.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {issues.map((box) => (
            <div key={box.title} className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
              <h3 className="font-semibold text-lg text-slate-900">{box.title}</h3>
              <ul className="mt-3 space-y-2 text-slate-600">
                {box.points.map((p, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="mt-2 inline-block h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
TSX

cat > components/service/ServiceProcess.tsx <<'TSX'
import { FaCamera, FaFileSignature, FaMoneyCheckAlt, FaTruck } from "react-icons/fa";

export default function ServiceProcess() {
  const steps = [
    { icon: <FaCamera />, title: "Hızlı İnceleme", desc: "Yerinde ekspertiz ve foto/videolu kayıt." },
    { icon: <FaMoneyCheckAlt />, title: "Adil Teklif", desc: "Piyasa verilerine dayalı şeffaf fiyat." },
    { icon: <FaFileSignature />, title: "Noter Devir", desc: "Sözleşme + fatura ile güvenli işlem." },
    { icon: <FaTruck />, title: "Teslim & Ödeme", desc: "Ücretsiz çekici, anında nakit/EFT." },
  ];

  return (
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 text-center">
          Adım Adım Alım Süreci
        </h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <div key={s.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <div className="h-11 w-11 rounded-xl bg-cyan-500 text-white flex items-center justify-center text-xl">
                {s.icon}
              </div>
              <h3 className="mt-4 font-semibold text-lg text-slate-900">{s.title}</h3>
              <p className="mt-2 text-slate-600">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
TSX

cat > components/service/ServiceTrustBar.tsx <<'TSX'
export default function ServiceTrustBar() {
  const logos = ["sigorta-1","sigorta-2","sigorta-3","sigorta-4","sigorta-5"];
  return (
    <section className="bg-slate-900 py-10">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex items-center justify-center flex-wrap gap-6 opacity-80">
          {logos.map((l)=>(
            <div key={l} className="h-10 w-28 rounded bg-white/10 ring-1 ring-white/10" />
          ))}
        </div>
      </div>
    </section>
  );
}
TSX

cat > components/service/ServiceTestimonials.tsx <<'TSX'
export default function ServiceTestimonials() {
  const items = [
    { name: "E. Kılıç", text: "Yerinde inceleme sonrası aynı gün devir yaptık. Ödeme anında geldi.", city: "İstanbul" },
    { name: "S. Aydın", text: "Kazalı araç için adil teklif aldım. Çekici ve evraklarda hiç uğraşmadım.", city: "Bursa" },
  ];
  return (
    <section className="bg-slate-50 py-16">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 text-center">Müşteri Yorumları</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {items.map((t)=>(
            <div key={t.name} className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
              <p className="text-slate-700">“{t.text}”</p>
              <div className="mt-4 text-sm text-slate-500">{t.name} • {t.city}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
TSX

cat > components/service/ServiceFAQ.tsx <<'TSX'
type QA = { q: string; a: string };
export default function ServiceFAQ({ items }: { items: QA[] }) {
  return (
    <section className="bg-white py-16">
      <div className="max-w-4xl mx-auto px-4 md:px-6">
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 text-center">Sık Sorulan Sorular</h2>
        <div className="mt-8 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-slate-50">
          {items.map((qa) => (
            <details key={qa.q} className="group p-5">
              <summary className="cursor-pointer list-none font-semibold text-slate-900 flex items-center justify-between">
                {qa.q}
                <span className="ml-3 text-slate-400 group-open:rotate-180 transition">▾</span>
              </summary>
              <p className="mt-3 text-slate-700">{qa.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
TSX

cat > components/service/ServiceCoverageStrip.tsx <<'TSX'
export default function ServiceCoverageStrip() {
  const cities = ["İstanbul","Bursa","Kocaeli","Sakarya","Yalova","Tekirdağ","Edirne","Kırklareli","Balıkesir","Bilecik","Çanakkale"];
  return (
    <section className="bg-slate-900 py-10">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <h3 className="text-white/90 font-semibold">Hizmet Bölgeleri</h3>
        <div className="mt-4 flex flex-wrap gap-2">
          {cities.map((c)=>(
            <span key={c} className="text-white/90 rounded-full bg-white/10 ring-1 ring-white/15 px-3 py-1.5 text-sm">
              {c}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
TSX

cat > components/service/ServiceCTA.tsx <<'TSX'
import { FaWhatsapp, FaPhoneAlt } from "react-icons/fa";

export default function ServiceCTA() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 to-slate-800 py-16">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.08)_0%,transparent_60%)]" />
      <div className="relative max-w-7xl mx-auto px-4 md:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
          Aracınızı Bugün Değerlendirelim
        </h2>
        <p className="mt-3 text-white/85">30 dk içinde teklif • Ücretsiz çekici • Aynı gün devir</p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <a href="tel:+905369298606" className="inline-flex items-center gap-2 rounded-xl bg-white text-slate-900 px-5 py-3 font-semibold shadow hover:opacity-95">
            <FaPhoneAlt className="h-4 w-4" /> Uzmanı Ara
          </a>
          <a href="https://wa.me/905369298606" className="inline-flex items-center gap-2 rounded-xl px-5 py-3 font-semibold text-white shadow hover:opacity-95" style={{backgroundColor:"#25D366"}}>
            <FaWhatsapp className="h-5 w-5" /> WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
TSX

# --- Update each Hizmet page to render all sections under the hero ---

cat > pages/hizmetler/kazali-arac-alan/index.tsx <<'TSX'
import Head from "next/head";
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
    { title: "İç / Dış Donanım", points: ["Tramer kayıtlı hasarlar", "Flood / sel etkisi", "Tavan-sütun hasarı"] },
  ];
  const faq = [
    { q: "Kazalı aracım çekiciyle alınır mı?", a: "Evet, Marmara genelinde çekici ücretsizdir." },
    { q: "Ödeme nasıl yapılır?", a: "Noter devrinden hemen sonra nakit veya EFT." },
  ];
  return (
    <Layout>
      <Head>
        <title>Kazalı Araç Alan • Marmara PERT</title>
        <meta name="description" content="Kazalı araç alımında ücretsiz ekspertiz, aynı gün noter devri ve anında ödeme. Tüm Marmara'da çekici desteği." />
        <link rel="canonical" href="https://yoursite.com/hizmetler/kazali-arac-alan" />
      </Head>

      <ServiceHero
        service="Kazalı Araç Alan"
        gradientFrom="from-sky-900"
        gradientTo="to-cyan-700"
        tags={["Kapsamlı Değerlendirme","Aynı Gün Devir","Ücretsiz Çekici"]}
      />
      <ServicePitch />
      <ServiceIssuesGrid issues={issues} />
      <ServiceProcess />
      <ServiceTrustBar />
      <ServiceTestimonials />
      <ServiceFAQ items={faq} />
      <ServiceCoverageStrip />
      <ServiceCTA />
    </Layout>
  );
}
TSX

cat > pages/hizmetler/hasarli-arac-alan/index.tsx <<'TSX'
import Head from "next/head";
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
    { title: "Dış Hasar", points: ["Kaput/Çamurluk", "Ön-Arka panel", "Kafa-kuyruk değişimleri"] },
    { title: "Şasi & Güvenlik", points: ["Şasi düzeltme", "Airbag açmış", "ABS/ESP uyarıları"] },
    { title: "Elektrik-Mekanik", points: ["Beyin/elektronik", "Şanzıman/vites", "Motor performans düşüklüğü"] },
  ];
  const faq = [
    { q: "Ekspertiz ücreti var mı?", a: "Hayır, tamamen ücretsizdir." },
    { q: "Fiyatı ne belirler?", a: "Marka, model, yıl, hasarın boyutu ve piyasa verileri." },
  ];
  return (
    <Layout>
      <Head>
        <title>Hasarlı Araç Alan • Marmara PERT</title>
        <meta name="description" content="Hasarlı araç alımında doğru fiyat, anında nakit/EFT ve ücretsiz çekici. Noter, sözleşme ve fatura ile güvenli süreç." />
        <link rel="canonical" href="https://yoursite.com/hizmetler/hasarli-arac-alan" />
      </Head>

      <ServiceHero
        service="Hasarlı Araç Alan"
        description="Şasi, kaporta, mekanik fark etmez — adil teklif."
        gradientFrom="from-teal-900"
        gradientTo="to-emerald-700"
        tags={["Ekspertiz Yerinde","Anında Ödeme","7/24 Destek"]}
      />
      <ServicePitch />
      <ServiceIssuesGrid issues={issues} />
      <ServiceProcess />
      <ServiceTrustBar />
      <ServiceTestimonials />
      <ServiceFAQ items={faq} />
      <ServiceCoverageStrip />
      <ServiceCTA />
    </Layout>
  );
}
TSX

cat > pages/hizmetler/pert-arac-alan/index.tsx <<'TSX'
import Head from "next/head";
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
    { title: "Mekanik - Elektrik", points: ["Akü/alternatör", "Beyin/immobilizer", "Enjeksiyon/ateşleme"] },
    { title: "Karoser", points: ["Panel değişimi", "Tavan/sütun hasarı", "Şase düzeltme"] },
  ];
  const faq = [
    { q: "Pert araçlarda ödeme nasıl?", a: "Devir sonrası nakit/EFT; çekici ücretsiz." },
    { q: "Eksik evrak sorun olur mu?", a: "Çoğu durumda rehberlik ederek çözüyoruz." },
  ];
  return (
    <Layout>
      <Head>
        <title>Pert Araç Alan • Marmara PERT</title>
        <meta name="description" content="Pert kayıtlı araç alımında hızlı teklif ve nakit ödeme. Tüm Marmara’da ücretsiz çekici." />
        <link rel="canonical" href="https://yoursite.com/hizmetler/pert-arac-alan" />
      </Head>

      <ServiceHero
        service="Pert Araç Alan"
        description="Pert kayıtlı araçlarınızı değerinde alıyoruz."
        gradientFrom="from-indigo-900"
        gradientTo="to-violet-700"
        tags={["Pert Kayıt Uyumlu","Hızlı Evrak","Güvenli Ödeme"]}
      />
      <ServicePitch />
      <ServiceIssuesGrid issues={issues} />
      <ServiceProcess />
      <ServiceTrustBar />
      <ServiceTestimonials />
      <ServiceFAQ items={faq} />
      <ServiceCoverageStrip />
      <ServiceCTA />
    </Layout>
  );
}
TSX

cat > pages/hizmetler/motor-arali-arac-alan/index.tsx <<'TSX'
import Head from "next/head";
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
    { q: "Çalışmayan araç olur mu?", a: "Evet, çekiciyle alıyoruz ve ücretsizdir." },
    { q: "Motor masrafını kim üstlenir?", a: "Alım sonrası tüm maliyet bize aittir." },
  ];
  return (
    <Layout>
      <Head>
        <title>Motor Arızalı Araç Alan • Marmara PERT</title>
        <meta name="description" content="Motor arızalı / mekanik problemli araçlar için yerinde ekspertiz, hızlı teklif ve anında ödeme." />
        <link rel="canonical" href="https://yoursite.com/hizmetler/motor-arali-arac-alan" />
      </Head>

      <ServiceHero
        service="Motor Arızalı Araç Alan"
        description="Blok, piston, kapak — tüm motor arızalarında adil değerlendirme."
        gradientFrom="from-amber-900"
        gradientTo="to-orange-700"
        tags={["Çekici Ücretsiz","30 dk Teklif","Aynı Gün Devir"]}
      />
      <ServicePitch />
      <ServiceIssuesGrid issues={issues} />
      <ServiceProcess />
      <ServiceTrustBar />
      <ServiceTestimonials />
      <ServiceFAQ items={faq} />
      <ServiceCoverageStrip />
      <ServiceCTA />
    </Layout>
  );
}
TSX

cat > pages/hizmetler/hurda-arac-alan/index.tsx <<'TSX'
import Head from "next/head";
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
    { q: "Söküm belgesi gerekiyor mu?", a: "Duruma göre yönlendiriyoruz; işlemleri birlikte yürütüyoruz." },
    { q: "Ödeme zamanı?", a: "Devir sonrası anında nakit/EFT." },
  ];
  return (
    <Layout>
      <Head>
        <title>Hurda Araç Alan • Marmara PERT</title>
        <meta name="description" content="Yürümeyen veya ağır hasarlı hurda araçlarınızı çekiciyle alıyor, anında ödeme yapıyoruz. Evrak ve söküm süreçlerinde destek." />
        <link rel="canonical" href="https://yoursite.com/hizmetler/hurda-arac-alan" />
      </Head>

      <ServiceHero
        service="Hurda Araç Alan"
        description="Hurda/söküm araçlarda yerinde alım ve hızlı ödeme."
        gradientFrom="from-slate-900"
        gradientTo="to-zinc-700"
        tags={["Ücretsiz Çekici","Söküm & Evrak Desteği","Hızlı Ödeme"]}
      />
      <ServicePitch />
      <ServiceIssuesGrid issues={issues} />
      <ServiceProcess />
      <ServiceTrustBar />
      <ServiceTestimonials />
      <ServiceFAQ items={faq} />
      <ServiceCoverageStrip />
      <ServiceCTA />
    </Layout>
  );
}
TSX

echo "✅ Service sections wired into all Hizmet pages."
