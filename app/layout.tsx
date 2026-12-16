import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { profile } from "@/data/profile";
import { isIndexable, siteName, siteUrl } from "@/lib/site";
import "./globals.css";

const defaultTitle = `${profile.name} | ${profile.role}`;

// 카카오톡 같은 스크래퍼는 JS를 실행하지 않으므로, 아래 태그는 모두 서버가 보내는 첫 HTML의 <head>에 들어갑니다.
// og:image는 app/opengraph-image.tsx가 만들고, metadataBase 덕분에 절대 URL로 나갑니다.
export const metadata: Metadata = {
  title: {
    default: defaultTitle,
    template: `%s | ${profile.name}`,
  },
  description: profile.tagline,
  applicationName: siteName,
  authors: [{ name: profile.name, url: profile.github }],
  creator: profile.name,
  metadataBase: new URL(siteUrl),
  openGraph: {
    type: "website",
    url: "/",
    siteName,
    locale: "ko_KR",
    title: defaultTitle,
    description: profile.tagline,
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: profile.tagline,
  },
  robots: isIndexable ? undefined : { index: false, follow: false },
};

// 첫 페인트 전에 저장된 테마를 적용해 깜빡임을 막습니다.
const themeScript = `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" data-scroll-behavior="smooth" className="h-full antialiased" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-full flex-col">
        <Header />
        <main className="flex-1">{children}</main>
      </body>
    </html>
  );
}
