/** 사례 본문(MDX)에서 쓰는 데모 영상. 파일은 public/media/ 아래에 둡니다. */
export function DemoVideo({ src, poster, caption }: { src: string; poster?: string; caption?: string }) {
  return (
    <figure className="my-8">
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
