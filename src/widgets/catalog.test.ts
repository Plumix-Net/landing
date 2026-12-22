import { describe, expect, it } from "vitest";
import data from "../../content/widgets.json";
import { PLUMIX_VERSION } from "../seo/routes";
import { CATEGORIES, FEATURED, dartUrl } from "./catalog";

const NOT_WIDGET_CLASSES = ["InheritedWidget", "CupertinoPageRoute", "CupertinoSheetRoute"];

describe("widget catalog", () => {
  it("is generated from the release the site shows", () => {
    expect(data.tag).toBe(`v${PLUMIX_VERSION}`);
  });

  it("features only widgets that exist in the release", () => {
    const names = new Set(data.widgets.map((w) => `${w.category}/${w.name}`));
    const missing = CATEGORIES.flatMap((c) =>
      FEATURED[c].flatMap((g) => Object.keys(g.widgets).filter((n) => !names.has(`${c}/${n}`)))
    );
    expect(missing.sort()).toEqual([...NOT_WIDGET_CLASSES].sort());
  });

  it("links every Dart path to a pinned upstream", () => {
    expect(data.widgets.filter((w) => "dart" in w && !dartUrl(w.dart as string))).toEqual([]);
  });
});
