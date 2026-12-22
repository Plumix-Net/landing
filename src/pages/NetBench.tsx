import { Link } from "react-router-dom";
import desktopCompare from "@/assets/netbench/desktop-compare.webp";
import { Seo } from "@/components/Seo";
import { CodeBlock } from "@/components/site/CodeBlock";
import { NetBenchScreens } from "@/components/site/NetBenchScreens";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import {
  NETBENCH_CONTACT_EMAIL,
  NETBENCH_ISSUES_URL,
  NETBENCH_RELEASES_URL,
  NETBENCH_REPO_URL,
  NETBENCH_STORES,
} from "@/netbench/app";

const useCases = [
  {
    title: "Capacity check before a release",
    desc: "Point a scenario at a new endpoint, raise concurrent users and watch where p95 and p99 start to bend. You get the throughput the service actually holds, not the one in the design doc.",
  },
  {
    title: "On-call sanity check from your phone",
    desc: "Paste a URL into Quick test, run a short burst and see RPS, p95 and error rate on one screen. Enough to tell \"prod is slow\" from \"my Wi-Fi is slow\" without opening a laptop.",
  },
  {
    title: "Before and after a deploy",
    desc: "Run the same scenario on the old and the new build and put the two reports side by side on the desktop. Regressions in latency or error rate show up as numbers, not impressions.",
  },
  {
    title: "Finding the breaking point",
    desc: "Ramp-up adds workers gradually over a set time, so you can see the moment latency climbs or errors appear instead of hitting the service with everything at once.",
  },
  {
    title: "Local and staging stands",
    desc: "Plain http:// targets work on Android and iOS too — local machines, VPN-only staging, containers on your LAN. Mobile platforms block cleartext by default; NetBench allows it on purpose.",
  },
  {
    title: "Realistic traffic, not just GET /",
    desc: "Each virtual user walks through a list of steps — any HTTP method, path, custom headers such as Authorization, a JSON body — with optional think time between iterations.",
  },
];

const metrics = [
  { name: "Throughput", desc: "Requests per second, live" },
  { name: "Latency p50 · p95 · p99", desc: "Percentiles from an HDR histogram" },
  { name: "Min · mean · max", desc: "Full latency spread for the run" },
  { name: "Error rate", desc: "Network failures and HTTP 4xx/5xx" },
  { name: "Status codes", desc: "Breakdown of every response code" },
  { name: "Active connections", desc: "Requests in flight right now" },
  { name: "Bytes received", desc: "Total response traffic" },
  { name: "Latency over time", desc: "Timeline chart in the report" },
];

const steps = [
  {
    title: "Describe the load",
    items: [
      "Target URL and a list of request steps",
      "Method, path, headers and JSON body per step",
      "Concurrent users and test duration",
      "Ramp-up and think time",
    ],
  },
  {
    title: "Run and watch",
    items: [
      "One async worker per virtual user",
      "Metrics refresh four times a second",
      "Stop at any moment — partial results are kept",
      "The UI stays smooth however hard the engine works",
    ],
  },
  {
    title: "Read the report",
    items: [
      "Summary of latency, throughput and errors",
      "Latency-over-time chart and status-code table",
      "Desktop: compare two runs side by side",
      "Export to JSON, CSV or HTML; copy a summary on mobile",
    ],
  },
];

const whyCSharp = [
  {
    title: "The tool must not be the bottleneck",
    desc: "A load generator that allocates per request ends up measuring its own garbage collector. In NetBench every result is a small readonly struct passed by reference, response bodies are drained into pooled buffers, and there is no LINQ on the hot path — so GC pressure stays flat and latency spikes belong to the server under test.",
  },
  {
    title: "Concurrency is a language feature",
    desc: "Hundreds of virtual users are plain async Tasks throttled by a SemaphoreSlim. Results flow through a bounded Channel<T> with a single reader, counters use Interlocked, and CancellationToken stops a run cleanly mid-flight. No thread-per-user, no callback soup — on a phone as well as on a workstation.",
  },
  {
    title: "One engine, every platform",
    desc: "The load engine, statistics and storage are one shared C# project. Desktop and browser get an Avalonia UI with MVVM; Android and iOS get a Plumix UI with Flutter-style widgets and Cubit state. The number you see on your phone comes from exactly the same code as the one on your desktop.",
  },
  {
    title: "Native performance on mobile",
    desc: "NetBench runs on .NET 11 on the device itself, not in a web view and not through a remote agent. JSON is source-generated, so the app trims cleanly and starts fast, and the same profiling tools you use for backend .NET code work here too.",
  },
];

