import { Fragment } from "react";
import { Link } from "react-router-dom";
import { Seo } from "@/components/Seo";
import { CopyButton } from "@/components/site/CodeBlock";
import { PageHeader } from "@/components/site/PageHeader";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PACKAGE_GROUPS, installCommand, nugetUrl } from "@/packages";

const Packages = () => (
  <SiteLayout>
    <Seo path="/packages" />
    <div className="container py-12 md:py-16">
      <PageHeader title="Packages">
        <p>
          Everything is on NuGet. A package carries the version of what it ports, so Plumix 3.47.0 is a port of Flutter
          3.47.0. Packages that install with <code>--prerelease</code> do not match their original in full yet. The <Link className="link" to="/docs">template</Link> adds the ones a new app needs.
        </p>
      </PageHeader>

      {PACKAGE_GROUPS.map((group) => (
        <section
          key={group.id}
          id={group.id}
          className="mt-14 grid gap-x-12 gap-y-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)]"
        >
          <div>
            <h2 className="text-2xl font-bold tracking-tight">{group.title}</h2>
            <p className="mt-2 text-[0.95rem] text-muted-foreground">{group.intro}</p>
          </div>
          <ul className="border-t border-foreground/60">
            {group.packages.map((p) => (
              <li key={p.name} className="grid gap-x-8 gap-y-3 border-b py-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
                <div>
                  <h3 className="font-bold">
                    <a className="hover:underline" href={nugetUrl(p)} target="_blank" rel="noreferrer">
                      {p.name}
                    </a>
                  </h3>
                  <p className="mt-1 text-[0.95rem]">{p.desc}</p>
                  {p.ports && <p className="mt-1 text-sm text-muted-foreground">Ports {p.ports}</p>}
                </div>
                <div className="flex min-w-0 items-center gap-4 self-start rounded bg-code px-3 py-1.5">
                  <code className="min-w-0 flex-1 font-mono text-[13px]">
                    {/* Break between words only: "--" alone at a line end reads as a typo. */}
                    {installCommand(p).split(" ").map((word, i) => (
                      <Fragment key={i}>
                        {i > 0 && " "}
                        <span className="whitespace-nowrap">{word}</span>
                      </Fragment>
                    ))}
                  </code>
                  <CopyButton text={installCommand(p)} />
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  </SiteLayout>
);

export default Packages;
