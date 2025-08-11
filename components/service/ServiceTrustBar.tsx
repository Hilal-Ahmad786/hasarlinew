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
