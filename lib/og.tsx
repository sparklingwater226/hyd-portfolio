import { ImageResponse } from "next/og";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { ReactNode } from "react";

/**
 * 공유 미리보기(OG) 이미지 공통 틀. 카카오톡, 슬랙, X 등에서 링크를 붙였을 때 보이는 1200x630 카드입니다.
 * 사이트와 같은 남색 배경, 라임 강조, 히어로의 "여러 가닥이 한 점으로 모여 라임 선 하나로 올라가는" 모티프를 씁니다.
 *
 * 한글을 그리려면 폰트를 직접 넣어야 해서 Pretendard를 KS X 1001 한글 2,350자 + 사이트 데이터에 쓰인 글자로
 * 줄인 서브셋(assets/fonts)을 씁니다. 빌드 시점에 정적으로 만들어지므로 요청마다 그리지 않습니다.
 */
export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

const colors = {
  bg: "#05121f",
  text: "#e8edf2",
  muted: "#9aa8b6",
  border: "#1b2d40",
  lime: "#77f502",
  logoBg: "#16293d",
};

// 비동기 파일 읽기는 Cache Components에서 프리렌더를 멈추게 하므로, 모듈을 불러올 때 동기로 한 번만 읽습니다.
// 덕분에 OG 이미지가 빌드 시점에 정적 PNG로 만들어집니다.
const fontDir = join(process.cwd(), "assets/fonts");
const fonts = [
  { name: "Pretendard", data: readFileSync(join(fontDir, "Pretendard-Bold.subset.ttf")), weight: 700 as const },
  { name: "Pretendard", data: readFileSync(join(fontDir, "Pretendard-Medium.subset.ttf")), weight: 500 as const },
].map((f) => ({ ...f, style: "normal" as const }));

/** 히어로 장식과 같은 모양: 왼쪽에서 들어온 가닥들이 한 점에서 만나 라임 선으로 우상향 */
function Converge() {
  const meet = { x: 360, y: 330 };
  const strands = Array.from({ length: 16 }, (_, i) => {
    const sy = 60 + i * 26 + ((i * 13) % 7) * 3;
    return `M-20 ${sy} C ${140 + (i % 3) * 30} ${sy}, 250 ${meet.y + (i - 8) * 4}, ${meet.x} ${meet.y}`;
  });
  return (
    <svg
      width="720"
      height="630"
      viewBox="0 0 600 525"
      style={{ position: "absolute", right: 0, top: 0 }}
      fill="none"
    >
      {/* 가닥이 왼쪽 끝에서 뚝 끊겨 보이지 않게, 들어오는 쪽은 투명하게 시작해 점점 진해집니다. */}
      <defs>
        <linearGradient id="strand" gradientUnits="userSpaceOnUse" x1="-20" y1="0" x2={meet.x} y2="0">
          <stop offset="0" stopColor="#e8edf2" stopOpacity="0" />
          <stop offset="0.55" stopColor="#e8edf2" stopOpacity="0.12" />
          <stop offset="1" stopColor="#e8edf2" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      {strands.map((d, i) => (
        <path key={i} d={d} stroke="url(#strand)" strokeWidth="1.25" />
      ))}
      <path
        d={`M${meet.x} ${meet.y} C 420 330, 470 250, 640 90`}
        stroke={colors.lime}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx={meet.x} cy={meet.y} r="6" fill={colors.lime} />
    </svg>
  );
}

/** 사이트 로고(H 모노그램)의 다크 버전 */
function Logo({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32">
      <circle cx="16" cy="16" r="15.25" fill={colors.logoBg} stroke="rgba(232,237,242,0.35)" strokeWidth="1.5" />
      <path d="M10 8v16M22 8v16" fill="none" stroke={colors.text} strokeWidth="2.8" strokeLinecap="round" />
      <path
        d="M7 19.5l5-1.5 4 1.5 9-7"
        fill="none"
        stroke={colors.lime}
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Frame({ eyebrow, children, footer }: { eyebrow: string; children: ReactNode; footer: ReactNode }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        position: "relative",
        background: colors.bg,
        color: colors.text,
        fontFamily: "Pretendard",
        padding: "64px 72px",
        wordBreak: "keep-all",
      }}
    >
      <Converge />
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <Logo size={44} />
        <div style={{ display: "flex", fontSize: 26, fontWeight: 500, color: colors.muted }}>{eyebrow}</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", flex: 1, justifyContent: "center" }}>{children}</div>
      <div style={{ display: "flex", alignItems: "center", fontSize: 24, fontWeight: 500, color: colors.muted }}>
        {footer}
      </div>
    </div>
  );
}

export async function renderHomeOgImage({
  name,
  role,
  pitch,
  host,
}: {
  name: string;
  role: string;
  pitch: readonly [string, string];
  host: string;
}) {
  const words = pitch[1].split(" ");
  return new ImageResponse(
    (
      <Frame eyebrow={`${name} · ${role}`} footer={host}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            // 두 번째 줄이 가닥이 모이는 점(오른쪽 아래)과 겹치지 않도록 위쪽에 둡니다.
            marginTop: -40,
            fontSize: 60,
            fontWeight: 700,
            lineHeight: 1.3,
            letterSpacing: -1.5,
          }}
        >
          <div style={{ display: "flex" }}>{pitch[0]}</div>
          {/* 두 번째 문장은 "숫자로 증명하는 개발자가" / "필요하다면"으로 한 번 더 끊어 세 줄로 보여 줍니다.
              "숫자로 증명하는"은 사이트의 형광펜 강조처럼 라임으로 칠합니다. */}
          <div style={{ display: "flex" }}>
            <span style={{ color: colors.lime }}>{words.slice(0, 2).join(" ")}</span>
            <span>&nbsp;{words.slice(2, -1).join(" ")}</span>
          </div>
          <div style={{ display: "flex" }}>{words.at(-1)}</div>
        </div>
      </Frame>
    ),
    { ...ogSize, fonts },
  );
}

export async function renderImpactOgImage({
  title,
  result,
  tags,
  name,
  host,
}: {
  title: string;
  result: string;
  tags: string[];
  name: string;
  host: string;
}) {
  return new ImageResponse(
    (
      <Frame eyebrow={`${name} · 해결한 문제`} footer={host}>
        <div style={{ display: "flex", gap: 10, marginBottom: 24 }}>
          {tags.map((t) => (
            <div
              key={t}
              style={{
                display: "flex",
                fontSize: 22,
                fontWeight: 500,
                color: colors.lime,
                border: `1.5px solid rgba(119,245,2,0.45)`,
                borderRadius: 999,
                padding: "6px 16px",
              }}
            >
              {t}
            </div>
          ))}
        </div>
        <div
          style={{
            display: "flex",
            maxWidth: 820,
            fontSize: title.length > 24 ? 56 : 64,
            fontWeight: 700,
            lineHeight: 1.25,
            letterSpacing: -1,
          }}
        >
          {title}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 28,
            maxWidth: 760,
            paddingLeft: 20,
            borderLeft: `4px solid ${colors.lime}`,
            fontSize: 28,
            fontWeight: 500,
            lineHeight: 1.45,
            color: colors.text,
          }}
        >
          {result}
        </div>
      </Frame>
    ),
    { ...ogSize, fonts },
  );
}
