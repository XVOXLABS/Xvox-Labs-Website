import { notFound } from "next/navigation";
import { serviceAreaById, serviceDetail, serviceDetailHref } from "@/data/servicesPages";
import { services } from "@/data/services";
import { serviceDetailIds } from "@/data/serviceDetailIds";
import ServiceDetail from "../../detail/ServiceDetail";

// One page per service (SERVICE-PAGES-1, owner's brief, Dec 10, 2026).
export const dynamicParams = false;

export function generateStaticParams() {
  return services.filter(({ id }) => serviceDetailIds.includes(id)).map(({ pillar, id }) => ({ area: pillar, id }));
}

export async function generateMetadata({ params }) {
  const { area, id } = await params;
  const entry = serviceDetail(area, id);
  if (!entry) notFound();
  const { title, summary } = entry.record;
  const url = serviceDetailHref(entry.record);
  return {
    title,
    description: summary,
    alternates: { canonical: url },
    openGraph: { type: "website", url, title: `${title} | Xvox Labs`, description: summary, siteName: "Xvox Labs" },
  };
}

export default async function ServicePage({ params }) {
  const { area, id } = await params;
  const entry = serviceDetail(area, id);
  if (!entry) notFound();
  return <ServiceDetail entry={entry} area={serviceAreaById.get(area)} />;
}
