import ServiceLandingPage, { makeMetadata, generateAreaParams } from "@/components/ServiceLandingPage";

const SERVICE_SLUG = "bike-transportation";

export async function generateStaticParams() {
  return generateAreaParams();
}

export async function generateMetadata({ params }) {
  const { area } = await params;
  return makeMetadata(SERVICE_SLUG, area);
}

export default async function Page({ params }) {
  const { area } = await params;
  return <ServiceLandingPage serviceSlug={SERVICE_SLUG} areaParam={area} />;
}
