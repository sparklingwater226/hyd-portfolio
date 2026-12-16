import { notFound } from "next/navigation";
import { profile } from "@/data/profile";
import { getImpact, getImpacts } from "@/lib/impacts";
import { ogContentType, ogSize, renderImpactOgImage } from "@/lib/og";
import { siteHost } from "@/lib/site";

export const alt = `${profile.name}의 문제 해결 사례`;
export const size = ogSize;
export const contentType = ogContentType;

// 사례마다 한 장씩 빌드 시점에 미리 만들어 둡니다.
export function generateStaticParams() {
  return getImpacts().map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const impact = getImpact(slug);
  if (!impact) notFound();

  return renderImpactOgImage({
    title: impact.title,
    result: impact.result,
    tags: impact.tags,
    name: profile.name,
    host: siteHost,
  });
}
