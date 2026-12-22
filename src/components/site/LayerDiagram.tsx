import { cn } from "@/lib/utils";

const HOSTS = [
  { platform: "Android 7.0+", pkg: "Plumix.Android", renderer: "Impeller" },
  { platform: "iOS 15+", pkg: "Plumix.iOS", renderer: "Impeller on Metal" },
  { platform: "Windows, macOS, Linux, browser", pkg: "Plumix.Avalonia", renderer: "Avalonia and Skia" },
];

const Layer = ({ title, text, className }: { title: string; text: string; className?: string }) => (
  <div className={cn("rounded p-5", className)}>
    <p className="font-bold">{title}</p>
    <p className="mt-1 text-[0.95rem]">{text}</p>
  </div>
);

/** What the framework decides and what the host supplies, top to bottom. */
export const LayerDiagram = () => (
  <div className="grid gap-2">
    <Layer className="border border-foreground/50" title="Your app" text="Widgets and state in one shared C# project." />
    <div className="grid gap-2 sm:grid-cols-2">
      <Layer className="bg-band" title="Plumix.Material" text="Optional. Material 2 and 3." />
      <Layer className="bg-band" title="Plumix.Cupertino" text="Optional. iOS-style widgets." />
    </div>
    <Layer
      className="bg-primary text-primary-foreground"
      title="Plumix"
      text="Build, layout, paint, hit testing, gestures, navigation, semantics. It references no renderer and no UI toolkit."
    />
    <div className="grid gap-2 sm:grid-cols-3">
      {HOSTS.map((h) => (
        <div key={h.pkg} className="rounded border border-foreground/50 p-5">
          <p className="font-bold">{h.platform}</p>
          <p className="mt-1 font-mono text-[13px]">{h.pkg}</p>
          <p className="mt-1 text-[0.95rem] text-muted-foreground">{h.renderer}</p>
        </div>
      ))}
    </div>
    <p className="mt-1 text-[0.95rem] text-muted-foreground">
      Hosts supply the window, input and a drawing surface.
    </p>
  </div>
);
