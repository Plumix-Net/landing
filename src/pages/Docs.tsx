import { Link } from "react-router-dom";
import { Seo } from "@/components/Seo";
import { CodeBlock } from "@/components/site/CodeBlock";
import { DocsLayout, H2 } from "@/components/site/DocsLayout";

const setupCode = `dotnet new install Plumix.Templates
dotnet new plumix-app -n HelloPlumix
cd HelloPlumix
dotnet run --project HelloPlumix.Desktop`;

const appCode = `using Plumix.Material;
using Plumix.Widgets;

namespace HelloPlumix;

// HelloPlumix/MyApp.cs — the widgets every platform shares.
public sealed class MyApp : StatelessWidget
{
    public override Widget Build(BuildContext context)
    {
        return new MaterialApp(
            home: new Scaffold(
                appBar: new AppBar(title: new Text("Hello, Plumix")),
                body: new Center(
                    child: new Text("Welcome to the Flutter model in C#.")
                )
            )
        );
    }
}`;

const hostsCode = `// HelloPlumix.Desktop — an Avalonia window.
public sealed class App : PlumixApplication
{
    protected override Widget CreateRootWidget() => new MyApp();
}

// HelloPlumix.Android — Plumix's native host, rendering through Impeller.
public sealed class MainActivity : PlumixActivity
{
    protected override Widget CreateApp() => new MyApp();
}

// HelloPlumix.iOS — Plumix's native host, rendering through Impeller on Metal.
public sealed class MainViewController : PlumixViewController
{
    protected override Widget CreateApp() => new MyApp();
}`;

const Docs = () => {
  return (
    <DocsLayout
      path="/docs"
      title="Getting started with Plumix"
      intro={
        <>
          Plumix is a port of Flutter's framework to .NET. This guide takes you from{" "}
          <code>dotnet new</code> to your first widget tree rendered on screen.
        </>
      }
    >
      <Seo path="/docs" />

      <H2 id="overview">What Plumix is</H2>
      <p>
        Plumix mirrors Flutter's three-tree architecture in C#. You describe the UI as a tree of
        immutable <strong>Widgets</strong>. The framework instantiates a
        parallel tree of mutable <strong>Elements</strong>, which in turn
        manage <strong>RenderObjects</strong> that perform layout, paint
        and hit-testing.
      </p>
      <p>
        A host provides the window or view, input events and a GPU-backed surface. On Android and
        iOS that is Plumix's own host, which renders through Impeller as Flutter's engine does; on
        desktop and in the browser it is Avalonia. Everything above that surface is owned by Plumix,
        which is what separates it from a wrapper library: there is no second control set
        underneath translating your widgets into someone else's layout system.
      </p>
      <p>
        If you have written Flutter before, the payoff is that porting a Dart widget to C# is closer
        to translation than to a rewrite. If you haven't, Plumix is still a normal declarative UI
        framework — no XAML, no code-behind, just C#.{" "}
        <Link to="/docs/architecture">
          The architecture page
        </Link>{" "}
        explains the three trees in detail.
      </p>

      <H2 id="install">Installation</H2>
      <p>
        Plumix targets <code>net11.0</code>, so you need the .NET 11 SDK. Install the project
        template and create an app; it targets the Plumix version the template was released with:
      </p>
      <CodeBlock code={setupCode} language="bash" filename="terminal" />
      <p>
        Android needs the <code>android</code> workload and JDK 17 or newer, iOS needs macOS with
        Xcode and the <code>ios</code> workload. Leave a platform out with{" "}
        <code>--android false</code>, <code>--ios false</code> or <code>--desktop false</code>.
      </p>
      <p>
        <code>Plumix</code> alone is enough for the core widget set. Add{" "}
        <code>Plumix.Material</code> for Material Design 3 controls, or{" "}
        <code>Plumix.Cupertino</code> for iOS-style ones — see the{" "}
        <Link to="/controls">
          widget index
        </Link>{" "}
        for what ships in each.
      </p>

      <H2 id="first-app">Your first app</H2>
      <p>
        The template puts the widgets in a shared project. Compose a simple Material scaffold
        there:
      </p>
      <CodeBlock code={appCode} language="csharp" filename="MyApp.cs" />
      <p>
        Each platform project is a thin host that only creates the root widget:
      </p>
      <CodeBlock code={hostsCode} language="csharp" filename="hosts" />
      <p>
        Run the desktop project with <code>dotnet watch</code> rather than <code>dotnet run</code>.
        Hot reload preserves <code>State</code> across edits, so counters and scroll positions
        survive while the widget tree rebuilds — the workflow Flutter developers expect. Start the
        mobile projects with <code>dotnet build -t:Run</code>.
      </p>
      <p>
        The Android and iOS hosts are ports of Flutter's engine embeddings — text input, keyboard,
        accessibility, platform channels, state restoration — without Avalonia.
      </p>

      <H2 id="next">Where to go next</H2>
      <ul>
        <li>
          <Link to="/docs/from-flutter">Moving from Flutter</Link>: how Dart turns into C#, rule by rule.
        </li>
        <li>
          <Link to="/docs/architecture">Architecture</Link>: the three trees, and when an element updates or is
          recreated.
        </li>
        <li>
          <Link to="/docs/state">Stateful widgets</Link>: where mutable state lives and what triggers a rebuild.
        </li>
        <li>
          <Link to="/docs/platforms">Platforms</Link>: what each platform project needs, and how to publish with Native
          AOT.
        </li>
      </ul>
    </DocsLayout>
  );
};

export default Docs;
