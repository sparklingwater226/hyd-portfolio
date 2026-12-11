/** 사례 본문(MDX)에서 쓰는 데모 영상. 파일은 public/media/ 아래에 둡니다. */
export function DemoVideo({
  src,
  poster,
  caption,
  portrait = false,
}: {
  src: string;
  poster?: string;
  caption?: string;
  /** 세로 영상(모바일 녹화)은 폭을 줄여 가운데에 둡니다. */
  portrait?: boolean;
}) {
  return (
    <figure className={portrait ? "mx-auto my-8 max-w-xs" : "my-8"}>
      <video
        className="w-full rounded-xl border border-border"
        src={src}
        poster={poster}
        controls
        muted
        playsInline
        preload="metadata"
      />
      {caption && <figcaption className="mt-2 text-center text-sm text-muted">{caption}</figcaption>}
    </figure>
  );
}
