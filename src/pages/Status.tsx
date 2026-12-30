import { Link } from "react-router-dom";
import { Seo } from "@/components/Seo";
import { PageHeader } from "@/components/site/PageHeader";
import { SiteLayout } from "@/components/site/SiteLayout";
import { DIVERGENCES_URL, GITHUB_URL } from "@/seo/routes";

const READY = [
  "A stable API. It stays compatible until Plumix moves to the next Flutter release.",
  "The widget, element and render layers, gestures, focus, navigation, scrolling and slivers.",
  "Every widget family in Flutter's Material and Cupertino libraries.",
  "Android and iOS hosts with text input, autofill, accessibility and state restoration ported from Flutter's engine.",
  "Hot reload under dotnet watch, with state preserved.",
  "Native AOT on Android and iOS.",
];

const MISSING = [
  "Video, camera and embedded native views on Android and iOS. The native hosts have no external textures yet.",
  "Vulkan on Android. Impeller draws through OpenGL ES.",
  "Apple Pencil handwriting (Scribble) in text fields on iOS.",
  "Most of pub.dev. Ports exist for provider, bloc, slang, sign-in and in-app purchases, all release candidates for now.",
];

const MEASUREMENTS = [
  { what: "APK size", before: "36.2 MB", now: "25.7 MB" },
  { what: "First frame, warm start (median of 10)", before: "1,086 ms", now: "638 ms" },
  { what: "Dropped frames per scroll run", before: "13–23", now: "1–3" },
  { what: "Time between frames, p90", before: "33.6–50.0 ms", now: "16.9 ms" },
];

const Column = ({ title, items }: { title: string; items: string[] }) => (
  <section>
    <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
    <ul className="mt-4 border-t border-foreground/60">
      {items.map((t) => (
        <li key={t} className="border-b py-3.5 leading-relaxed">
          {t}
        </li>
      ))}
    </ul>
  </section>
);

const Status = () => (
  <SiteLayout>
    <Seo path="/status" />
    <div className="container py-12 md:py-16">
      <PageHeader title="Status">
        <p>
          Plumix is stable since 3.47.0. NetBench, built on it, is on the App Store and Google Play. This page says what
          you can rely on and what would stop you.
        </p>
      </PageHeader>

      <div className="mt-12 grid gap-12 lg:grid-cols-2">
        <Column title="Ready to build on" items={READY} />
        <Column title="Not there yet" items={MISSING} />
      </div>

      <section className="mt-16 grid gap-x-12 gap-y-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Measured on a phone</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            The sample gallery on a Pixel 4a 5G, Release build. It compares Plumix's native Android host with its
            earlier Avalonia-based one, not with MAUI or Flutter.
          </p>
        </div>
        <div>
          <div className="table-scroll" tabIndex={0}>
            <table>
              <thead>
                <tr>
                  <th scope="col">Android</th>
                  <th scope="col">Avalonia host</th>
                  <th scope="col">Impeller host</th>
                </tr>
              </thead>
              <tbody>
                {MEASUREMENTS.map((m) => (
                  <tr key={m.what}>
                    <td>{m.what}</td>
                    <td>{m.before}</td>
                    <td className="font-bold">{m.now}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            The first launch after an install compiles shaders and takes 1,120–1,260 ms. There are no iPhone numbers
            yet.
          </p>
        </div>
      </section>

      <section className="mt-16 max-w-3xl">
        <h2 className="text-2xl font-bold tracking-tight">What comes next</h2>
        <p className="mt-3 leading-relaxed">
          Plumix 3.50.4, Plumix.Material 1.14.0 and Plumix.Cupertino 1.1.8 match the releases they port. A
          package takes a new version when a newer upstream release is ported, and breaking changes come only then. Our
          own fixes add a fourth number, as in 3.50.4.1. The open work is in the hosts, native views first.
        </p>
        <p className="mt-4 flex flex-wrap gap-x-7 gap-y-2">
          <a className="link" href={`${GITHUB_URL}/blob/main/docs/FRAMEWORK_PLAN.md`} target="_blank" rel="noreferrer">
            Framework plan
          </a>
          <a className="link" href={DIVERGENCES_URL} target="_blank" rel="noreferrer">
            Differences from Flutter
          </a>
          <Link className="link" to="/changelog">
            Changelog
          </Link>
        </p>
      </section>
    </div>
  </SiteLayout>
);

export default Status;
