import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Seo } from "@/components/Seo";
import { PageHeader } from "@/components/site/PageHeader";
import { SiteLayout } from "@/components/site/SiteLayout";
import { getWidgets, preloadWidgets } from "@/content/widgets";
import { cn } from "@/lib/utils";
import {
  CATEGORIES,
  type Category,
  dartUrl,
  FEATURED,
  type IndexedWidget,
  sourceUrl,
  type WidgetIndex,
} from "@/widgets/catalog";
import NotFound from "./NotFound";

/**
 * Each category is its own indexable URL with its own copy, so the catalog is
 * four crawlable pages rather than one page behind a JavaScript filter.
 */
const VIEWS = {
  all: {
    path: "/controls",
    label: "All",
    categories: CATEGORIES,
    heading: "Widgets",
    intro: "Every public widget in Plumix, under its Flutter name. A name opens the C# source; search also links the Dart file it ports.",
  },
  core: {
    path: "/controls/core",
    label: "Core",
    categories: ["Core"] as Category[],
    heading: "Core widgets",
    intro:
      "Layout, text, gestures, focus and scrolling from the Plumix package. Nothing here depends on Material or Cupertino, so a core-only app ships without either design system.",
  },
  material: {
    path: "/controls/material",
    label: "Material",
    categories: ["Material"] as Category[],
    heading: "Material Design controls",
    intro:
      "Flutter's Material library in C#: app structure, buttons, inputs, pickers and dialogs, with Material 2 and 3 theming. Adaptive variants switch to the Cupertino look on iOS and macOS.",
  },
  cupertino: {
    path: "/controls/cupertino",
    label: "Cupertino",
    categories: ["Cupertino"] as Category[],
    heading: "Cupertino controls",
    intro:
      "Flutter's iOS-style library in C#: navigation bars, tab scaffolds, sheets with swipe-back, wheel pickers and context menus, with light, dark and high-contrast colors.",
  },
} as const;

type ViewKey = keyof typeof VIEWS;

const PACKAGE: Record<Category, string> = {
  Core: "Plumix",
  Material: "Plumix.Material",
  Cupertino: "Plumix.Cupertino",
};

const DESCRIPTIONS: Record<string, string> = Object.assign(
  {},
  ...CATEGORIES.flatMap((c) => FEATURED[c].map((g) => g.widgets))
);

const FEATURED_NAMES = Object.keys(DESCRIPTIONS);

/** Not Widget subclasses, but people look for them here; they live in these files. */
const EXTRA_SOURCES: Record<string, { file: string; dart: string }> = {
  InheritedWidget: {
    file: "src/Plumix/Widgets/Framework.Widget.cs",
    dart: "flutter/packages/flutter/lib/src/widgets/framework.dart",
  },
  CupertinoPageRoute: { file: "src/Plumix.Cupertino/CupertinoRoute.cs", dart: "cupertino_ui/lib/src/route.dart" },
  CupertinoSheetRoute: { file: "src/Plumix.Cupertino/CupertinoSheet.cs", dart: "cupertino_ui/lib/src/sheet.dart" },
};

const External = ({ href, children, label }: { href: string; children: string; label: string }) => (
  <a className="link" href={href} target="_blank" rel="noreferrer" aria-label={label}>
    {children}
  </a>
);

interface RowProps {
  name: string;
  tag: string;
  source?: { file: string; dart?: string };
  desc?: string;
  pkg?: string;
}

const Row = ({ name, tag, source, desc, pkg }: RowProps) => {
  const dart = source?.dart && dartUrl(source.dart);
  return (
    <li className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-6 gap-y-0.5 border-b py-2.5 md:grid-cols-[minmax(0,17rem)_minmax(0,1fr)_auto]">
      <span className="font-bold [overflow-wrap:anywhere]">{name}</span>
      <span className="col-span-2 row-start-2 text-[0.95rem] text-muted-foreground md:col-span-1 md:col-start-2 md:row-start-1">
        {desc ?? pkg}
      </span>
      <span className="flex gap-4 text-[0.95rem]">
        {dart && (
          <External href={dart} label={`${name}, Dart source`}>
            Dart
          </External>
        )}
        {source && (
          <External href={sourceUrl(tag, source.file)} label={`${name}, C# source`}>
            C#
          </External>
        )}
      </span>
    </li>
  );
};

/** The committed index; undefined only while a client-side navigation loads it. */
const useWidgetIndex = (): WidgetIndex | undefined => {
  const [index, setIndex] = useState(getWidgets);
  useEffect(() => {
    if (index) return;
    let live = true;
    preloadWidgets().then(() => live && setIndex(getWidgets()));
    return () => {
      live = false;
    };
  }, [index]);
  return index;
};

