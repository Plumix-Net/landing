import { Link } from "react-router-dom";
import { Seo } from "@/components/Seo";
import { CodeBlock } from "@/components/site/CodeBlock";
import { DocsLayout, H2 } from "@/components/site/DocsLayout";

const constraintsCode = `// RenderPadding.PerformLayout, as it ships in Plumix (Rendering/ShiftedBox.cs).
protected override void PerformLayout()
{
    BoxConstraints constraints = Constraints;
    EdgeInsets padding = ResolvedPadding;
    double horizontal = padding.Left + padding.Right;
    double vertical = padding.Top + padding.Bottom;
    if (Child == null)
    {
        Size = constraints.Constrain(new Size(horizontal, vertical));
        return;
    }

    BoxConstraints innerConstraints = constraints.Deflate(padding);
    Child.Layout(innerConstraints, parentUsesSize: true);
    var childParentData = (BoxParentData)Child.parentData!;
    childParentData.offset = new Offset(padding.Left, padding.Top);
    Size = constraints.Constrain(
        new Size(horizontal + Child.Size.Width, vertical + Child.Size.Height));
}`;

const DocsLayoutProtocol = () => {
  return (
    <DocsLayout
      path="/docs/layout"
      title="Layout protocol: constraints down, sizes up"
      intro={
        <>
          Layout in Plumix is a single-pass walk: <strong>constraints
          go down, sizes come up, the parent sets positions</strong>. It is Flutter's protocol,
          unchanged.
        </>
      }
    >
      <Seo path="/docs/layout" />

      <H2 id="one-pass">One pass, not a negotiation</H2>
      <p>
        A parent passes <code>BoxConstraints</code> — minimum and maximum width and height — to each
        child. The child picks a <code>Size</code> within those bounds and returns it. The parent
        then positions each child and reports its own size upward. No child ever asks its parent how
        much room it has; it is told, and it answers.
      </p>
      <p>
        Because there is exactly one downward and one upward step per render object, layout stays
        linear in the size of the tree. That property is what keeps rebuilding large subtrees on
        every state change practical.
      </p>

      <H2 id="constraints">Writing PerformLayout</H2>
      <p>
        A render object implements the protocol in <code>PerformLayout</code>, exactly as Flutter's{" "}
        <code>performLayout</code> does: read the incoming <code>Constraints</code>, deflate them
        for whatever space you consume, lay the child out, position it through its parent data, then
        set your own <code>Size</code> constrained to what the parent allowed. Here is{" "}
        <code>RenderPadding</code> from the framework itself:
      </p>
      <CodeBlock code={constraintsCode} language="csharp" filename="RenderPadding.cs" />
      <p>
        Pass <code>parentUsesSize: true</code> only when your own size actually depends on the
        child's. It is the signal the framework uses to decide how far a relayout has to propagate.
      </p>

      <H2 id="bounded">Bounded and unbounded axes</H2>
      <p>
        An axis is unbounded when its maximum is infinite — inside a scroll view along the scroll
        direction, for example. A child that wants to fill available space has nothing to fill, which
        is the source of the familiar "unbounded constraints" error. The usual fixes are the same as
        in Flutter: give the child an intrinsic size, wrap it in a box that imposes one, or use{" "}
        <code>Expanded</code> only where the main axis is genuinely bounded.
      </p>

      <H2 id="paint">After layout: paint and hit-test</H2>
      <p>
        Once sizes and offsets are settled, the render tree paints into layers, and hit-testing walks
        the same geometry in reverse to find which render object is under the pointer. Both phases
        belong to Plumix — the host only supplies the surface that the finished frame is drawn onto,
        as described on the{" "}
        <Link to="/docs/architecture">
          architecture page
        </Link>
        .
      </p>
      <p>
        The{" "}
        <Link to="/controls/core">
          core widgets
        </Link>{" "}
        list shows which boxes manipulate constraints directly — <code>SizedBox</code>,{" "}
        <code>OverflowBox</code>, <code>LimitedBox</code>, <code>UnconstrainedBox</code> and{" "}
        <code>FractionallySizedBox</code>.
      </p>
    </DocsLayout>
  );
};

export default DocsLayoutProtocol;
