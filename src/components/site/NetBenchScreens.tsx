import home from "@/assets/netbench/home.webp";
import result from "@/assets/netbench/result.webp";
import run from "@/assets/netbench/run.webp";
import { cn } from "@/lib/utils";

const SCREENS = [
  { src: home, alt: "NetBench on iPhone: saved scenarios, each with the p95 latency and errors of its last run" },
  { src: run, alt: "NetBench during a run: errors, p95 latency and requests per second next to the baseline, with a live chart" },
  { src: result, alt: "NetBench result: errors are up 0.3 pp and p99 is up 126 ms since the baseline, with a table of differences" },
];

/** App Store screenshots of the iOS app (NetBench/fastlane/screenshots/ios), cropped to the device. */
export const NetBenchScreens = ({ className, eager = false }: { className?: string; eager?: boolean }) => (
  <div className={cn("grid grid-cols-3 items-start gap-3 sm:gap-5", className)}>
    {SCREENS.map((s) => (
      <img
        key={s.src}
        src={s.src}
        alt={s.alt}
        width={640}
        height={1371}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className="h-auto w-full"
      />
    ))}
  </div>
);
