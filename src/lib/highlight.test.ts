import { describe, expect, it } from "vitest";
import { highlight } from "./highlight";

const plain = (html: string) =>
  html.replace(/<[^>]+>/g, "").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");

describe("highlight", () => {
  it.each([
    ["csharp", 'new Text($"a < {b} && \\"c\\""); // done'],
    ["dart", "const Spacer({super.key}) : assert(flex > 0);"],
    ["bash", "dotnet new plumix-app -n HelloPlumix --ios false"],
    ["xml", '<Using Remove="Android.App" />'],
    ["text", "a <b> & c"],
  ])("keeps %s source text intact", (language, code) => {
    expect(plain(highlight(code, language))).toBe(code);
  });

  it("tells keywords, types and strings apart", () => {
    const html = highlight('public Text Title = "x";', "csharp");
    expect(html).toContain('<span class="tok-keyword">public</span>');
    expect(html).toContain('<span class="tok-type">Text</span>');
    expect(html).toContain('<span class="tok-string">"x"</span>');
  });

  it("marks the command and its flags in a shell line", () => {
    const html = highlight("dotnet new plumix-app -n Hello", "bash");
    expect(html).toContain('<span class="tok-keyword">dotnet</span>');
    expect(html).toContain('<span class="tok-type">-n</span>');
  });
});
