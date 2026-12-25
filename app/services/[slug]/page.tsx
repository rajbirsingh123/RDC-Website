import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServicePageTemplate } from "@/components/services/ServicePageTemplate";
import { JsonLd } from "@/components/seo/JsonLd";
import { SERVICES, getServiceData, serviceHref } from "@/data/services";
import { absoluteUrl, breadcrumbJsonLd, faqPageJsonLd } from "@/lib/seo/site";

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const data = getServiceData(params.slug);
  if (!data) return {};
  const url = absoluteUrl(serviceHref(data.slug));
  const images = [absoluteUrl(data.image.src)];
  return {
    title: data.metaTitle,
    description: data.metaDescription,
    alternates: { canonical: url },
    openGraph: { title: data.metaTitle, description: data.metaDescription, url, images },
    twitter: { title: data.metaTitle, description: data.metaDescription, images },
  };
}

export default function ServicePage({ params }: { params: { slug: string } }) {
  const data = getServiceData(params.slug);
  if (!data) notFound();

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services/" },
            { name: data.title, path: serviceHref(data.slug) },
          ]),
          faqPageJsonLd(data.faq),
        ]}
      />
      <ServicePageTemplate data={data} />
    </>
  );
}
