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
