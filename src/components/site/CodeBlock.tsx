import { cn } from "@/lib/utils";
import { highlight } from "@/lib/highlight";
import { useCopy } from "@/lib/useCopy";

interface CodeBlockProps {
  code: string;
  language?: string;
  filename?: string;
  className?: string;
}

export const CopyButton = ({ text, label = "Copy", className }: { text: string; label?: string; className?: string }) => {
  const { copied, copy } = useCopy();
  return (
    <button
      type="button"
      onClick={() => copy(text)}
      aria-label={copied ? "Copied" : `Copy ${text.split("\n")[0]}`}
      className={cn("inline-flex min-h-8 items-center text-sm font-medium text-link hover:underline", className)}
    >
      <span aria-live="polite">{copied ? "Copied" : label}</span>
    </button>
  );
};

export const CodeBlock = ({ code, language = "csharp", filename, className }: CodeBlockProps) => (
  <div className={cn("code-block min-w-0 rounded-md bg-code text-left", className)}>
    <div className="flex items-center justify-between gap-4 px-4 pt-2">
      <span className="truncate font-mono text-[13px] text-muted-foreground">{filename}</span>
      <CopyButton text={code} />
    </div>
    {/* Focusable so the keyboard can scroll long lines. */}
    <pre className="overflow-x-auto px-4 pb-4 pt-1 font-mono text-sm leading-relaxed" tabIndex={0}>
      <code dangerouslySetInnerHTML={{ __html: highlight(code, language) }} />
    </pre>
  </div>
);
