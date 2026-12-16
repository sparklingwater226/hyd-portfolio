import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { FeaturedImpacts } from "@/components/sections/FeaturedImpacts";
import { Skills } from "@/components/sections/Skills";
import { Education } from "@/components/sections/Education";
import { Contact } from "@/components/sections/Contact";
import { Reveal } from "@/components/motion/Reveal";
import { profile } from "@/data/profile";
import { siteName, siteUrl } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

// 검색엔진이 이 사이트를 한 사람의 포트폴리오로 이해하도록 돕는 구조화 데이터(JSON-LD)
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: profile.name,
      jobTitle: profile.role,
      description: profile.headline,
      url: siteUrl,
      image: `${siteUrl}/opengraph-image`,
      email: `mailto:${profile.email}`,
      sameAs: [profile.github],
      knowsAbout: ["TypeScript", "React", "Next.js", "React Native", "SSR", "SEO"],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: siteName,
      inLanguage: "ko-KR",
      publisher: { "@id": `${siteUrl}/#person` },
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        // "<"를 이스케이프해 문자열 안의 </script>가 태그를 닫지 않게 합니다.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <Reveal>
        <About />
      </Reveal>
      <Reveal>
        <Experience />
      </Reveal>
      <Reveal>
        <FeaturedImpacts />
      </Reveal>
      <Reveal>
        <Skills />
      </Reveal>
      <Reveal>
        <Education />
      </Reveal>
      <Reveal>
        <Contact />
      </Reveal>
    </>
  );
}
