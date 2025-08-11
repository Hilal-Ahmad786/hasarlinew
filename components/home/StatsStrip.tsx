export default function StatsStrip() {
  const stats = [
    ["+12 yıl", "Sektör Deneyimi"],
    ["48 dk", "Ortalama Teklif Süresi"],
    ["%96", "Memnuniyet"],
    ["7/24", "Destek & Çekici"],
  ];
  return (
    <section className="bg-gradient-to-b from-slate-900 to-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-2 sm:grid-cols-4 gap-4">
        {stats.map(([big, small]) => (
          <div
            key={small}
            className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center shadow-[0_0_0_1px_rgba(255,255,255,.03)] backdrop-blur transition hover:border-cyan-300/30"
          >
            <div className="text-2xl font-extrabold text-white">{big}</div>
            <div className="text-slate-300">{small}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