const pipeline = [
  { title: "Virtual users", sub: "N async Tasks" },
  { title: "Channel<RequestResult>", sub: "bounded, single reader" },
  { title: "Aggregator", sub: "Interlocked + HDR histogram" },
  { title: "Snapshot", sub: "every 250 ms" },
  { title: "UI", sub: "Avalonia or Plumix" },
];

const platforms = [
  {
    name: "Android & iOS",
    ui: "Plumix — Flutter-style widgets on its native hosts",
    status: "App Store and Google Play",
  },
  {
    name: "Windows, macOS, Linux",
    ui: "Avalonia — XAML + MVVM, Native AOT",
    status: "Installers on GitHub Releases",
  },
  {
    name: "Browser",
    ui: "Avalonia on WebAssembly",
    status: "Build from source",
  },
];

const requestResultCode = `public readonly struct RequestResult
{
    public readonly long StartTimestampNs;
    public readonly long EndTimestampNs;
    public readonly int StatusCode;
    public readonly int BytesReceived;
    public readonly bool IsError;

    public long LatencyNs => EndTimestampNs - StartTimestampNs;
}

// Hot path: no allocation per request
_aggregator.Record(in result);
await _channel.Writer.WriteAsync(result, token);`;

const StoreButtons = () => (
  <div className="flex flex-wrap gap-3">
    {NETBENCH_STORES.map((s) =>
      s.url ? (
        <Button key={s.id} asChild>
          <a href={s.url} target="_blank" rel="noreferrer">
            {s.label}
          </a>
        </Button>
      ) : (
        <span key={s.id} className="inline-flex min-h-12 items-center rounded border border-dashed px-6">
          {s.label}: coming soon
        </span>
      )
    )}
  </div>
);

const split = "grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)]";

