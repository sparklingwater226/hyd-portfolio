import { profile } from "@/data/profile";
import { ogContentType, ogSize, renderHomeOgImage } from "@/lib/og";
import { siteHost } from "@/lib/site";

export const alt = `${profile.name} | ${profile.role} 포트폴리오`;
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image() {
  return renderHomeOgImage({
    name: profile.name,
    role: profile.role,
    headline: profile.headline,
    host: siteHost,
  });
}
