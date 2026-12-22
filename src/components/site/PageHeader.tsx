import { ReactNode } from "react";

/** Title block shared by every page that is not the homepage or a document. */
export const PageHeader = ({ title, children }: { title: string; children?: ReactNode }) => (
  <header className="max-w-3xl">
    <h1 className="h-page">{title}</h1>
    {children && <div className="mt-5 text-lg leading-relaxed text-muted-foreground">{children}</div>}
  </header>
);
