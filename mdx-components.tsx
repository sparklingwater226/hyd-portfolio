import type { MDXComponents } from "mdx/types";
import { DemoVideo } from "@/components/ui/DemoVideo";

const components: MDXComponents = {
  h2: (props) => <h2 className="mb-4 mt-12 text-2xl font-bold tracking-tight first:mt-0" {...props} />,
  h3: (props) => <h3 className="mb-3 mt-8 text-lg font-bold" {...props} />,
  p: (props) => <p className="my-4 leading-relaxed" {...props} />,
  ul: (props) => <ul className="my-4 list-disc space-y-2 pl-6 leading-relaxed" {...props} />,
  ol: (props) => <ol className="my-4 list-decimal space-y-2 pl-6 leading-relaxed" {...props} />,
  a: (props) => <a className="font-medium text-accent underline underline-offset-4" {...props} />,
  blockquote: (props) => (
    <blockquote className="my-6 border-l-4 border-primary bg-surface px-5 py-3 text-muted" {...props} />
  ),
  code: (props) => <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-[0.9em]" {...props} />,
  pre: (props) => (
    <pre className="my-6 overflow-x-auto rounded-xl border border-border bg-surface p-4 text-sm [&_code]:bg-transparent [&_code]:p-0" {...props} />
  ),
  DemoVideo,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
