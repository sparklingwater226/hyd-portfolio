import { impacts, type Impact } from "@/data/impacts";

export function getImpacts(): Impact[] {
  return impacts;
}

export function getFeaturedImpacts(): Impact[] {
  return impacts.filter((p) => p.featured);
}

export function getImpact(slug: string): Impact | undefined {
  return impacts.find((p) => p.slug === slug);
}
