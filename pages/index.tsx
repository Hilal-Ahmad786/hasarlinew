// pages/index.tsx
import Head from "next/head";
import Layout from "../components/Layout";
import Hero from "../components/home/Hero";
import TrustBar from "../components/home/TrustBar";
import ServicesGrid from "../components/home/ServicesGrid";
import VehicleIssuesGrid from "../components/home/VehicleIssuesGrid";
import ProcessTimeline from "../components/home/ProcessTimeline";
import StatsStrip from "../components/home/StatsStrip";
import Testimonials from "../components/home/Testimonials";
import CoverageCities from "../components/home/CoverageCities";
import FAQ from "../components/home/FAQ";
import CTA from "../components/home/CTA";

export default function Home() {
  return (
    <Layout>
      <Head>
        <title>Marmara PERT • Hasarlı / Pert / Motor Arızalı Araç Alımı</title>
        <meta name="description" content="Marmara genelinde hasarlı, pert ve motor arızalı araçlarınızı ücretsiz ekspertiz ile değerinde alıyoruz. Aynı gün devir, anında ödeme." />
      </Head>

      <Hero />
      <TrustBar />
      <ServicesGrid />
      <VehicleIssuesGrid />
      <ProcessTimeline />
      <StatsStrip />
      <Testimonials />
      <CoverageCities />
      <FAQ />
      <CTA />
    </Layout>
  );
}
