# hyd-portfolio

프론트엔드 개발자 도하영의 포트폴리오 사이트입니다.

## 스택

- Next.js 16 (App Router, Cache Components) + TypeScript
- Tailwind CSS 4
- MDX (`@next/mdx`)로 사례 본문 작성

## 실행

```bash
npm install
npm run dev   # http://localhost:3000
npm run build
```

## 구조

```
app/
  page.tsx                 # 홈 (섹션 조합)
  projects/page.tsx        # 사례 목록 + 태그 필터
  projects/[slug]/page.tsx # 사례 상세 (MDX 본문)
components/
  layout/                  # Header, Footer
  sections/                # Hero, Highlights, About, Experience, FeaturedProjects, Skills, Education, Contact
  ui/                      # ProjectCard, Tag, SectionHeading, ThemeToggle, DemoVideo
content/projects/*.mdx     # 사례 본문
data/                      # profile, career, skills, projects (메타데이터)
lib/projects.ts            # 사례 조회 헬퍼
public/media/              # 데모 영상, 포스터 이미지
```

## 내용 고치기

- 이력서 내용이 바뀌면 `data/*.ts`만 수정합니다.
- 새 사례는 `data/projects.ts`에 메타데이터를 추가하고 `content/projects/<slug>.mdx`에 본문을 씁니다. `featured: true`면 홈 대표 사례에 나옵니다.
- 본문에서 `<DemoVideo src="/media/xxx.mp4" poster="/media/xxx.webp" />`로 영상을 넣을 수 있습니다. 세로 영상은 `portrait`를 붙이면 폭이 줄어듭니다.

## 컬러

`app/globals.css`의 CSS 변수에서 관리합니다. 기본은 시스템 테마를 따르고, 헤더의 토글로 바꿀 수 있습니다.

| 역할 | Light | Dark |
|---|---|---|
| 텍스트 | `#05121f` | `#e8edf2` |
| 보조 텍스트 | `#5b6b7b` | `#9aa8b6` |
| 배경 | `#ffffff` | `#05121f` |
| 카드 배경 | `#f3f6f9` | `#0b1a2a` |
| 프라이머리 | `#77f502` | `#77f502` |
| 링크·강조 텍스트 | `#3a7500` | `#77f502` |

`#77f502`는 흰 배경 위 글자색으로 쓰면 명암비가 부족해서, 라이트 모드에서는 면(버튼·하이라이트)으로만 쓰고 글자는 `#3a7500`을 씁니다.
