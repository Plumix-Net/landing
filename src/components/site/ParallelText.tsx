import { highlight } from "@/lib/highlight";
import { cn } from "@/lib/utils";

/** Flutter's Spacer and Plumix's port of it, cut into the parts that correspond. Not simplified. */
const PARTS = [
  {
    name: "Declaration",
    note: "extends becomes a colon.",
    dart: "class Spacer extends StatelessWidget",
    csharp: "public sealed class Spacer : StatelessWidget",
  },
  {
    name: "Constructor",
    note: "Named parameters become optional arguments. The assert still runs in debug builds only.",
    dart: "const Spacer({super.key, this.flex = 1})\n  : assert(flex > 0);",
    csharp: `public Spacer(int flex = 1, Key? key = null)
    : base(key)
{
    if (Constants.KDebugMode && !(flex > 0))
    {
        throw new AssertionError(
            "flex must be greater than zero.");
    }

    Flex = flex;
}`,
  },
  {
    name: "Field",
    note: "A final field becomes a get-only property.",
    dart: "final int flex;",
    csharp: "public int Flex { get; }",
  },
  {
    name: "Build",
    note: "Same widgets, same arguments, same order.",
    dart: `@override
Widget build(BuildContext context) {
  return Expanded(
    flex: flex,
    child: const SizedBox.shrink());
}`,
    csharp: `public override Widget Build(BuildContext context)
{
    return new Expanded(
        flex: Flex,
        child: SizedBox.Shrink());
}`,
  },
];

const Code = ({ language, label, code }: { language: "dart" | "csharp"; label: string; code: string }) => (
  <div className={cn("min-w-0 border-l-[3px] pl-4", language === "dart" ? "border-dart" : "border-csharp")}>
    <p className={cn("text-sm font-bold", language === "dart" ? "text-dart" : "text-csharp")}>{label}</p>
    <pre className="mt-1 overflow-x-auto font-mono text-[13px] leading-relaxed md:text-sm" tabIndex={0}>
      <code dangerouslySetInnerHTML={{ __html: highlight(code, language) }} />
    </pre>
  </div>
);

export const ParallelText = () => (
  <div>
    {PARTS.map((p) => (
      <div
        key={p.name}
        className="grid gap-x-8 gap-y-5 border-t border-band-line py-6 md:grid-cols-2 lg:grid-cols-[11rem_minmax(0,5fr)_minmax(0,6fr)]"
      >
        <div className="md:col-span-2 lg:col-span-1">
          <h3 className="font-bold">{p.name}</h3>
          <p className="mt-1 text-[0.95rem] text-muted-foreground">{p.note}</p>
        </div>
        <Code language="dart" label="Dart" code={p.dart} />
        <Code language="csharp" label="C#" code={p.csharp} />
      </div>
    ))}
  </div>
);
