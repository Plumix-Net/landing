/**
 * Small syntax highlighter for the languages the site shows. Hand-written instead
 * of Shiki because pages are hydrated: build-time highlighting would still ship
 * every highlighted string to the client. Tokenizes in one pass, so text that is
 * already wrapped is never scanned again.
 */

type Token = "keyword" | "type" | "string" | "number" | "comment";

const words = (s: string) => new Set(s.split(" "));

const KEYWORDS: Record<string, Set<string>> = {
  csharp: words(
    "public private protected internal sealed class struct record interface enum override virtual static readonly void return new var using namespace this base abstract true false null if else for foreach in out ref while switch case default break continue async await throw try catch when is not and or get set init where partial int double bool string long object typeof"
  ),
  dart: words(
    "class extends implements with mixin abstract final const var void return new this super import export required true false null if else for in while switch case default break continue async await static late get set assert int double bool String"
  ),
  fsharp: words("let in fun match with type open module if then else true false of rec new"),
  json: words("true false null"),
};

const CODE = /\/\/[^\n]*|\/\*[\s\S]*?\*\/|[$@]*"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|\b\d[\d_.xA-Fa-f]*\b|@?\b[A-Za-z_]\w*\b/g;
const SHELL = /#[^\n]*|"[^"\n]*"|'[^'\n]*'|(?<=^|\s)--?[\w:-]+|^\s*[\w.-]+|<[\w-]+>/gm;
const XML = /<!--[\s\S]*?-->|<\/?[\w.:-]+|\/?>|"[^"\n]*"|[\w.:-]+(?==)/g;

const classifyCode = (language: string) => (t: string): Token | null => {
  if (/^\/[/*]/.test(t)) return "comment";
  if (/^[$@]*["']/.test(t)) return "string";
  if (/^\d/.test(t)) return "number";
  if (KEYWORDS[language].has(t) || t === "@override") return "keyword";
  return /^_?[A-Z]/.test(t) ? "type" : null;
};

const classifyShell = (t: string): Token | null => {
  if (t.startsWith("#")) return "comment";
  if (/^["'<]/.test(t)) return "string";
  return t.startsWith("-") ? "type" : "keyword";
};

const classifyXml = (t: string): Token | null => {
  if (t.startsWith("<!--")) return "comment";
  if (t.startsWith('"')) return "string";
  return /^[</>]/.test(t) ? "keyword" : "type";
};

const escapeHtml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const ALIASES: Record<string, string> = { cs: "csharp", shell: "bash", sh: "bash" };

export const highlight = (code: string, language: string): string => {
  const lang = ALIASES[language] ?? language;
  const [pattern, classify] =
    lang === "bash"
      ? [SHELL, classifyShell]
      : lang === "xml"
        ? [XML, classifyXml]
        : KEYWORDS[lang]
          ? [CODE, classifyCode(lang)]
          : [null, null];
  if (!pattern || !classify) return escapeHtml(code);

  let out = "";
  let last = 0;
  for (const match of code.matchAll(pattern)) {
    const token = classify(match[0]);
    out += escapeHtml(code.slice(last, match.index));
    out += token ? `<span class="tok-${token}">${escapeHtml(match[0])}</span>` : escapeHtml(match[0]);
    last = match.index + match[0].length;
  }
  return out + escapeHtml(code.slice(last));
};
