import { Link } from "react-router-dom";
import { Seo } from "@/components/Seo";
import { CodeBlock } from "@/components/site/CodeBlock";
import { LayerDiagram } from "@/components/site/LayerDiagram";
import { NetBenchScreens } from "@/components/site/NetBenchScreens";
import { ParallelText } from "@/components/site/ParallelText";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { NETBENCH_APP_STORE_URL, NETBENCH_GOOGLE_PLAY_URL } from "@/netbench/app";
import { DIVERGENCES_URL, FAQ, GITHUB_URL } from "@/seo/routes";

const createApp = `dotnet new install Plumix.Templates
dotnet new plumix-app -n HelloPlumix
cd HelloPlumix
dotnet run --project HelloPlumix.Desktop`;

const Index = () => (
  <SiteLayout>
    <Seo path="/" />

    <section className="container grid items-end gap-x-16 gap-y-7 pb-12 pt-12 md:pt-20 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
      <h1 className="text-[clamp(2.6rem,6vw,5rem)] font-extrabold leading-none tracking-[-0.035em]">
        Flutter's framework, ported to C# file by file
      </h1>
      <div>
        <p className="text-lg text-muted-foreground">
          Write apps for Android, iOS, desktop and the browser with the widgets, state and layout rules you know from
          Flutter, on .NET 11.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Button asChild>
            <Link to="/docs">Create an app</Link>
          </Button>
          <a href="#netbench" className="link inline-flex min-h-11 items-center font-bold">
            See one in the stores
          </a>
        </div>
      </div>
    </section>

    <section className="bg-band">
      <div className="container pb-6">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 py-6">
          <h2 className="text-xl font-bold">The Spacer widget in both frameworks</h2>
          <div className="flex flex-wrap gap-x-6 gap-y-1">
            <a
              className="link"
              href={`${GITHUB_URL}/blob/main/src/Plumix/Widgets/Spacer.cs`}
              target="_blank"
              rel="noreferrer"
            >
              Spacer.cs on GitHub
            </a>
            <Link className="link" to="/docs/from-flutter">
              All the translation rules
            </Link>
          </div>
        </div>
        <ParallelText />
      </div>
    </section>

    <section className="container grid gap-x-16 gap-y-8 py-20 md:py-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)]">
      <h2 className="h-section">How we know it behaves like Flutter</h2>
      <dl className="grid gap-y-7">
        <div className="border-t-2 border-foreground pt-4">
          <dt className="text-xl font-bold">About 12,800 tests</dt>
          <dd className="mt-1.5 text-muted-foreground">
            Many are Flutter's own test files, ported together with the widget they cover.
          </dd>
        </div>
        <div className="border-t-2 border-foreground pt-4">
          <dt className="text-xl font-bold">Every known difference is written down</dt>
          <dd className="mt-1.5 text-muted-foreground">
            The{" "}
            <a className="link" href={DIVERGENCES_URL} target="_blank" rel="noreferrer">
              divergence registry
            </a>{" "}
            says what differs from Flutter, why, and what would close the gap.
          </dd>
        </div>
        <div className="border-t-2 border-foreground pt-4">
          <dt className="text-xl font-bold">The version names the Flutter release</dt>
          <dd className="mt-1.5 text-muted-foreground">
            Plumix 3.47.0 ports Flutter 3.47.0. It stays a preview until the port matches in full.{" "}
            <Link className="link" to="/status">
              See what is left
            </Link>
            .
          </dd>
        </div>
      </dl>
    </section>

    <section className="border-t">
      <div className="container grid gap-x-16 gap-y-8 py-20 md:py-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)]">
        <div>
          <h2 className="h-section">One widget tree, every platform</h2>
          <p className="mt-5 text-muted-foreground">
            Plumix does its own layout and painting, so a screen looks and behaves the same wherever it runs. There are
            no native or Avalonia controls underneath.
          </p>
          <p className="mt-4">
            <Link className="link" to="/docs/platforms">
              Platform requirements
            </Link>
          </p>
        </div>
        <LayerDiagram />
      </div>
    </section>

    <section id="netbench" className="bg-[#14141b] text-white dark:bg-band">
      <div className="container grid items-center gap-x-16 gap-y-10 py-20 md:py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        <div>
          <h2 className="h-section">NetBench is a Plumix app you can install today</h2>
          <p className="mt-5 text-[#cfd0da]">
            An HTTP load tester written in C#. These phone screens are Plumix widgets. The desktop version shares the
            engine and has an Avalonia interface.
          </p>
          <div className="mt-6 flex flex-wrap gap-x-7 gap-y-1 font-bold [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center [&_a]:text-[#cdb9fa] [&_a]:underline [&_a]:decoration-[#cdb9fa]/40 [&_a]:underline-offset-4 hover:[&_a]:decoration-[#cdb9fa]">
            <a href={NETBENCH_APP_STORE_URL} target="_blank" rel="noreferrer">
              App Store
            </a>
            <a href={NETBENCH_GOOGLE_PLAY_URL} target="_blank" rel="noreferrer">
              Google Play
            </a>
            <Link to="/netbench">About the app</Link>
            <Link to="/blog/how-we-built-netbench">How it was built</Link>
          </div>
        </div>
        <NetBenchScreens />
      </div>
    </section>

    <section className="container grid gap-x-16 gap-y-8 py-20 md:py-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)]">
      <div>
        <h2 className="h-section">Create an app</h2>
        <p className="mt-5 text-muted-foreground">
          You need the .NET 11 SDK. Android also needs its workload and JDK 17, iOS needs a Mac with Xcode.
        </p>
      </div>
      <div className="min-w-0">
        <CodeBlock code={createApp} language="bash" filename="Terminal" />
        <div className="mt-5 flex flex-wrap gap-x-7 gap-y-1">
          <Link className="link inline-flex min-h-11 items-center" to="/docs">
            Getting started
          </Link>
          <Link className="link inline-flex min-h-11 items-center" to="/controls">
            Browse the widgets
          </Link>
          <Link className="link inline-flex min-h-11 items-center" to="/packages">
            All packages
          </Link>
        </div>
      </div>
    </section>

    {/* Mirrored into FAQPage structured data via src/seo/routes.ts. Native <details>
        keeps the answers in the DOM whether open or closed. */}
    <section className="border-t">
      <div className="container grid gap-x-16 gap-y-8 py-20 md:py-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)]">
        <h2 className="h-section">Questions</h2>
        <div>
          {FAQ.map((item) => (
            <details key={item.q} className="group border-b first:border-t">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-3 [&::-webkit-details-marker]:hidden">
                <h3 className="text-lg font-bold">{item.q}</h3>
                <span aria-hidden className="text-2xl leading-none text-link group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="max-w-[68ch] pb-6 leading-relaxed text-muted-foreground">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  </SiteLayout>
);

export default Index;
