// components/home/CoverageCities.tsx
import Link from "next/link";

export default function CoverageCities() {
  const cities = [
    ["İstanbul", "/istanbul", "İlçelerin tamamında yerinde ekspertiz + çekici."],
    ["Bursa", "/bursa", "Osmangazi, Nilüfer, Yıldırım ve tüm ilçeler."],
    ["Kocaeli", "/kocaeli", "İzmit, Gebze ve çevresi, aynı gün devir."],
  ];
  return (
    <section className="section">
      <div className="container">
        <h2 className="mb-8 text-center text-3xl font-bold">Hizmet Verdiğimiz Bölgeler</h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {cities.map(([name, href, desc]) => (
            <Link key={href} href={href} className="card hover:no-underline">
              <h3 className="text-lg font-semibold text-brand-700">{name}</h3>
              <p className="mt-2 text-slate-600">{desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
