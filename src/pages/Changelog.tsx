import { Seo } from "@/components/Seo";
import { PageHeader } from "@/components/site/PageHeader";
import { proseComponents } from "@/components/site/Prose";
import { SiteLayout } from "@/components/site/SiteLayout";
import { useContent } from "@/content/registry";

/**
 * content/changelog.md is the framework's own CHANGELOG.md, copied by
 * `npm run sync:changelog`, so release notes have one source of truth.
 */
const Changelog = () => {
  const Content = useContent("/changelog");

  return (
    <SiteLayout>
      <Seo path="/changelog" />
      <div className="container py-12 md:py-16">
        <PageHeader title="Changelog">
          <p>
            Every Plumix release, newest first. Ports name their Dart source file, and every breaking change is listed
            by name.
          </p>
        </PageHeader>
        <div className="prose mt-10 max-w-3xl [overflow-wrap:anywhere]">
          {Content ? <Content components={proseComponents} /> : <p className="text-muted-foreground">Loading…</p>}
        </div>
      </div>
    </SiteLayout>
  );
};

export default Changelog;
