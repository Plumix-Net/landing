import { Link } from "react-router-dom";
import { ReactNode } from "react";
import { SiteLayout } from "./SiteLayout";

interface LegalLayoutProps {
  /** Product page the document belongs to, used for the back link. */
  backTo: { path: string; label: string };
  title: string;
  updated: string;
  children: ReactNode;
}

/** Plain long-form layout for privacy policies and terms linked from store listings. */
export const LegalLayout = ({ backTo, title, updated, children }: LegalLayoutProps) => (
  <SiteLayout>
    <article className="container max-w-3xl py-12 md:py-16">
      <Link to={backTo.path} className="link">
        {backTo.label}
      </Link>
      <h1 className="h-page mt-5">{title}</h1>
      <p className="mt-4 text-muted-foreground">
        Last updated <time dateTime={updated}>{updated}</time>
      </p>
      <div className="mt-10">{children}</div>
    </article>
  </SiteLayout>
);

export const LegalSection = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="prose mt-10">
    <h2 className="!mt-0">{title}</h2>
    {children}
  </section>
);
