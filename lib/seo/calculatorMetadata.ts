import type { Metadata } from "next";
import type { CalculatorInfo } from "@/data/calculators";
import { DEFAULT_OG_IMAGE, absoluteUrl } from "@/lib/seo/site";

export function calculatorMetadata(info: CalculatorInfo): Metadata {
  const title = `${info.title} | Royal Den Capital`;
  const url = absoluteUrl(`/${info.slug}/`);
  return {
    title,
    description: info.description,
    alternates: { canonical: url },
    openGraph: { title, description: info.description, url, images: [DEFAULT_OG_IMAGE] },
    twitter: { title, description: info.description, images: [DEFAULT_OG_IMAGE] },
  };
}
