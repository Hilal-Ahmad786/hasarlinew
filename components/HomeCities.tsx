import Link from "next/link";

export default function HomeCities() {
  const cities = [
    ["İstanbul", "/istanbul"],
    ["Bursa", "/bursa"],
    ["Kocaeli", "/kocaeli"],
  ];

  return (
    <section className="section">
      <div className="container">
        <h2 className="mb-8 text-center text-3xl font-bold">Hizmet Verdiğimiz Bölgeler</h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {cities.map(([name, href]) => (
            <Link key={href} href={href} className="card hover:no-underline">
              <h3 className="text-lg font-semibold text-brand-700">{name}</h3>
              <p className="text-slate-600 mt-2">İl ve ilçelerin tamamında yerinde ekspertiz + ücretsiz çekici.</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
