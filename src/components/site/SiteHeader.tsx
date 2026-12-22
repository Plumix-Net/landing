import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { toggleTheme } from "@/lib/theme";
import { GITHUB_URL, PLUMIX_VERSION } from "@/seo/routes";
import { LogoMark } from "./Logo";

const links = [
  { to: "/docs", label: "Docs" },
  { to: "/controls", label: "Widgets" },
  { to: "/packages", label: "Packages" },
  { to: "/netbench", label: "NetBench" },
  { to: "/blog", label: "Blog" },
];

const navLink = ({ isActive }: { isActive: boolean }) =>
  cn(
    "flex min-h-11 items-center font-medium decoration-2 underline-offset-8 hover:underline",
    isActive && "underline decoration-link"
  );

export const SiteHeader = () => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b bg-background">
      <div className="container flex h-16 items-center gap-5">
        <Link to="/" className="flex min-h-11 items-center gap-2.5 text-xl font-extrabold tracking-tight">
          <LogoMark className="h-7 w-6" />
          Plumix
        </Link>
        <Link
          to="/changelog"
          className="text-sm text-muted-foreground hover:text-foreground hover:underline"
          title="Changelog"
        >
          {PLUMIX_VERSION}
        </Link>

        <nav aria-label="Main" className="ml-auto hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className={navLink}>
              {l.label}
            </NavLink>
          ))}
          <a href={GITHUB_URL} target="_blank" rel="noreferrer" className={navLink({ isActive: false })}>
            GitHub
          </a>
        </nav>

        <div className="ml-auto flex items-center md:ml-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Switch between light and dark theme"
            className="inline-flex h-11 w-11 items-center justify-center text-muted-foreground hover:text-foreground"
          >
            {/* Both icons are rendered; CSS picks one, so hydration never disagrees. */}
            <Moon className="h-5 w-5 dark:hidden" />
            <Sun className="hidden h-5 w-5 dark:block" />
          </button>
          <button
            type="button"
            className="-mr-2.5 inline-flex h-11 w-11 items-center justify-center md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Main" className="container flex flex-col border-t py-3 text-lg md:hidden">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className={navLink}>
              {l.label}
            </NavLink>
          ))}
          <a href={GITHUB_URL} target="_blank" rel="noreferrer" className={navLink({ isActive: false })}>
            GitHub
          </a>
        </nav>
      )}
    </header>
  );
};
