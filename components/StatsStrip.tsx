// components/home/StatsStrip.tsx
export default function StatsStrip() {
    const stats = [
      ["+12 yıl", "Sektör Deneyimi"],
      ["48 dk", "Ortalama Teklif Süresi"],
      ["%96", "Memnuniyet"],
      ["7/24", "Destek & Çekici"],
    ];
    return (
      <section className="py-12 bg-white">
        <div className="container grid grid-cols-2 gap-4 text-center sm:grid-cols-4">
          {stats.map(([big, small]) => (
            <div key={small} className="card py-6">
              <div className="text-2xl font-extrabold text-brand-700">{big}</div>
              <div className="text-slate-600">{small}</div>
            </div>
          ))}
        </div>
      </section>
    );
  }
  