const NetBench = () => (
  <SiteLayout>
    <Seo path="/netbench" />

    <section className="container grid items-center gap-x-16 gap-y-12 py-12 md:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
      <div>
        <h1 className="h-page md:text-6xl">NetBench: HTTP load testing from your phone</h1>
        <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
          Hit an API with hundreds of concurrent users and watch throughput, latency percentiles and errors update live.
          Compare runs on the desktop, or check production from your phone while you're on call.
        </p>
        <div className="mt-7">
          <StoreButtons />
        </div>
        <p className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
          <a className="link" href={NETBENCH_RELEASES_URL} target="_blank" rel="noreferrer">
            Windows, macOS and Linux builds
          </a>
          <a className="link" href={NETBENCH_REPO_URL} target="_blank" rel="noreferrer">
            Source on GitHub
          </a>
        </p>
        <p className="mt-5 text-muted-foreground">Free. No account, no tracking.</p>
      </div>
      <NetBenchScreens eager />
    </section>

    <section className="border-t">
      <div className={`container py-16 md:py-24 ${split}`}>
        <div>
          <h2 className="h-section">What you test with it</h2>
          <p className="mt-4 text-muted-foreground">
            A load generator like k6, hey or wrk, with an interface. For backend developers, SRE and QA engineers.
          </p>
        </div>
        <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {useCases.map((u) => (
            <div key={u.title}>
              <dt className="text-lg font-bold">{u.title}</dt>
              <dd className="mt-1.5 leading-relaxed text-muted-foreground">{u.desc}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>

    <section className="bg-band">
      <div className="container py-16 md:py-24">
        <div className="max-w-2xl">
          <h2 className="h-section">Compare two runs on the desktop</h2>
          <p className="mt-4 text-muted-foreground">
            Put the reports of the old and the new build next to each other. Export any run to JSON, CSV or HTML.
          </p>
        </div>
        <img
          src={desktopCompare}
          alt="NetBench on macOS comparing two reports: throughput, p95 latency, errors and the latency distribution of each"
          width={1680}
          height={1093}
          loading="lazy"
          decoding="async"
          className="mt-10 h-auto w-full"
        />
      </div>
    </section>

    <section className="container py-16 md:py-24">
      <h2 className="h-section">Configure, run, read</h2>
      <ol className="mt-10 grid gap-x-10 gap-y-10 md:grid-cols-3">
        {steps.map((s) => (
          <li key={s.title} className="border-t-2 border-foreground pt-4">
            <h3 className="text-lg font-bold">{s.title}</h3>
            <ul className="mt-3 space-y-2 text-muted-foreground">
              {s.items.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
      <h3 className="mt-16 text-2xl font-bold tracking-tight">What gets measured</h3>
      <dl className="mt-5 grid gap-x-10 border-t border-foreground/60 sm:grid-cols-2">
        {metrics.map((m) => (
          <div key={m.name} className="flex flex-wrap justify-between gap-x-6 gap-y-0.5 border-b py-3">
            <dt className="font-bold">{m.name}</dt>
            <dd className="text-muted-foreground">{m.desc}</dd>
          </div>
        ))}
      </dl>
    </section>

    <section className="border-t">
      <div className="container py-16 md:py-24">
        <div className="max-w-3xl">
          <h2 className="h-section">How it is built</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            In a load generator the runtime shows up in the results, so the engine had to be careful C#.{" "}
            <Link className="link" to="/blog/how-we-built-netbench">
              How we built NetBench
            </Link>{" "}
            tells the whole story.
          </p>
        </div>
        <dl className="mt-10 grid gap-x-12 gap-y-9 md:grid-cols-2">
          {whyCSharp.map((w) => (
            <div key={w.title}>
              <dt className="text-lg font-bold">{w.title}</dt>
              <dd className="mt-1.5 max-w-[62ch] leading-relaxed text-muted-foreground">{w.desc}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-16 grid gap-x-12 gap-y-10 lg:grid-cols-2">
          <div>
            <h3 className="text-2xl font-bold tracking-tight">From a request to a pixel</h3>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Workers never touch the UI. Each result goes into lock-free counters and a histogram, and the screen gets
              one snapshot four times a second, at ten requests per second or ten thousand.
            </p>
            <ol className="mt-5 border-t border-foreground/60">
              {pipeline.map((p) => (
                <li key={p.title} className="flex flex-wrap justify-between gap-x-6 border-b py-3">
                  <span className="font-bold">{p.title}</span>
                  <span className="text-muted-foreground">{p.sub}</span>
                </li>
              ))}
            </ol>
          </div>
          <CodeBlock code={requestResultCode} language="csharp" filename="RequestResult.cs" className="self-start" />
        </div>

        <h3 className="mt-16 text-2xl font-bold tracking-tight">One engine, two interfaces</h3>
        <div className="table-scroll mt-4" tabIndex={0}>
          <table>
            <thead>
              <tr>
                <th scope="col">Platform</th>
                <th scope="col">Interface</th>
                <th scope="col">Get it</th>
              </tr>
            </thead>
            <tbody>
              {platforms.map((p) => (
                <tr key={p.name}>
                  <td className="font-bold">{p.name}</td>
                  <td>{p.ui}</td>
                  <td>{p.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <section className="border-t">
      <div className="container grid gap-x-12 gap-y-10 py-16 md:grid-cols-3 md:py-20">
        <div>
          <h2 className="text-xl font-bold">Your data stays on your device</h2>
          <p className="mt-2 leading-relaxed text-muted-foreground">
            No sign-up, analytics, ads or NetBench servers. Scenarios and reports are stored locally, and requests go
            only to the targets you configure.
          </p>
          <p className="mt-3">
            <Link className="link" to="/netbench/privacy">
              Privacy policy
            </Link>
          </p>
        </div>
        <div>
          <h2 className="text-xl font-bold">Test only what you're allowed to</h2>
          <p className="mt-2 leading-relaxed text-muted-foreground">
            NetBench generates real traffic. Without the owner's consent, load against a service can be a
            denial-of-service attack.
          </p>
          <p className="mt-3">
            <Link className="link" to="/netbench/terms">
              Terms of use
            </Link>
          </p>
        </div>
        <div id="support">
          <h2 className="text-xl font-bold">Support</h2>
          <p className="mt-2 leading-relaxed text-muted-foreground">
            Found a bug or missing a feature? Open an issue on GitHub, where NetBench is developed.
          </p>
          <p className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
            <a className="link" href={NETBENCH_ISSUES_URL} target="_blank" rel="noreferrer">
              Open an issue
            </a>
            {NETBENCH_CONTACT_EMAIL && (
              <a className="link" href={`mailto:${NETBENCH_CONTACT_EMAIL}`}>
                {NETBENCH_CONTACT_EMAIL}
              </a>
            )}
          </p>
        </div>
      </div>
    </section>
  </SiteLayout>
);

export default NetBench;
