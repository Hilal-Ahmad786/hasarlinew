import Head from "next/head";
export default function JSONLD({ data }: { data: Record<string, any> }) {
  return (
    <Head>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
    </Head>
  );
}
