import { Link } from "react-router-dom";
import { Seo } from "@/components/Seo";
import { CodeBlock } from "@/components/site/CodeBlock";
import { DocsLayout, H2 } from "@/components/site/DocsLayout";

const modelCode = `using Plumix.Foundation;

public class CounterModel : ChangeNotifier
{
    public int Count { get; private set; }

    public void Increment()
    {
        Count++;
        NotifyListeners();
    }
}`;

const provideCode = `new ChangeNotifierProvider<CounterModel>(
    create: _ => new CounterModel(),
    child: new MyApp())`;

const readCode = `// In Build: subscribes, so the widget rebuilds on change.
var counter = context.Watch<CounterModel>();

// Subscribes to one value: rebuilds only when it changes.
var isEven = context.Select((CounterModel model) => model.Count % 2 == 0);

// In a callback: reads once, no subscription.
context.Read<CounterModel>().Increment();`;

const cubitCode = `using Plumix.Bloc;

public sealed class CounterCubit() : Cubit<int>(0)
{
    public void Increment() => Emit(State + 1);
}`;

const blocCode = `new BlocProvider<CounterCubit>(
    create: _ => new CounterCubit(),
    child: new BlocBuilder<CounterCubit, int>(
        builder: (context, count) => new Text($"Count: {count}")))`;

const DocsStateManagement = () => (
  <DocsLayout
    path="/docs/state-management"
    title="State management"
    intro={
      <>
        <code>SetState</code> is enough while one widget owns the data. Once several screens need it, use a port of
        provider or bloc.
      </>
    }
  >
    <Seo path="/docs/state-management" />

    <H2 id="choose">Which one to use</H2>
    <div className="table-scroll" tabIndex={0}>
      <table>
        <thead>
          <tr>
            <th scope="col">You have</th>
            <th scope="col">Use</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>State that one widget owns</td>
            <td>
              <Link to="/docs/state">State&lt;T&gt; and SetState</Link>
            </td>
          </tr>
          <tr>
            <td>A model that several widgets listen to</td>
            <td>Plumix.Provider</td>
          </tr>
          <tr>
            <td>Many screens, or logic you want to test without UI</td>
            <td>Plumix.Bloc</td>
          </tr>
        </tbody>
      </table>
    </div>

    <H2 id="provider">Provider</H2>
    <CodeBlock code="dotnet add package Plumix.Provider --prerelease" language="bash" />
    <p>A model extends ChangeNotifier and notifies after each change:</p>
    <CodeBlock code={modelCode} language="csharp" filename="CounterModel.cs" />
    <p>Put it above the widgets that need it:</p>
    <CodeBlock code={provideCode} language="csharp" />
    <p>Then read it from the context:</p>
    <CodeBlock code={readCode} language="csharp" />
    <p>
      <code>create:</code> runs when the model is first read, and the provider disposes the model when it leaves the
      tree. An object you already have goes in as <code>value:</code> and stays yours to dispose.
    </p>

    <H2 id="bloc">Bloc</H2>
    <CodeBlock code="dotnet add package Plumix.Bloc --prerelease" language="bash" />
    <p>A cubit holds one state and emits the next:</p>
    <CodeBlock code={cubitCode} language="csharp" filename="CounterCubit.cs" />
    <p>
      <code>BlocProvider</code> creates the cubit and closes it when it leaves the tree. <code>BlocBuilder</code>{" "}
      rebuilds on each new state:
    </p>
    <CodeBlock code={blocCode} language="csharp" />
    <p>
      <code>Emit</code> skips a state equal to the current one, so records make good states. <code>context.Read</code>,{" "}
      <code>Watch</code> and <code>Select</code> work with blocs too. The core,{" "}
      <code>Plumix.Bloc.Core</code>, has no UI dependency: the same cubits run in a console app, a server or a test.
    </p>

    <H2 id="differences">Differences from Dart</H2>
    <ul>
      <li>
        Named constructors become arguments: <code>ChangeNotifierProvider.value(value: x)</code> is{" "}
        <code>new ChangeNotifierProvider&lt;T&gt;(value: x)</code>.
      </li>
      <li>
        In a bloc's handler, <code>emit(state)</code> is <code>emit.Emit(state)</code>. The emitter also has a{" "}
        <code>CancellationToken</code>.
      </li>
      <li>
        <code>close()</code> is <code>CloseAsync()</code>.
      </li>
    </ul>
    <p>
      <Link to="/blog/bloc-provider-for-dotnet">Bloc and Provider for .NET</Link> covers events, concurrency and
      translations.
    </p>
  </DocsLayout>
);

export default DocsStateManagement;
