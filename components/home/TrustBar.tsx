export default function TrustBar() {
  const items = [
    ["4.9/5", "Google Yorum"],
    ["10k+", "Araç Değerlendirme"],
    ["7/24", "Destek"],
    ["%100", "Şeffaf Fiyat"],
  ];
  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {items.map(([big, small]) => (
            <div
              key={small}
              className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm transition hover:shadow-md hover:border-cyan-200"
            >
              <div className="text-2xl font-extrabold text-slate-900">{big}</div>
              <div className="text-slate-500">{small}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
