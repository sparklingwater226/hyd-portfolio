import type { MetadataRoute } from "next";
import { getImpacts } from "@/lib/impacts";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, changeFrequency: "monthly", priority: 1 },
    ...getImpacts().map((impact) => ({
      url: `${siteUrl}/impact/${impact.slug}`,
      changeFrequency: "yearly" as const,
      priority: 0.8,
    })),
  ];
}
