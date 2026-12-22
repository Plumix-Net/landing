import { Link } from "react-router-dom";
import { GITHUB_URL } from "@/seo/routes";

const columns: { title: string; links: { label: string; to: string }[] }[] = [
  {
    title: "Learn",
    links: [
      { label: "Getting started", to: "/docs" },
      { label: "Moving from Flutter", to: "/docs/from-flutter" },
      { label: "Widgets", to: "/controls" },
      { label: "Packages", to: "/packages" },
    ],
  },
  {
    title: "Project",
    links: [
      { label: "Status", to: "/status" },
      { label: "Changelog", to: "/changelog" },
      { label: "GitHub", to: GITHUB_URL },
      { label: "NuGet", to: "https://www.nuget.org/packages/Plumix/" },
    ],
  },
  {
    title: "News",
    links: [
      { label: "Blog", to: "/blog" },
      { label: "RSS", to: "/blog/rss.xml" },
      { label: "Telegram", to: "https://t.me/egorozh_public" },
    ],
  },
  {
    title: "NetBench",
    links: [
      { label: "About the app", to: "/netbench" },
      { label: "Support", to: "/netbench#support" },
      { label: "Privacy policy", to: "/netbench/privacy" },
      { label: "Terms of use", to: "/netbench/terms" },
    ],
  },
];

const FooterLink = ({ label, to }: { label: string; to: string }) => {
  const className = "inline-flex min-h-9 items-center text-muted-foreground hover:text-foreground hover:underline";
  // Anchors and files are not client-side routes; external links open in a new tab.
  if (/^https?:/.test(to)) {
    return (
      <a href={to} target="_blank" rel="noreferrer" className={className}>
        {label}
      </a>
    );
  }
  return /[#.]/.test(to) ? (
    <a href={to} className={className}>
      {label}
    </a>
  ) : (
    <Link to={to} className={className}>
      {label}
    </Link>
  );
};

export const SiteFooter = () => (
  <footer className="bg-band">
    <div className="container py-12">
      <nav aria-label="Footer" className="grid grid-cols-2 gap-8 md:grid-cols-4">
        {columns.map((c) => (
          <div key={c.title}>
            <h2 className="font-bold">{c.title}</h2>
            <ul className="mt-2">
              {c.links.map((l) => (
                <li key={l.to}>
                  <FooterLink {...l} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
      <p className="mt-10 border-t border-band-line pt-6 text-sm text-muted-foreground">
        MIT licensed, © {new Date().getFullYear()} Plumix-Net.
      </p>
    </div>
  </footer>
);
