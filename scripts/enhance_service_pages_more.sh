#!/usr/bin/env bash
set -euo pipefail
write(){ mkdir -p "$(dirname "$1")"; cat > "$1"; }

# ------------------------------
# New shared components
# ------------------------------
write components/seo/JSONLD.tsx <<'TSX'
import Head from "next/head";
export default function JSONLD({ data }: { data: Record<string, any> }) {
  return (
    <Head>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
      />
    </Head>
  );
}
TSX

write components/service/ServiceBadges.tsx <<'TSX'
export default function ServiceBadges({ items }: { items: string[] }) {
  if (!items?.length) return null;
  return (
    <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
      {items.map((t) => (
        <span key={t} className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-sm text-white/90 backdrop-blur">
          {t}
        </span>
      ))}
    </div>
  );
}
TSX

write components/service/ServiceIssueGrid.tsx <<'TSX'
export default function ServiceIssueGrid({
  title,
  items,
}: {
  title: string;
  items: { h: string; points: string[] }[];
}) {
  return (
    <section className="bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-slate-900 text-center">{title}</h2>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((card) => (
            <div key={card.h} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition">
              <h3 className="text-lg font-semibold text-slate-900">{card.h}</h3>
              <ul className="mt-3 space-y-1 text-slate-600">
                {card.points.map((p) => (
                  <li key={p}>• {p}</li>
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

write components/service/ServiceCityCoverage.tsx <<'TSX'
import Link from "next/link";
export default function ServiceCityCoverage({
  title,
  cities,
}: {
  title: string;
  cities: { name: string; url: string; bullets: string[] }[];
}) {
  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-slate-900 text-center">{title}</h2>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {cities.map((c) => (
            <div key={c.name} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition">
              <h3 className="text-xl font-semibold text-slate-900">
                <Link href={c.url} className="hover:text-cyan-600">{c.name}</Link> Bölgesi
              </h3>
              <ul className="mt-3 space-y-1 text-slate-600">
                {c.bullets.map((b) => (
                  <li key={b}>• {b}</li>
                ))}
              </ul>
              <div className="mt-4 text-sm text-slate-500">Anahtar kelimeler: {c.name} araç alan, {c.name.toLowerCase()} hasarlı/kazalı araç alımı</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
TSX

write components/service/ServiceDocs.tsx <<'TSX'
export default function ServiceDocs({
  title = "Gerekli Belgeler",
  items,
  note,
}: {
  title?: string;
  items: string[];
  note?: string;
}) {
  return (
    <section className="bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-slate-900 text-center">{title}</h2>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((i) => (
            <div key={i} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">✅ {i}</div>
          ))}
        </div>
        {note && <p className="mt-6 text-center text-slate-600">{note}</p>}
      </div>
    </section>
  );
}
TSX

write components/service/ServicePricing.tsx <<'TSX'
export default function ServicePricing({
  title = "Fiyatı Belirleyen Faktörler",
  items,
}: {
  title?: string;
  items: string[];
}) {
  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-slate-900 text-center">{title}</h2>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((i) => (
            <div key={i} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">• {i}</div>
          ))}
        </div>
      </div>
    </section>
  );
}
TSX

write components/service/ServiceCompare.tsx <<'TSX'
export default function ServiceCompare({
  leftTitle = "Bireysel Satış",
  rightTitle = "Marmara PERT ile Satış",
  rows,
}: {
  leftTitle?: string;
  rightTitle?: string;
  rows: { label: string; left: string; right: string }[];
}) {
  return (
    <section className="bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-slate-900 text-center">Karşılaştırma</h2>
        <div className="mt-8 overflow-x-auto">
          <table className="min-w-full border border-slate-200 bg-white rounded-xl overflow-hidden">
            <thead className="bg-slate-100">
              <tr className="text-left">
                <th className="p-4 text-slate-700">Kriter</th>
                <th className="p-4 text-slate-700">{leftTitle}</th>
                <th className="p-4 text-slate-700">{rightTitle}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.label} className="border-t border-slate-200">
                  <td className="p-4 font-medium text-slate-900">{r.label}</td>
                  <td className="p-4 text-slate-600">{r.left}</td>
                  <td className="p-4 text-slate-900 font-semibold">{r.right}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
TSX

write components/service/ServiceTestimonialStrip.tsx <<'TSX'
export default function ServiceTestimonialStrip({
  items,
}: {
  items: { name: string; text: string; city?: string }[];
}) {
  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((t) => (
            <figure key={t.name} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-cyan-100 grid place-items-center font-bold text-cyan-700">
                  {t.name.split(" ").map(s=>s[0]).join("").slice(0,2)}
                </div>
                <figcaption>
                  <div className="font-semibold text-slate-900">{t.name}</div>
                  {t.city && <div className="text-sm text-slate-500">{t.city}</div>}
                </figcaption>
              </div>
              <blockquote className="mt-3 text-slate-700">“{t.text}”</blockquote>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
TSX

# ------------------------------
# Update the 4 service pages with richer, keyword-focused content
# ------------------------------

# Kazalı Araç
write pages/hizmetler/kazali-arac-alan/index.tsx <<'TSX'
import Head from "next/head";
import Layout from "../../../components/Layout";
import JSONLD from "../../../components/seo/JSONLD";
import ServiceHero from "../../../components/service/ServiceHero";
import ServiceHighlights from "../../../components/service/ServiceHighlights";
import ServiceIssueGrid from "../../../components/service/ServiceIssueGrid";
import ServicePricing from "../../../components/service/ServicePricing";
import ServiceDocs from "../../../components/service/ServiceDocs";
import ServiceCityCoverage from "../../../components/service/ServiceCityCoverage";
import ServiceCompare from "../../../components/service/ServiceCompare";
import ServiceTestimonialStrip from "../../../components/service/ServiceTestimonialStrip";
import ServiceProcess from "../../../components/service/ServiceProcess";
import ServiceFAQ from "../../../components/service/ServiceFAQ";
import ServiceCTA from "../../../components/service/ServiceCTA";

export default function KazaliArac() {
  const faq = [
    ["Kazalı araç fiyatını ne belirler?", "Marka/model, yılı-kilometre, hasarın boyutu, şasi durumu, tramer kaydı ve parça/işçilik maliyeti."],
    ["İstanbul’da kazalı araç alan var mı?", "Evet, İstanbul genelinde yerinde ekspertiz ve ücretsiz çekici ile kazalı araç alımı yapıyoruz."],
    ["Çalışmayan/kaza sonrası yürümeyen araç olur mu?", "Evet, çekici ile alıyoruz ve noter devrini aynı gün tamamlıyoruz."],
  ];

  return (
    <Layout>
      <Head>
        <title>Kazalı Araç Alan | İstanbul Bursa Kocaeli • Marmara PERT</title>
        <meta name="description" content="Kazalı araç alan uzman ekip: İstanbul, Bursa, Kocaeli. Ücretsiz ekspertiz, tramer kayıtlı/kaza yapmış araç alımı, aynı gün devir ve anında ödeme." />
        <link rel="canonical" href="https://yoursite.com/hizmetler/kazali-arac-alan" />
      </Head>

      <JSONLD
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          "name": "Kazalı Araç Alan",
          "provider": { "@type": "LocalBusiness", "name": "Marmara PERT" },
          "areaServed": ["İstanbul","Bursa","Kocaeli"],
          "description": "Kazalı araç alımı, tramer kayıtlı araç alan, ücretsiz çekici ve aynı gün devir.",
        }}
      />

      <ServiceHero
        title="Kazalı Araç Alan"
        subtitle="Tramer kayıtlı, kaza yapmış, yürür/yürümez kazalı araç alımında uzman ekip"
        tags={["İstanbul kazalı araç alan", "Bursa kazalı araç alan", "Kocaeli kazalı araç alan"]}
      />

      <ServiceHighlights
        items={[
          { icon: "🛠️", title: "Detaylı İnceleme", desc: "Şasi, kaporta, airbag ve mekanik aksam detaylı kontrol." },
          { icon: "⚡", title: "Hızlı Teklif", desc: "30 dakika içinde şeffaf ve adil teklif." },
          { icon: "🧾", title: "Aynı Gün Devir", desc: "Noter + sözleşme + ödeme aynı gün." },
        ]}
      />

      <ServiceIssueGrid
        title="Aldığımız Kazalı Araç Türleri"
        items={[
          { h: "Ağır/Orta Hasarlı", points: ["Airbag açılmış", "Şasi düzeltme", "Direk değişimi"] },
          { h: "Kaporta Hasarı", points: ["Ön/arka panel", "Kaput-tampon-far", "Çamurluk/kapı"] },
          { h: "Su/Dolu Hasarı", points: ["Elektrik tesisatı", "ECU/ABS/airbag beyin", "İç döşeme"] },
          { h: "Yürür/Yürümez", points: ["Çalışmayan araç", "Yol yardım çekici", "Servis çıkışı"] },
          { h: "Tramer Kayıtlı", points: ["Yüksek tramer", "Pertten dönen değil", "Ekspertiz raporlu"] },
          { h: "Filodan/Şirket", points: ["Filo dönüşü", "Rent a car", "Ticari araç"] },
        ]}
      />

      <ServicePricing
        items={[
          "Marka/Model/Yıl ve km",
          "Hasarın konumu ve onarım maliyeti",
          "Şasi düzeltme/airbag/elektrik hasarı",
          "Boya/değişen parçalar ve tramer tutarı",
          "Çalışır/yürümez olması",
          "Piyasa ve parça bulunurluğu",
        ]}
      />

      <ServiceDocs
        items={[
          "Ruhsat ve kimlik",
          "Anahtar(lar)",
          "Vekalet gerekiyorsa noter vekalet",
          "Şirket araçlarında imza sirküleri",
          "Varsa ekspertiz/servis raporu (opsiyonel)",
        ]}
        note="Eksik evrak varsa süreci birlikte tamamlıyoruz. Çekici tamamen ücretsizdir."
      />

      <ServiceCityCoverage
        title="Marmara Bölgesi Kazalı Araç Alımı"
        cities={[
          { name: "İstanbul", url: "/istanbul", bullets: ["Avrupa/Anadolu yakası", "Yerinde ekspertiz", "Aynı gün devir"] },
          { name: "Bursa", url: "/bursa", bullets: ["Osmangazi • Nilüfer • Yıldırım", "Ücretsiz çekici", "Hızlı teklif"] },
          { name: "Kocaeli", url: "/kocaeli", bullets: ["İzmit • Gebze • Kartepe", "Servis/otopark teslim", "Nakit ödeme"] },
        ]}
      />

      <ServiceCompare
        rows={[
          { label: "Süreç", left: "Alıcı arama, pazarlık, bekleme", right: "30 dk teklif, aynı gün devir" },
          { label: "Şeffaflık", left: "Eksper/ustayla tartışma", right: "Kalem kalem maliyet ve fiyat" },
          { label: "Ulaşım", left: "Çekici ücreti", right: "Ücretsiz çekici" },
          { label: "Ödeme", left: "Beklemeli", right: "Anında nakit/EFT" },
        ]}
      />

      <ServiceTestimonialStrip
        items={[
          { name: "Mert K.", city: "İstanbul", text: "2 airbag açılan aracımı 1 günde devrettim, ödeme hemen geldi." },
          { name: "Ayşe D.", city: "Bursa", text: "Trameri yüksekti, yine de adil fiyat verdiler." },
          { name: "Okan S.", city: "Kocaeli", text: "Çalışmayan aracı çekiciyle aldılar, süreç çok rahattı." },
        ]}
      />

      <ServiceProcess
        steps={[
          ["Ücretsiz İnceleme", "Aracınız yerinde/serviste incelenir."],
          ["Teklif", "Piyasa + onarım maliyetiyle adil teklif."],
          ["Ödeme", "Anında Nakit/EFT."],
          ["Devir", "Aynı gün noter ve teslim."],
        ]}
      />

      <ServiceFAQ faqs={faq} />
      <ServiceCTA />
    </Layout>
  );
}
TSX

# Hasarlı Araç
write pages/hizmetler/hasarli-arac-alan/index.tsx <<'TSX'
import Head from "next/head";
import Layout from "../../../components/Layout";
import JSONLD from "../../../components/seo/JSONLD";
import ServiceHero from "../../../components/service/ServiceHero";
import ServiceHighlights from "../../../components/service/ServiceHighlights";
import ServiceIssueGrid from "../../../components/service/ServiceIssueGrid";
import ServicePricing from "../../../components/service/ServicePricing";
import ServiceDocs from "../../../components/service/ServiceDocs";
import ServiceCityCoverage from "../../../components/service/ServiceCityCoverage";
import ServiceCompare from "../../../components/service/ServiceCompare";
import ServiceTestimonialStrip from "../../../components/service/ServiceTestimonialStrip";
import ServiceProcess from "../../../components/service/ServiceProcess";
import ServiceFAQ from "../../../components/service/ServiceFAQ";
import ServiceCTA from "../../../components/service/ServiceCTA";

export default function HasarliArac() {
  const faq = [
    ["Hasarlı araç alımı nasıl yapılır?", "Mekanik/kaporta ekspertizi sonrası şeffaf teklif verilir, noter devri aynı gün tamamlanır."],
    ["İstanbul hasarlı araç alan arıyorum; geliyor musunuz?", "Evet, İstanbul/Bursa/Kocaeli genelinde yerinde ekspertiz yapıyoruz."],
    ["Çekici ve ekspertiz ücretli mi?", "Hayır, tamamen ücretsizdir."],
  ];

  return (
    <Layout>
      <Head>
        <title>Hasarlı Araç Alan | Mekanik & Kaporta • Marmara PERT</title>
        <meta name="description" content="Hasarlı araç alan: motor arızalı, şanzıman arızalı, kaporta hasarlı araçlarınızı değerinde alıyoruz. İstanbul • Bursa • Kocaeli." />
        <link rel="canonical" href="https://yoursite.com/hizmetler/hasarli-arac-alan" />
      </Head>

      <JSONLD
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          "name": "Hasarlı Araç Alan",
          "provider": { "@type": "LocalBusiness", "name": "Marmara PERT" },
          "areaServed": ["İstanbul","Bursa","Kocaeli"],
          "description": "Mekanik/kaporta hasarlı araç alımı, ücretsiz ekspertiz ve çekici.",
        }}
      />

      <ServiceHero
        title="Hasarlı Araç Alan"
        subtitle="Mekanik, elektrik ve kaporta hasarlı araçlarda profesyonel alım"
        tags={["İstanbul hasarlı araç alan", "Bursa hasarlı araç alan", "Kocaeli hasarlı araç alan"]}
      />

      <ServiceHighlights
        items={[
          { icon: "🧰", title: "Mekanik Uzmanlığı", desc: "Motor, şanzıman, turbo, enjektör, ECU." },
          { icon: "🧾", title: "Şeffaf Fiyat", desc: "Tespit edilen hasar + parça/işçilik kalemleri ile fiyat." },
          { icon: "🚚", title: "Ücretsiz Çekici", desc: "Çalışmayan araçlar için çekici desteği." },
        ]}
      />

      <ServiceIssueGrid
        title="Aldığımız Hasar Türleri"
        items={[
          { h: "Mekanik", points: ["Motor performans kaybı", "Turbo/enjektör", "Şanzıman arızası"] },
          { h: "Elektrik/Elektronik", points: ["ECU/ABS/ESP", "Kablo tesisatı", "Arıza lambaları"] },
          { h: "Kaporta", points: ["Boyanan/değişen parçalar", "Çizik/ezik", "Çerçeve sorunları"] },
          { h: "Su/Dolu", points: ["Su baskını", "İç mekan/koltuk", "Elektrik kısa devre"] },
          { h: "Filodan", points: ["Filo/rent a car dönüşü", "Ticari kullanım", "Yüksek km"] },
          { h: "Yürür/Yürümez", points: ["Çalışmıyor", "Çekici ile alım", "Servis çıkışı"] },
        ]}
      />

      <ServicePricing
        items={[
          "Marka/Model/Yıl ve km",
          "Mekanik/elektrik hasarının boyutu",
          "Kaporta/boya ve değişen parça adedi",
          "Bakım geçmişi ve raporlar",
          "Çalışır/çalışmaz durumu",
          "Piyasa değeri ve parça temini",
        ]}
      />

      <ServiceDocs
        items={[
          "Ruhsat ve kimlik",
          "Anahtar(lar)",
          "Şirket araçları için imza sirküleri",
          "Varsa servis/ekspertiz raporu",
        ]}
        note="Evrak eksikse birlikte tamamlarız. Ekspertiz & çekici ücretsizdir."
      />

      <ServiceCityCoverage
        title="Marmara Bölgesi Hasarlı Araç Alımı"
        cities={[
          { name: "İstanbul", url: "/istanbul", bullets: ["Anadolu & Avrupa yakası", "Yerinde ekspertiz", "Aynı gün devir"] },
          { name: "Bursa", url: "/bursa", bullets: ["Osmangazi • Nilüfer • Yıldırım", "Ücretsiz çekici", "Hızlı teklif"] },
          { name: "Kocaeli", url: "/kocaeli", bullets: ["İzmit • Gebze • Derince", "Servis/otopark teslim", "Nakit ödeme"] },
        ]}
      />

      <ServiceCompare
        rows={[
          { label: "Zaman", left: "Uzun pazarlık, çok görüntüleme", right: "30 dk teklif" },
          { label: "Masraf", left: "Çekici/ekspertiz ücreti", right: "Ücretsiz" },
          { label: "Güvence", left: "Belirsiz ödeme", right: "Sözleşme + noter + anında ödeme" },
          { label: "Konfor", left: "Süreç takibi zor", right: "A'dan Z'ye yönetim" },
        ]}
      />

      <ServiceTestimonialStrip
        items={[
          { name: "Serkan A.", city: "İstanbul", text: "Şanzıman arızalı aracı en makul fiyata aldılar." },
          { name: "Büşra T.", city: "Bursa", text: "Ekspertiz ücretsizdi, devir aynı gün oldu." },
          { name: "Efe Y.", city: "Kocaeli", text: "Elektrik arızalı aracımı problemsiz devrettim." },
        ]}
      />

      <ServiceProcess
        steps={[
          ["Randevu", "Uygun saatte inceleme planlanır."],
          ["Değerleme", "Hasar + piyasa analizi ile fiyat."],
          ["Ödeme", "Anında Nakit/EFT."],
          ["Devir", "Noter + çekici ile teslim."],
        ]}
      />
      <ServiceFAQ faqs={faq} />
      <ServiceCTA />
    </Layout>
  );
}
TSX

# Pert Araç
write pages/hizmetler/pert-arac-alan/index.tsx <<'TSX'
import Head from "next/head";
import Layout from "../../../components/Layout";
import JSONLD from "../../../components/seo/JSONLD";
import ServiceHero from "../../../components/service/ServiceHero";
import ServiceHighlights from "../../../components/service/ServiceHighlights";
import ServiceIssueGrid from "../../../components/service/ServiceIssueGrid";
import ServicePricing from "../../../components/service/ServicePricing";
import ServiceDocs from "../../../components/service/ServiceDocs";
import ServiceCityCoverage from "../../../components/service/ServiceCityCoverage";
import ServiceCompare from "../../../components/service/ServiceCompare";
import ServiceTestimonialStrip from "../../../components/service/ServiceTestimonialStrip";
import ServiceProcess from "../../../components/service/ServiceProcess";
import ServiceFAQ from "../../../components/service/ServiceFAQ";
import ServiceCTA from "../../../components/service/ServiceCTA";

export default function PertArac() {
  const faq = [
    ["Pert araç nedir?", "Onarım maliyeti aracın değerine yaklaşan/aşan, sigorta tarafından pert-total olarak kaydedilen araçlardır."],
    ["Pert araç alımı nasıl yapılır?", "Evrak ve kayıt kontrolü sonrası değerleme yapar, aynı gün noter devri ve ödeme ile teslim alırız."],
    ["Çalışmayan pert araçları alıyor musunuz?", "Evet, çekici ile ücretsiz alıyoruz."],
  ];

  return (
    <Layout>
      <Head>
        <title>Pert Araç Alan | Sigorta Çıkması • Marmara PERT</title>
        <meta name="description" content="Pert araç alan, sigorta çıkması araç alımı: İstanbul • Bursa • Kocaeli. Evrak kontrolü, değerleme, aynı gün devir." />
        <link rel="canonical" href="https://yoursite.com/hizmetler/pert-arac-alan" />
      </Head>

      <JSONLD
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          "name": "Pert Araç Alan",
          "provider": { "@type": "LocalBusiness", "name": "Marmara PERT" },
          "areaServed": ["İstanbul","Bursa","Kocaeli"],
          "description": "Pert araç alımı, sigorta çıkması araç alan, ücretsiz çekici ve aynı gün devir.",
        }}
      />

      <ServiceHero
        title="Pert Araç Alan"
        subtitle="Pert kayıtlı / sigorta çıkması araçlarda profesyonel alım"
        tags={["İstanbul pert araç alan", "Bursa pert araç alan", "Kocaeli pert araç alan"]}
      />

      <ServiceHighlights
        items={[
          { icon: "⚖️", title: "Resmi Süreç Uygunluğu", desc: "Belgeler ve kayıtlar eksiksiz kontrol edilir." },
          { icon: "📊", title: "Piyasa Analizi", desc: "Parça değeri ve talep ile gerçekçi fiyat." },
          { icon: "🚛", title: "Çekici Desteği", desc: "Yürümeyen araçlar için ücretsiz çekici." },
        ]}
      />

      <ServiceIssueGrid
        title="Aldığımız Pert Araç Türleri"
        items={[
          { h: "Ağır Hasar", points: ["Şasi/iskelet", "Airbag/kemer", "Çoklu panel hasarı"] },
          { h: "Su/Sele Hasarı", points: ["Elektrik aksam", "ECU/ABS", "İç mekan"] },
          { h: "Yangın Hasarı", points: ["Lokal/kısmi", "İç döşeme", "Kablo tesisatı"] },
          { h: "Hırsızlık/Çalıntıdan Bulu.", points: ["Eksik parçalı", "Motor/şanzıman sökük", "İskelet sağlam"] },
          { h: "Filo/Ticari", points: ["Şirket/filo pert", "Rent a car", "Ticari araç"] },
          { h: "Çalışmayan", points: ["Servis park", "Otopark çıkış", "Çekici ile teslim"] },
        ]}
      />

      <ServicePricing
        items={[
          "Kayıt tipi (pert-total / ağır hasar)",
          "Hasar kalemleri ve onarım maliyeti",
          "Parça değerleri ve bulunurluk",
          "Aracın yaşı, km ve marka-model",
          "Belgelerin tamlığı",
        ]}
      />

      <ServiceDocs
        items={[
          "Ruhsat ve kimlik",
          "Pert/sigorta belgeleri",
          "Şirket araçları için imza sirküleri",
          "Anahtar(lar) ve varsa yedek",
        ]}
        note="Belgeler eksikse süreç birlikte planlanır. Noter ve çekici aynı gün."
      />

      <ServiceCityCoverage
        title="Marmara Bölgesi Pert Araç Alımı"
        cities={[
          { name: "İstanbul", url: "/istanbul", bullets: ["Tüm ilçeler", "Yerinde ekspertiz", "Aynı gün devir"] },
          { name: "Bursa", url: "/bursa", bullets: ["Merkez & ilçeler", "Ücretsiz çekici", "Hızlı teklif"] },
          { name: "Kocaeli", url: "/kocaeli", bullets: ["İzmit • Gebze", "Servis/otopark teslim", "Nakit ödeme"] },
        ]}
      />

      <ServiceCompare
        rows={[
          { label: "Süre", left: "Uzun bekleme", right: "Aynı gün" },
          { label: "Masraf", left: "Çekici/eksper maliyeti", right: "Ücretsiz" },
          { label: "Ödeme", left: "Belirsiz", right: "Anında Nakit/EFT" },
          { label: "Risk", left: "İptal/geri dönme riski", right: "Sözleşme + noter güvencesi" },
        ]}
      />

      <ServiceTestimonialStrip
        items={[
          { name: "Nihat B.", city: "İstanbul", text: "Pert kaydı netleştirildi, fiyatları makuldü." },
          { name: "Selin R.", city: "Bursa", text: "Sigorta çıkması aracı aynı gün devrettik." },
          { name: "Cem Y.", city: "Kocaeli", text: "Çekici ve evrak süreci sorunsuzdu." },
        ]}
      />

      <ServiceProcess
        steps={[
          ["Evrak Kontrolü", "Pert/sigorta kayıtları incelenir."],
          ["Değerleme", "Hasar ve piyasa verisi ile teklif."],
          ["Ödeme", "Anında Nakit/EFT."],
          ["Devir", "Noter devri + teslim."],
        ]}
      />
      <ServiceFAQ faqs={faq} />
      <ServiceCTA />
    </Layout>
  );
}
TSX

# Motor Arızalı Araç
write pages/hizmetler/motor-arali-arac-alan/index.tsx <<'TSX'
import Head from "next/head";
import Layout from "../../../components/Layout";
import JSONLD from "../../../components/seo/JSONLD";
import ServiceHero from "../../../components/service/ServiceHero";
import ServiceHighlights from "../../../components/service/ServiceHighlights";
import ServiceIssueGrid from "../../../components/service/ServiceIssueGrid";
import ServicePricing from "../../../components/service/ServicePricing";
import ServiceDocs from "../../../components/service/ServiceDocs";
import ServiceCityCoverage from "../../../components/service/ServiceCityCoverage";
import ServiceCompare from "../../../components/service/ServiceCompare";
import ServiceTestimonialStrip from "../../../components/service/ServiceTestimonialStrip";
import ServiceProcess from "../../../components/service/ServiceProcess";
import ServiceFAQ from "../../../components/service/ServiceFAQ";
import ServiceCTA from "../../../components/service/ServiceCTA";

export default function MotorArizaliArac() {
  const faq = [
    ["Motor arızalı araç alımı nasıl yapılır?", "Alt/üst motor, ECU ve yakıt sistemi incelenir, maliyet analizi ile teklif sunulur."],
    ["İstanbul motor arızalı araç alan?", "Evet, İstanbul, Bursa ve Kocaeli genelinde yerinde ekspertiz ve çekici sağlıyoruz."],
    ["Ağır arızalarda da alım var mı?", "Evet; blok çatlağı, kapak, piston/segman, krank vb. ağır arızalarda da alım yapıyoruz."],
  ];

  return (
    <Layout>
      <Head>
        <title>Motor Arızalı Araç Alan | İstanbul Bursa Kocaeli • Marmara PERT</title>
        <meta name="description" content="Motor arızalı araç alan: blok çatlağı, silindir kapak, piston/segman, turbo, enjektör, ECU arızalı araçlar. Ücretsiz ekspertiz ve hızlı teklif." />
        <link rel="canonical" href="https://yoursite.com/hizmetler/motor-arali-arac-alan" />
      </Head>

      <JSONLD
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          "name": "Motor Arızalı Araç Alan",
          "provider": { "@type": "LocalBusiness", "name": "Marmara PERT" },
          "areaServed": ["İstanbul","Bursa","Kocaeli"],
          "description": "Motor arızalı araç alımı: blok, silindir kapak, piston, turbo, enjektör, ECU arızaları.",
        }}
      />

      <ServiceHero
        title="Motor Arızalı Araç Alan"
        subtitle="Blok, kapak, piston/segman, turbo, enjektör, ECU arızalarında profesyonel alım"
        tags={["İstanbul motor arızalı araç alan", "Bursa motor arızalı araç alan", "Kocaeli motor arızalı araç alan"]}
      />

      <ServiceHighlights
        items={[
          { icon: "🔧", title: "Motor Uzmanlığı", desc: "Alt/üst motor ve elektronik yönetim sistemlerinde tecrübe." },
          { icon: "⏱️", title: "30 dk Teklif", desc: "Hızlı analiz, net fiyat." },
          { icon: "🧾", title: "Şeffaf Rapor", desc: "Parça ve işçilik kalemleri açıklanır." },
        ]}
      />

      <ServiceIssueGrid
        title="Aldığımız Motor Arıza Türleri"
        items={[
          { h: "Alt Motor", points: ["Blok çatlağı", "Krank yatak sarması", "Piston/segman aşınması"] },
          { h: "Üst Motor", points: ["Silindir kapağı çatlak/conta", "Valf/eksantrik hasarı", "Zincir/kayış kopması"] },
          { h: "Besleme & Turbo", points: ["Turbo arızası", "Enjektör/yakıt pompası", "EGR/DPF tıkanıklığı"] },
          { h: "Elektronik", points: ["ECU/immobilizer", "Sensör arızaları", "Kablo tesisatı"] },
          { h: "Soğutma/Yağlama", points: ["Su pompası", "Radyatör", "Yağ pompası/basınç"] },
          { h: "Yürür/Yürümez", points: ["Çalışmıyor", "Çekici ile alım", "Servis park çıkışı"] },
        ]}
      />

      <ServicePricing
        items={[
          "Arıza türü ve onarım maliyeti",
          "Araç yaşı, km ve marka-model",
          "Bakım geçmişi ve motor revizyon geçmişi",
          "Elektronik/elektrik hasarı",
          "Parça bulunurluğu",
        ]}
      />

      <ServiceDocs
        items={[
          "Ruhsat ve kimlik",
          "Anahtar(lar)",
          "Varsa servis arıza raporu",
          "Şirket araçları için imza sirküleri",
        ]}
        note="Ekspertiz & çekici ücretsiz; süreç aynı gün tamamlanır."
      />

      <ServiceCityCoverage
        title="Marmara Bölgesi Motor Arızalı Araç Alımı"
        cities={[
          { name: "İstanbul", url: "/istanbul", bullets: ["Anadolu/Avrupa yakası", "Yerinde tespit", "Aynı gün devir"] },
          { name: "Bursa", url: "/bursa", bullets: ["Osmangazi • Nilüfer • Yıldırım", "Ücretsiz çekici", "Hızlı ödeme"] },
          { name: "Kocaeli", url: "/kocaeli", bullets: ["İzmit • Gebze • Kartepe", "Servis/otopark teslim", "Nakit/EFT"] },
        ]}
      />

      <ServiceCompare
        rows={[
          { label: "Belirsizlik", left: "Usta/eksperle uzun süreç", right: "Net maliyet, net fiyat" },
          { label: "Taşıma", left: "Çekici masrafı", right: "Ücretsiz çekici" },
          { label: "Ödeme", left: "Beklemeli", right: "Anında Nakit/EFT" },
          { label: "Süre", left: "Günler", right: "Saatler" },
        ]}
      />

      <ServiceTestimonialStrip
        items={[
          { name: "Hakan P.", city: "İstanbul", text: "Blok çatlağı olan aracımı en kısa sürede devrettim." },
          { name: "Sevda M.", city: "Bursa", text: "Turbo + enjektör arızasında şeffaf fiyat sundular." },
          { name: "Kemal T.", city: "Kocaeli", text: "Elektronik arızalı aracı sorunsuz teslim aldılar." },
        ]}
      />

      <ServiceProcess
        steps={[
          ["Arıza Tespiti", "Yerinde/serviste bilgisayarlı kontrol."],
          ["Değerleme", "Onarım maliyeti + piyasa ile teklif."],
          ["Ödeme", "Anında Nakit/EFT."],
          ["Devir & Çekici", "Aynı gün noter + ücretsiz çekici."],
        ]}
      />
      <ServiceFAQ faqs={faq} />
      <ServiceCTA />
    </Layout>
  );
}
TSX

echo "✅ Enriched service pages with keyword-rich content and new components."
