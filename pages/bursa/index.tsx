import Layout from "../../components/Layout";
import CityTemplate from "../../components/city/CityTemplate";

export default function BursaPage() {
  return (
    <Layout>
      <CityTemplate
        city="Bursa"
        slug="bursa"
        description="Bursa Osmangazi, Nilüfer, Yıldırım ve tüm ilçelerde hasarlı/kazalı/pert araç alımı. Ücretsiz ekspertiz, aynı gün devir, anında ödeme."
        gradientFrom="from-emerald-700"
        gradientTo="to-lime-600"
        tags={["Bursa hasarlı araç alan","Osmangazi kazalı araç","Nilüfer pert araç","Yıldırım motor arızalı araç"]}
        neighborhoods={["Osmangazi","Nilüfer","Yıldırım","İnegöl","Gemlik","Mudanya","Mustafakemalpaşa","Karacabey","Gürsu","Kestel"]}
        faqs={[
          {q:"Aracımda pert kaydı var, alır mısınız?", a:"Evet. Pert araçları şeffaf ekspertiz sonrası değerinde alıyoruz."}
        ]}
      />
    </Layout>
  );
}
