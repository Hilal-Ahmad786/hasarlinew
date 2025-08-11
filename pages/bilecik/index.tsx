import Layout from "../../components/Layout";
import CityTemplate from "../../components/city/CityTemplate";

export default function BilecikPage() {
  return (
    <Layout>
      <CityTemplate
        city="Bilecik"
        slug="bilecik"
        description="Bilecik Merkez, Bozüyük, Osmaneli ve tüm ilçelerde hasarlı/kazalı/pert araç alımı."
        gradientFrom="from-teal-700"
        gradientTo="to-slate-700"
        tags={["Bilecik hasarlı araç alan","Bozüyük kazalı araç","Osmaneli pert araç"]}
        neighborhoods={["Merkez","Bozüyük","Osmaneli","Gölpazarı","Söğüt","İnhisar","Pazaryeri","Yenipazar"]}
        faqs={[
          {q:"Ekspertiz ücreti var mı?", a:"Hayır; {city} genelinde ekspertiz ve çekici ücretsizdir."}
        ]}
      />
    </Layout>
  );
}
