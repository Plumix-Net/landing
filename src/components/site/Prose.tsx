import { isValidElement, type ReactElement, type ReactNode } from "react";
import { Link } from "react-router-dom";
import type { MDXComponents } from "mdx/types";
import { CodeBlock } from "./CodeBlock";

/** Fenced code: MDX emits <pre><code className="language-x">…</code></pre>. */
const Pre = ({ children }: { children?: ReactNode }) => {
  if (!isValidElement(children)) return <pre>{children}</pre>;
  const code = children as ReactElement<{ className?: string; children?: ReactNode }>;
  const language = code.props.className?.replace(/^language-/, "") ?? "text";
  const text = String(code.props.children ?? "").replace(/\n$/, "");
  return (
    <CodeBlock code={text} language={language} />
  );
};

/** Site-internal links go through the router so navigation stays client-side. */
const Anchor = ({ href = "", children }: { href?: string; children?: ReactNode }) => {
  if (href.startsWith("/")) {
    return (
      <Link to={href}>
        {children}
      </Link>
    );
  }
  const external = /^https?:/.test(href);
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
    >
      {children}
    </a>
  );
};

/** Element mapping for MDX/Markdown content. Typography comes from the .prose rules in index.css. */
export const proseComponents: MDXComponents = {
  a: Anchor,
  pre: Pre,
  table: ({ children }) => (
    <div className="table-scroll" tabIndex={0}>
      <table>{children}</table>
    </div>
  ),
};
