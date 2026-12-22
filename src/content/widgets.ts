import type { WidgetIndex } from "@/widgets/catalog";

/**
 * content/widgets.json is about 80 KB, so it is a lazy chunk only /controls loads.
 * Same contract as registry.ts: preloaded before prerendering and before hydration.
 */
let index: WidgetIndex | undefined;

export const preloadWidgets = async (): Promise<void> => {
  index ??= (await import("../../content/widgets.json")).default as WidgetIndex;
};

export const getWidgets = () => index;