const Catalog = ({ view, index }: { view: (typeof VIEWS)[ViewKey]; index: WidgetIndex }) => {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const { tag } = index;

  const byName = useMemo(() => new Map(index.widgets.map((w) => [w.name, w])), [index]);
  const inView = useMemo(
    () => index.widgets.filter((w) => view.categories.includes(w.category)),
    [index, view.categories]
  );
  const sourceOf = (name: string): { file: string; dart?: string } | undefined =>
    byName.get(name) ?? EXTRA_SOURCES[name];

  const results = useMemo(() => {
    if (!q) return [];
    const extras: IndexedWidget[] = FEATURED_NAMES.filter((n) => EXTRA_SOURCES[n]).map((name) => ({
      name,
      category: name.startsWith("Cupertino") ? "Cupertino" : "Core",
      ...EXTRA_SOURCES[name],
    }));
    const rank = (w: IndexedWidget) => {
      const name = w.name.toLowerCase();
      if (name === q) return 0;
      if (name.startsWith(q)) return 1;
      if (name.includes(q)) return 2;
      return DESCRIPTIONS[w.name]?.toLowerCase().includes(q) ? 3 : -1;
    };
    return [...inView, ...extras.filter((w) => view.categories.includes(w.category))]
      .map((w) => ({ w, rank: rank(w) }))
      .filter((r) => r.rank >= 0)
      .sort((a, b) => a.rank - b.rank || a.w.name.localeCompare(b.w.name))
      .map((r) => r.w);
  }, [q, inView, view.categories]);

  return (
    <>
      <div className="mt-10 flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
        <nav aria-label="Widget libraries" className="flex flex-wrap gap-x-6">
          {(Object.keys(VIEWS) as ViewKey[]).map((k) => (
            <Link
              key={k}
              to={VIEWS[k].path}
              aria-current={VIEWS[k] === view ? "page" : undefined}
              className={cn(
                "group inline-flex min-h-11 items-center gap-1.5",
                VIEWS[k] === view && "font-bold"
              )}
            >
              <span
                className={cn(
                  "decoration-2 underline-offset-8 group-hover:underline",
                  VIEWS[k] === view && "underline decoration-link"
                )}
              >
                {VIEWS[k].label}
              </span>
              <span className="text-sm font-normal text-muted-foreground">
                {index.widgets.filter((w) => VIEWS[k].categories.includes(w.category)).length}
              </span>
            </Link>
          ))}
        </nav>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Find a widget"
          aria-label="Find a widget"
          className="min-h-11 w-full rounded border border-foreground/40 bg-background px-3 placeholder:text-muted-foreground sm:w-72"
        />
      </div>

      {q ? (
        <section className="mt-8">
          <p role="status" className="text-muted-foreground">
            {results.length === 0
              ? `No widget matches “${query.trim()}”.`
              : `${results.length} ${results.length === 1 ? "widget" : "widgets"}`}
          </p>
          <ul className="mt-3 border-t border-foreground/60 empty:hidden">
            {results.map((w) => (
              <Row key={w.name} name={w.name} tag={tag} source={w} desc={DESCRIPTIONS[w.name]} pkg={PACKAGE[w.category]} />
            ))}
          </ul>
        </section>
      ) : (
        <>
          {view.categories.length === 1 &&
            FEATURED[view.categories[0]].map((group) => (
              <section key={group.title} className="mt-12">
                <h2 className="text-xl font-bold tracking-tight">{group.title}</h2>
                <ul className="mt-3 border-t border-foreground/60">
                  {Object.entries(group.widgets).map(([name, desc]) => (
                    <Row key={name} name={name} tag={tag} source={sourceOf(name)} desc={desc} />
                  ))}
                </ul>
              </section>
            ))}

          {view.categories.map((category) => {
            const widgets = inView.filter((w) => w.category === category);
            return (
              <section key={category} className="mt-14">
                <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1">
                  <h2 className="text-2xl font-bold tracking-tight">
                    {view.categories.length === 1 ? `All ${widgets.length} widgets` : PACKAGE[category]}
                  </h2>
                  {view.categories.length > 1 && (
                    <Link className="link" to={VIEWS[category.toLowerCase() as ViewKey].path}>
                      Where to start in {category}
                    </Link>
                  )}
                </div>
                <ul className="mt-4 columns-2 gap-x-6 border-t border-foreground/60 pt-4 md:columns-3 md:gap-x-10 xl:columns-4">
                  {widgets.map((w) => (
                    <li key={w.name} className="break-inside-avoid">
                      <a
                        className="inline-block py-1 leading-snug [overflow-wrap:anywhere] hover:text-link hover:underline"
                        href={sourceUrl(tag, w.file)}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {w.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </>
      )}
    </>
  );
};

const Controls = () => {
  const { category } = useParams<{ category?: string }>();
  const index = useWidgetIndex();
  const key = category?.toLowerCase() ?? "all";

  // /controls/<anything-else> is not a real category — don't serve it a 200 page
  // that canonicalises to /controls.
  if (!Object.hasOwn(VIEWS, key)) return <NotFound />;
  const view = VIEWS[key as ViewKey];

  return (
    <SiteLayout>
      <Seo path={view.path} />
      <div className="container py-12 md:py-16">
        <PageHeader title={view.heading}>
          <p>{view.intro}</p>
        </PageHeader>
        {index ? <Catalog view={view} index={index} /> : <p className="mt-10 text-muted-foreground">Loading…</p>}
      </div>
    </SiteLayout>
  );
};

export default Controls;
