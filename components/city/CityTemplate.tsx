import Head from "next/head";
import CityHero from "./CityHero";
import CityStats from "./CityStats";
import CityServiceSteps from "./CityServiceSteps";
import CityWhyUs from "./CityWhyUs";
import CityVehiclesAccepted from "./CityVehiclesAccepted";
import CityDocuments from "./CityDocuments";
import CityTestimonials from "./CityTestimonials";
import CityContactStrip from "./CityContactStrip";

type FAQ = { q: string; a: string };
type Props = {
  city: string;
  slug: string; // canonical path
  titleSuffix?: string;
  description: string;
  gradientFrom: string;
  gradientTo: string;
  tags: string[];
  neighborhoods: string[];
  faqs: FAQ[];
};

export default function CityTemplate({
  city,
  slug,
  titleSuffix = "Hasarlı / Kazalı / Pert Araç Alımı",
  description,
  gradientFrom,
  gradientTo,
  tags,
  neighborhoods,
  faqs,
}: Props) {
  return (
    <>
      <Head>
        <title>{city} {titleSuffix} • Marmara PERT</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={`https://yoursite.com/${slug}`} />
      </Head>

      <CityHero
        city={city}
        titleSuffix={titleSuffix}
        description={description}
        gradientFrom={gradientFrom}
        gradientTo={gradientTo}
        tags={tags}
      />

      <CityStats />
      <CityServiceSteps />

      {/* Coverage */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold">Hizmet Bölgeleri</h2>
          <p className="mt-2 text-slate-600">
            Aşağıdaki ilçe ve bölgelerde yerinde ekspertiz ile alım yapıyoruz.
          </p>
          <div className="mt-6 grid sm:grid-cols-2 md:grid-cols-3 gap-3">
            {neighborhoods.map((n) => (
              <div key={n} className="rounded-xl bg-white border p-3 shadow-sm">
                {n}
              </div>
            ))}
          </div>
        </div>
      </section>

      <CityWhyUs />
      <CityVehiclesAccepted />

      {/* FAQ */}
      {faqs?.length > 0 && (
        <section className="py-14 bg-white">
          <div className="max-w-5xl mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-center">Sıkça Sorulan Sorular</h2>
            <div className="mt-8 space-y-4">
              {faqs.map(({ q, a }) => (
                <div key={q} className="rounded-2xl border p-5 bg-white shadow-sm">
                  <h3 className="font-semibold">{q}</h3>
                  <p className="mt-2 text-slate-600">{a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <CityTestimonials />
      <CityContactStrip gradientFrom={gradientFrom} gradientTo={gradientTo} />
    </>
  );
}
