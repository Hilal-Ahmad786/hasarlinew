import Layout from "../../components/Layout";
import CityTemplate from "../../components/city/CityTemplate";

export default function KocaeliPage() {
  return (
    <Layout>
      <CityTemplate
        city="Kocaeli"
        slug="kocaeli"
        description="Kocaeli İzmit, Gebze, Kartepe ve çevresinde hasarlı, kazalı, pert ve motor arızalı araç alımı. Ücretsiz çekici, aynı gün devir."
        gradientFrom="from-cyan-700"
        gradientTo="to-emerald-600"
        tags={["Kocaeli hasarlı araç alan","İzmit kazalı araç","Gebze pert araç","Kartepe motor arızalı"]}
        neighborhoods={["İzmit","Gebze","Darıca","Çayırova","Kartepe","Gölcük","Başiskele","Karamürsel","Kandıra","Derince"]}
        faqs={[
          {q:"Çekici ücreti var mı?", a:"Hayır, Kocaeli genelinde çekici ücretsizdir."}
        ]}
      />
    </Layout>
  );
}
