import { Children, isValidElement, ReactElement, ReactNode } from "react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { SiteLayout } from "./SiteLayout";

/**
 * Ordered so the sidebar, the mobile menu and the prev/next footer all derive
 * from one list — adding a docs page here wires up every navigation surface.
 */
export const DOCS_GROUPS = [
  {
    title: "Start",
    pages: [
      { path: "/docs", label: "Getting started" },
      { path: "/docs/from-flutter", label: "Moving from Flutter" },
      { path: "/docs/platforms", label: "Platforms" },
    ],
  },
  {
    title: "Concepts",
    pages: [
      { path: "/docs/architecture", label: "Architecture" },
      { path: "/docs/state", label: "Stateful widgets" },
      { path: "/docs/state-management", label: "State management" },
      { path: "/docs/layout", label: "Layout protocol" },
    ],
  },
] as const;

export const DOCS_PAGES: { path: string; label: string }[] = DOCS_GROUPS.flatMap((g) => [...g.pages]);

interface HeadingProps {
  id: string;
  children: ReactNode;
}

/** Section heading. DocsLayout collects these into the "On this page" list. */
export const H2 = ({ id, children }: HeadingProps) => <h2 id={id}>{children}</h2>;

const DocsNav = ({ path }: { path: string }) => (
  <>
    {DOCS_GROUPS.map((g) => (
      <div key={g.title} className="mt-6 first:mt-0">
        <p className="font-bold">{g.title}</p>
        <ul className="mt-1">
          {g.pages.map((p) => (
            <li key={p.path}>
              <Link
                to={p.path}
                aria-current={p.path === path ? "page" : undefined}
                className={cn(
                  "flex min-h-9 items-center hover:underline",
                  p.path === path ? "font-bold text-link" : "text-muted-foreground hover:text-foreground"
                )}
              >
                {p.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    ))}
  </>
);

interface DocsLayoutProps {
  /** Current page path, used for the active state and prev/next links. */
  path: string;
  title: string;
  intro: ReactNode;
  children: ReactNode;
}

export const DocsLayout = ({ path, title, intro, children }: DocsLayoutProps) => {
  const index = DOCS_PAGES.findIndex((p) => p.path === path);
  const prev = DOCS_PAGES[index - 1];
  const next = DOCS_PAGES[index + 1];
  const headings = Children.toArray(children).filter(
    (c): c is ReactElement<HeadingProps> => isValidElement(c) && c.type === H2
  );

  return (
    <SiteLayout>
      {/* key: a new page starts with the menu closed. */}
      <details key={path} className="border-b lg:hidden">
        <summary className="container flex min-h-12 cursor-pointer items-center gap-2">
          <span className="text-muted-foreground">Docs menu:</span>
          <span className="font-bold">{DOCS_PAGES[index]?.label}</span>
        </summary>
        <nav aria-label="Documentation" className="container pb-5 pt-2">
          <DocsNav path={path} />
        </nav>
      </details>

      <div className="container grid gap-x-12 py-10 md:py-14 lg:grid-cols-[13rem_minmax(0,1fr)] xl:grid-cols-[13rem_minmax(0,1fr)_13rem]">
        <aside className="hidden lg:block">
          <nav aria-label="Documentation" className="sticky top-24">
            <DocsNav path={path} />
          </nav>
        </aside>

        <article className="min-w-0 max-w-3xl">
          <h1 className="h-page">{title}</h1>
          <div className="mt-5 max-w-[60ch] text-lg leading-relaxed text-muted-foreground">{intro}</div>
          <div className="prose mt-10">{children}</div>

          <nav aria-label="Previous and next page" className="mt-16 flex flex-wrap justify-between gap-6 border-t pt-6">
            {prev ? (
              <Link to={prev.path} className="group">
                <span className="block text-sm text-muted-foreground">Previous</span>
                <span className="font-bold text-link group-hover:underline">{prev.label}</span>
              </Link>
            ) : (
              <span />
            )}
            {next && (
              <Link to={next.path} className="group text-right">
                <span className="block text-sm text-muted-foreground">Next</span>
                <span className="font-bold text-link group-hover:underline">{next.label}</span>
              </Link>
            )}
          </nav>
        </article>

        <aside className="hidden xl:block">
          <nav aria-label="On this page" className="sticky top-24 text-[0.95rem]">
            <p className="font-bold">On this page</p>
            <ul className="mt-1">
              {headings.map((h) => (
                <li key={h.props.id}>
                  <a
                    href={`#${h.props.id}`}
                    className="block py-1.5 leading-snug text-muted-foreground hover:text-foreground hover:underline"
                  >
                    {h.props.children}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
      </div>
    </SiteLayout>
  );
};
