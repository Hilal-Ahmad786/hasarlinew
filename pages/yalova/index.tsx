import Layout from "../../components/Layout";
import CityTemplate from "../../components/city/CityTemplate";

export default function YalovaPage() {
  return (
    <Layout>
      <CityTemplate
        city="Yalova"
        slug="yalova"
        description="Yalova ve tüm ilçelerinde hasarlı/kazalı/pert araç alımı. Ücretsiz ekspertiz, hızlı devir."
        gradientFrom="from-emerald-600"
        gradientTo="to-teal-500"
        tags={["Yalova hasarlı araç alan","Çiftlikköy kazalı araç","Altınova pert araç"]}
        neighborhoods={["Merkez","Çiftlikköy","Altınova","Termal","Armutlu","Çınarcık"]}
        faqs={[
          {q:"Plaka il dışı, sorun olur mu?", a:"Hayır, plaka ili fark etmeksizin alım yapıyoruz."}
        ]}
      />
    </Layout>
  );
}
