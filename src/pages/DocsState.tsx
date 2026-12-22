import { Link } from "react-router-dom";
import { Seo } from "@/components/Seo";
import { CodeBlock } from "@/components/site/CodeBlock";
import { DocsLayout, H2 } from "@/components/site/DocsLayout";

const stateCode = `public sealed class Counter : StatefulWidget
{
    public override State CreateState() => new _CounterState();
}

internal sealed class _CounterState : State<Counter>
{
    private int _count;

    public override Widget Build(BuildContext context)
    {
        return new Column(
            children:
            [
                new Text($"Count: {_count}"),
                new TextButton(
                    onPressed: () => SetState(() => _count++),
                    child: new Text("Increment")
                )
            ]
        );
    }
}`;

const lifecycleCode = `internal sealed class _FeedState : State<Feed>
{
    public override void InitState()
    {
        base.InitState();
        // Runs once, before the first Build.
    }

    public override void DidUpdateWidget(Feed oldWidget)
    {
        base.DidUpdateWidget(oldWidget);
        // The parent rebuilt with a new widget; this State survived.
        if (oldWidget.Url != Widget.Url) Reload();
    }

    public override void Dispose()
    {
        // Element is leaving the tree — release subscriptions here.
        base.Dispose();
    }
}`;

const DocsState = () => {
  return (
    <DocsLayout
      path="/docs/state"
      title="Stateful widgets in C#"
      intro={
        <>
          Widgets are immutable, so mutable data lives one level down — in a{" "}
          <code>State&lt;T&gt;</code> object owned by the element rather than by the widget.
        </>
      }
    >
      <Seo path="/docs/state" />

      <H2 id="setstate">State&lt;T&gt; and SetState</H2>
      <p>
        A <code>StatefulWidget</code> is still an immutable description. What persists across
        rebuilds is the <code>State&lt;T&gt;</code> it creates. Calling <code>SetState</code> mutates
        your fields and marks the element dirty; the framework rebuilds it on the next frame.
      </p>
      <CodeBlock code={stateCode} language="csharp" filename="Counter.cs" />
      <p>
        Mutating a field without <code>SetState</code> changes your data but never schedules a
        rebuild — the same footgun as in Flutter, with the same fix.
      </p>

      <H2 id="lifecycle">Lifecycle hooks</H2>
      <p>
        Because the element decides whether to update or recreate, a <code>State</code> can outlive
        many widget instances. The hooks below tell you which is happening.
      </p>
      <CodeBlock code={lifecycleCode} language="csharp" filename="FeedState.cs" />
      <ul>
        <li>
          <code>InitState</code> — once per State, before the first build.
        </li>
        <li>
          <code>DidUpdateWidget</code> — the parent rebuilt and supplied a new widget of the same
          type and key; compare old and new to decide what to refresh.
        </li>
        <li>
          <code>Dispose</code> — the element is unmounted; release timers, subscriptions and
          handles here.
        </li>
      </ul>

      <H2 id="hot-reload">Hot reload keeps your state</H2>
      <p>
        Running under <code>dotnet watch</code>, an edit rebuilds the widget tree while existing{" "}
        <code>State</code> objects stay alive. Counters keep counting, scroll positions hold, and
        you land back on the same screen instead of restarting the app and navigating there again.
      </p>

      <H2 id="inherited">Sharing state down the tree</H2>
      <p>
        For data many widgets need — a theme, a locale, a signed-in user —{" "}
        <code>InheritedWidget</code> propagates values downward with dependency tracking, so only the
        elements that actually read the value rebuild when it changes. It is listed in the{" "}
        <Link to="/controls/core">
          core widget catalog
        </Link>{" "}
        alongside the rest of the foundational set.
      </p>
    </DocsLayout>
  );
};

export default DocsState;
