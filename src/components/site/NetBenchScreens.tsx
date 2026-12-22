import home from "@/assets/netbench/home.webp";
import monitor from "@/assets/netbench/monitor.webp";
import result from "@/assets/netbench/result.webp";
import { cn } from "@/lib/utils";

const SCREENS = [
  { src: home, alt: "NetBench home screen on iPhone: saved scenarios with their last error rate and throughput" },
  { src: monitor, alt: "NetBench during a run: 1,090 requests per second, p95 latency 46 ms, error rate 0.4%" },
  { src: result, alt: "NetBench report: average throughput, latency percentiles and a latency distribution" },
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
        height={1370}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className="h-auto w-full"
      />
    ))}
  </div>
);
