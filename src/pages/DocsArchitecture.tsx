import { Link } from "react-router-dom";
import { Seo } from "@/components/Seo";
import { CodeBlock } from "@/components/site/CodeBlock";
import { DocsLayout, H2 } from "@/components/site/DocsLayout";

const elementCode = `// A widget is a description, not an instance. Creating one is cheap —
// the framework decides whether it needs a new element behind it.
public sealed class Badge : StatelessWidget
{
    public Badge(string label) => Label = label;

    public string Label { get; }

    public override Widget Build(BuildContext context) =>
        new Container(
            padding: EdgeInsets.Symmetric(horizontal: 8, vertical: 4),
            child: new Text(Label)
        );
}`;

const trees = [
  {
    name: "Widget",
    role: "Immutable configuration",
    detail:
      "A plain, throwaway description of what the UI should look like. Rebuilt constantly; never holds mutable state.",
  },
  {
    name: "Element",
    role: "Mutable instance, owns lifecycle",
    detail:
      "Long-lived. Holds the position in the tree, the BuildContext, and any State. Decides whether an incoming widget updates it in place or replaces it.",
  },
  {
    name: "RenderObject",
    role: "Layout, paint, hit-test",
    detail:
      "Does the actual geometric work. Receives constraints, reports a size, paints into the layer tree, and answers hit-tests.",
  },
];

const DocsArchitecture = () => {
  return (
    <DocsLayout
      path="/docs/architecture"
      title="Widget, Element, RenderObject in C#"
      intro={
        <>
          Plumix ports Flutter's three-tree architecture to .NET rather than approximating it. This
          page explains what each tree is responsible for, and why the split matters when you write
          or port a control.
        </>
      }
    >
      <Seo path="/docs/architecture" />

      <H2 id="three-trees">Three trees, three jobs</H2>
      <p>
        Most UI frameworks have one tree of long-lived, mutable control objects. Flutter — and
        therefore Plumix — splits that responsibility three ways, which is what makes rebuilding the
        entire UI on every state change affordable.
      </p>
      <div className="table-scroll" tabIndex={0}>
        <table>
          <thead>
            <tr>
              <th scope="col">Tree</th>
              <th scope="col">Role</th>
              <th scope="col">What it does</th>
            </tr>
          </thead>
          <tbody>
            {trees.map((t) => (
              <tr key={t.name}>
                <td className="font-bold">{t.name}</td>
                <td>{t.role}</td>
                <td>{t.detail}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <H2 id="widgets">Widgets are cheap descriptions</H2>
      <p>
        Because a widget is immutable and holds no lifecycle, constructing one costs almost nothing.
        You are allowed to rebuild large subtrees on every frame; the framework diffs the result
        against the element tree and only touches what actually changed.
      </p>
      <CodeBlock code={elementCode} language="csharp" filename="Badge.cs" />

      <H2 id="reconciliation">Update or recreate</H2>
      <p>
        Each widget produces an element via <code>CreateElement()</code>. When a parent rebuilds, the
        existing element compares the new widget against the old one and takes one of two paths:
      </p>
      <ul>
        <li>
          <strong>Update in place</strong> — the runtime type and{" "}
          <code>Key</code> match. The element keeps its identity, its <code>State</code> and its
          render object, and only the changed properties propagate downward.
        </li>
        <li>
          <strong>Recreate</strong> — the type or key differs. The old
          element is unmounted, its state disposed, and a fresh subtree is built.
        </li>
      </ul>
      <p>
        This is why keys matter when reordering a list: without them, position alone decides
        matching, and state follows the slot rather than the item.
      </p>

      <H2 id="render-objects">Where the host fits</H2>
      <p>
        The host is infrastructure, not a UI layer: Plumix's native hosts on Android and iOS, which
        render through Impeller as Flutter's engine does, and Avalonia on desktop and in the
        browser. It supplies the window or view, the platform lifecycle, raw input events and a
        GPU-backed drawing surface. Once a frame begins, the measure, arrange and paint decisions
        are made entirely by Plumix render objects — so a control ported from Flutter lays out the
        way its Flutter original does, whichever host draws it.
      </p>
      <p>
        Continue with the{" "}
        <Link to="/docs/layout">
          layout protocol
        </Link>{" "}
        to see how constraints and sizes flow through that render tree, or{" "}
        <Link to="/docs/state">
          stateful widgets
        </Link>{" "}
        for where mutable data lives.
      </p>
    </DocsLayout>
  );
};

export default DocsArchitecture;
