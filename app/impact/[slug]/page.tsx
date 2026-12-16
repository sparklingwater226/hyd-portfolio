import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getImpact, getImpacts } from "@/lib/impacts";
import { Tag } from "@/components/ui/Tag";
import { profile } from "@/data/profile";
import { siteName } from "@/lib/site";

// 없는 slug도 응답을 보내기 전에 정적으로 렌더링하도록 해, notFound()가 진짜 404 상태 코드로 나가게 합니다.
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return getImpacts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/impact/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const impact = getImpact(slug);
  if (!impact) return { title: "페이지를 찾을 수 없어요" };

  const url = `/impact/${slug}`;
  // openGraph와 twitter는 레이아웃 값과 합쳐지지 않고 통째로 바뀌므로 공통 값도 다시 적습니다.
  // 이미지는 같은 폴더의 opengraph-image.tsx가 사례별로 채웁니다.
  return {
    title: impact.title,
    description: impact.summary,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      siteName,
      locale: "ko_KR",
      title: `${impact.title} | ${profile.name}`,
      description: impact.summary,
      authors: [profile.name],
      tags: impact.tags,
    },
    twitter: {
      card: "summary_large_image",
      title: `${impact.title} | ${profile.name}`,
      description: impact.summary,
    },
  };
}

// 뒤로 가기 링크까지는 모든 사례가 공유하는 껍데기(App Shell)라 먼저 그려지고,
// slug에 따라 달라지는 본문은 Suspense 안에서 이어서 그려집니다(즉시 이동 대응).
export default function ImpactPage({ params }: PageProps<"/impact/[slug]">) {
  return (
    <article className="mx-auto max-w-3xl px-6 py-16">
      <Link href="/#impact" className="text-sm text-muted hover:text-text">
        ← 해결한 문제
      </Link>
      <Suspense fallback={<ImpactSkeleton />}>
        <ImpactDetail params={params} />
      </Suspense>
    </article>
  );
}

async function ImpactDetail({ params }: Pick<PageProps<"/impact/[slug]">, "params">) {
  const { slug } = await params;
  const impact = getImpact(slug);
  if (!impact) notFound();

  const { default: Content } = await import(`@/content/impact/${slug}.mdx`);

  return (
    <>
      <header className="mt-6 border-b border-border pb-10">
        <div className="mb-4 flex flex-wrap gap-1.5">
          {impact.tags.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
        <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl">{impact.title}</h1>
        <p className="mt-4 text-lg leading-relaxed text-muted">{impact.summary}</p>
        <dl className="mt-8 grid gap-5 text-sm">
          <div>
            <dt className="text-muted">결과</dt>
            <dd className="mt-1 font-semibold">{impact.result}</dd>
          </div>
          <div>
            <dt className="text-muted">기간</dt>
            <dd className="mt-1 font-semibold">{impact.period}</dd>
          </div>
          <div>
            <dt className="text-muted">기술</dt>
            <dd className="mt-1 font-semibold">{impact.stack.join(", ")}</dd>
          </div>
        </dl>
      </header>

      <div className="mt-10">
        <Content />
      </div>
    </>
  );
}

/** 본문이 오기 전 잠깐 보이는 자리표시. 실제 헤더와 비슷한 높이로 레이아웃이 덜 흔들리게 */
function ImpactSkeleton() {
  return (
    <div aria-hidden className="mt-6 animate-pulse border-b border-border pb-10">
      <div className="mb-4 h-6 w-40 rounded-full bg-surface" />
      <div className="h-9 w-3/4 rounded-lg bg-surface" />
      <div className="mt-4 h-5 w-full rounded bg-surface" />
      <div className="mt-2 h-5 w-2/3 rounded bg-surface" />
      <div className="mt-8 h-32 rounded-lg bg-surface" />
    </div>
  );
}
