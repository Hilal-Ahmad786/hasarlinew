// components/home/TrustBar.tsx
export default function TrustBar() {
    const items = [
      ["4.9/5", "Google Yorum"],
      ["10k+", "Araç Değerlendirme"],
      ["7/24", "Destek"],
      ["%100", "Şeffaf Fiyat"],
    ];
    return (
      <section className="py-8 bg-white">
        <div className="container grid grid-cols-2 gap-4 text-center sm:grid-cols-4">
          {items.map(([big, small]) => (
            <div key={small} className="card py-6">
              <div className="text-2xl font-extrabold text-brand-700">{big}</div>
              <div className="text-slate-600">{small}</div>
            </div>
          ))}
        </div>
      </section>
    );
  }
  