import Layout from "../../components/Layout";
import CityTemplate from "../../components/city/CityTemplate";

export default function CanakkalePage() {
  return (
    <Layout>
      <CityTemplate
        city="Çanakkale"
        slug="canakkale"
        description="Çanakkale Merkez, Biga, Çan ve Gelibolu başta olmak üzere tüm ilçelerde hasarlı/kazalı/pert araç alımı."
        gradientFrom="from-sky-700"
        gradientTo="to-indigo-600"
        tags={["Çanakkale hasarlı araç alan","Biga kazalı araç","Gelibolu pert araç"]}
        neighborhoods={["Merkez","Biga","Çan","Gelibolu","Ayvacık","Ezine","Bayramiç","Lapseki","Eceabat"]}
        faqs={[
          {q:"Ödemeyi nasıl alırım?", a:"Noter satışında EFT/havale ya da nakit olarak teslim edilir."}
        ]}
      />
    </Layout>
  );
}
