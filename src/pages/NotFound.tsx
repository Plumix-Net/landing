import { Link, useLocation } from "react-router-dom";
import { Seo } from "@/components/Seo";
import { PageHeader } from "@/components/site/PageHeader";
import { SiteLayout } from "@/components/site/SiteLayout";

const NotFound = () => (
  <SiteLayout>
    <Seo path={useLocation().pathname} />
    <div className="container py-20 md:py-28">
      <PageHeader title="Page not found">
        <p>The address may have changed. These cover most of the site:</p>
      </PageHeader>
      <p className="mt-6 flex flex-wrap gap-x-7 gap-y-2 text-lg">
        <Link className="link" to="/">Home</Link>
        <Link className="link" to="/docs">Docs</Link>
        <Link className="link" to="/controls">Widgets</Link>
        <Link className="link" to="/blog">Blog</Link>
      </p>
    </div>
  </SiteLayout>
);

export default NotFound;
