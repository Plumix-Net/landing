import { Link } from "react-router-dom";
import { Seo } from "@/components/Seo";
import { CodeBlock } from "@/components/site/CodeBlock";
import { DocsLayout, H2 } from "@/components/site/DocsLayout";
import { DIVERGENCES_URL } from "@/seo/routes";

const RULES: [dart: string, csharp: string][] = [
  ["class X extends StatelessWidget", "public sealed class X : StatelessWidget"],
  ["const X({super.key, this.a = 1})", "public X(int a = 1, Key? key = null) : base(key)"],
  ["final int a;", "public int A { get; }"],
  ["Widget build(BuildContext context)", "public override Widget Build(BuildContext context)"],
  ["setState(() { count++; })", "SetState(() => count++)"],
  ["assert(condition)", "a debug-only check that throws AssertionError"],
  ["EdgeInsets.all(8)", "EdgeInsets.All(8)"],
  ["children: [a, b]", "children: [a, b]"],
  ["class _Private", "internal class"],
  ["Paint()..color = c", "new Paint { Color = c }"],
];

const dartCode = `class Greeting extends StatelessWidget {
  const Greeting({super.key, required this.name});

  final String name;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.all(16),
      child: Text('Hello, $name'),
    );
  }
}`;

const csharpCode = `public sealed class Greeting : StatelessWidget
{
    public Greeting(string name, Key? key = null) : base(key)
    {
        Name = name;
    }

    public string Name { get; }

    public override Widget Build(BuildContext context)
    {
        return new Padding(
            insets: EdgeInsets.All(16),
            child: new Text($"Hello, {Name}"));
    }
}`;

const defaultsCode = `public static Color DefaultColor { get; } = Color.FromARGB(0xFF, 0x45, 0x5A, 0x64);

// Dart: const Placeholder({this.color = const Color(0xFF455A64)})
public Placeholder(Color? color = null, Key? key = null) : base(key)
{
    Color = color ?? DefaultColor;
}`;

const DocsFromFlutter = () => (
  <DocsLayout
    path="/docs/from-flutter"
    title="Moving from Flutter"
    intro="Widget names, constructor arguments and lifecycle methods are Flutter's. What changes is the language around them."
  >
    <Seo path="/docs/from-flutter" />

    <H2 id="example">The same widget twice</H2>
    <p>A small widget from a Flutter app:</p>
    <CodeBlock code={dartCode} language="dart" filename="greeting.dart" />
    <p>And its port:</p>
    <CodeBlock code={csharpCode} language="csharp" filename="Greeting.cs" />

    <H2 id="rules">Translation rules</H2>
    <p>These cover most widgets.</p>
    <div className="table-scroll" tabIndex={0}>
      <table>
        <thead>
          <tr>
            <th scope="col" className="text-dart">
              Dart
            </th>
            <th scope="col" className="text-csharp">
              C#
            </th>
          </tr>
        </thead>
        <tbody>
          {RULES.map(([dart, csharp]) => (
            <tr key={dart}>
              <td>
                <code>{dart}</code>
              </td>
              <td>{/^a /.test(csharp) ? csharp : <code>{csharp}</code>}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    <H2 id="differences">Where C# makes you differ</H2>
    <p>
      <strong>Object defaults.</strong> A C# optional parameter needs a compile-time constant. An object default becomes
      a nullable parameter with a static fallback:
    </p>
    <CodeBlock code={defaultsCode} language="csharp" />
    <p>
      <strong>Named constructors.</strong> <code>SizedBox.shrink()</code> becomes a static factory,{" "}
      <code>SizedBox.Shrink()</code>.
    </p>
    <p>
      <strong>No const widgets.</strong> C# has no <code>const</code> constructors. Keep a widget in a static field if
      you want the framework to see the same instance on every build.
    </p>
    <p>
      <strong>Futures and streams.</strong> A <code>Future</code> is a <code>Task</code>. In the Bloc port, streams are{" "}
      <code>IObservable&lt;T&gt;</code>.
    </p>

    <H2 id="packages">Your packages</H2>
    <p>
      Ports exist for <code>provider</code>, <code>bloc</code>, <code>slang</code>, Google and Apple sign-in and in-app
      purchases. They are on the <Link to="/packages#state">packages page</Link>. For anything else, use a .NET library
      or call the platform's .NET bindings from the platform project.
    </p>

    <H2 id="gaps">Check before you move an app</H2>
    <p>
      Video, camera and embedded native views do not work on Android and iOS yet. The{" "}
      <Link to="/status">status page</Link> lists the gaps, and the{" "}
      <a href={DIVERGENCES_URL} target="_blank" rel="noreferrer">
        divergence registry
      </a>{" "}
      records every known difference in behavior.
    </p>
    <p>
      For a longer example with a custom painter, read{" "}
      <Link to="/blog/port-flutter-widget-to-csharp">Porting a widget, line by line</Link>.
    </p>
  </DocsLayout>
);

export default DocsFromFlutter;
