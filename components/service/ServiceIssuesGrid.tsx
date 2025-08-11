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
