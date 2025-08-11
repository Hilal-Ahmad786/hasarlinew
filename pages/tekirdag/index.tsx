import Layout from "../../components/Layout";
import CityTemplate from "../../components/city/CityTemplate";

export default function TekirdagPage() {
  return (
    <Layout>
      <CityTemplate
        city="Tekirdağ"
        slug="tekirdag"
        description="Tekirdağ Çorlu, Çerkezköy, Süleymanpaşa ve tüm ilçelerde hasarlı/kazalı/pert araç alımı."
        gradientFrom="from-fuchsia-700"
        gradientTo="to-rose-600"
        tags={["Tekirdağ hasarlı araç alan","Çorlu kazalı araç","Çerkezköy pert araç"]}
        neighborhoods={["Süleymanpaşa","Çorlu","Çerkezköy","Kapaklı","Ergene","Marmaraereğlisi","Hayrabolu","Malkara","Saray","Şarköy"]}
        faqs={[
          {q:"Araçta rehin/haciz var, alır mısınız?", a:"Ön inceleme sonrası süreç ve maliyet netleştirilir; çoğu durumda çözüyoruz."}
        ]}
      />
    </Layout>
  );
}
