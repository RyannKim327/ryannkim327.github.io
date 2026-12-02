import { useRef, useState } from "react"
import {
  Bold,
  Code2,
  Columns2,
  Eye,
  Heading2,
  Heading3,
  Highlighter,
  Italic,
  Link as LinkIcon,
  List,
  ListOrdered,
  Pencil,
  Quote,
} from "lucide-react"
import { Markdown } from "./markdown"

interface MarkdownEditorProps {
  id?: string
  name?: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
  rows?: number
}

const toolbarButton =
  "inline-flex h-8 w-8 items-center justify-center rounded-lg border-2 border-ink/15 bg-paper text-muted transition-colors hover:border-accent/40 hover:bg-accent/10 hover:text-accent"

const modeButton =
  "inline-flex items-center gap-1 rounded-full border-2 px-3 py-1.5 text-xs font-bold transition-colors"

export function MarkdownEditor({
  id,
  name,
  value,
  onChange,
  placeholder,
  rows = 10,
}: MarkdownEditorProps) {
  const ref = useRef<HTMLTextAreaElement>(null)
  const [mode, setMode] = useState<"write" | "preview" | "split">("write")

  function insertAround(before: string, after: string, fallback = "text") {
    const element = ref.current
    if (!element) return
    const start = element.selectionStart
    const end = element.selectionEnd
    const selected = value.slice(start, end) || fallback
    const next =
      value.slice(0, start) + before + selected + after + value.slice(end)
    onChange(next)
    requestAnimationFrame(() => {
      element.focus()
      const cursorStart = start + before.length
      element.setSelectionRange(cursorStart, cursorStart + selected.length)
    })
  }

  function insertPrefix(prefix: string) {
    const element = ref.current
    if (!element) return
    const start = element.selectionStart
    const lineStart = value.lastIndexOf("\n", start - 1) + 1
    onChange(value.slice(0, lineStart) + prefix + value.slice(lineStart))
    requestAnimationFrame(() => {
      element.focus()
      element.setSelectionRange(start + prefix.length, start + prefix.length)
    })
  }

  function insertBlock(before: string, after: string, fallback: string) {
    const element = ref.current
    if (!element) return
    const start = element.selectionStart
    const end = element.selectionEnd
    const selected = value.slice(start, end) || fallback
    onChange(value.slice(0, start) + before + selected + after + value.slice(end))
    requestAnimationFrame(() => {
      element.focus()
      element.setSelectionRange(
        start + before.length,
        start + before.length + selected.length,
      )
    })
  }

  const isActive = (target: typeof mode) =>
    mode === target
      ? "border-accent bg-accent text-on-accent"
      : "border-ink/15 bg-paper text-muted hover:bg-accent/10 hover:text-accent"

  return (
    <div className="overflow-hidden rounded-xl border-2 border-ink bg-paper">
      <div className="flex flex-wrap items-center gap-1 border-b-2 border-ink/10 bg-panel px-2 py-2">
        <button
          type="button"
          onClick={() => insertAround("**", "**", "bold")}
          className={toolbarButton}
          title="Bold"
          aria-label="Bold"
        >
          <Bold className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => insertAround("*", "*", "italic")}
          className={toolbarButton}
          title="Italic"
          aria-label="Italic"
        >
          <Italic className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => insertAround("==", "==", "highlight")}
          className={toolbarButton}
          title="Highlight"
          aria-label="Highlight"
        >
          <Highlighter className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => insertAround("__", "__", "underline")}
          className={toolbarButton}
          title="Underline"
          aria-label="Underline"
        >
          <span className="text-xs font-extrabold">U</span>
        </button>

        <span className="mx-1 h-6 w-px bg-ink/15" />

        <button
          type="button"
          onClick={() => insertPrefix("## ")}
          className={toolbarButton}
          title="Heading"
          aria-label="Heading"
        >
          <Heading2 className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => insertPrefix("### ")}
          className={toolbarButton}
          title="Subheading"
          aria-label="Subheading"
        >
          <Heading3 className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => insertPrefix("- ")}
          className={toolbarButton}
          title="Bullet list"
          aria-label="Bullet list"
        >
          <List className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => insertPrefix("1. ")}
          className={toolbarButton}
          title="Numbered list"
          aria-label="Numbered list"
        >
          <ListOrdered className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => insertPrefix("> ")}
          className={toolbarButton}
          title="Quote"
          aria-label="Quote"
        >
          <Quote className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => insertBlock("[", "](https://)", "text")}
          className={toolbarButton}
          title="Link"
          aria-label="Link"
        >
          <LinkIcon className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => insertAround("`", "`", "code")}
          className={toolbarButton}
          title="Inline code"
          aria-label="Inline code"
        >
          <Code2 className="h-4 w-4" />
        </button>

        <span className="ml-auto flex items-center gap-1">
          <button
            type="button"
            onClick={() => setMode("write")}
            className={`${modeButton} ${isActive("write")}`}
          >
            <Pencil className="h-3.5 w-3.5" /> Write
          </button>
          <button
            type="button"
            onClick={() => setMode("preview")}
            className={`${modeButton} ${isActive("preview")}`}
          >
            <Eye className="h-3.5 w-3.5" /> Preview
          </button>
          <button
            type="button"
            onClick={() => setMode("split")}
            className={`${modeButton} hidden sm:inline-flex ${isActive("split")}`}
          >
            <Columns2 className="h-3.5 w-3.5" /> Split
          </button>
        </span>
      </div>

      {mode === "write" ? (
        <textarea
          ref={ref}
          id={id}
          name={name}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          rows={rows}
          className="min-h-[180px] w-full resize-y bg-paper px-3.5 py-3 text-sm leading-relaxed text-ink outline-none placeholder:text-muted/60"
        />
      ) : null}

      {mode === "preview" ? (
        <div className="max-h-[360px] overflow-auto px-4 py-3">
          <Markdown content={value} />
        </div>
      ) : null}

      {mode === "split" ? (
        <div className="grid sm:grid-cols-2">
          <textarea
            ref={ref}
            id={id ? `${id}-split` : undefined}
            value={value}
            onChange={(event) => onChange(event.target.value)}
            placeholder={placeholder}
            rows={rows}
            className="min-h-[280px] w-full resize-y border-r-2 border-ink/10 bg-paper px-3.5 py-3 text-sm leading-relaxed text-ink outline-none placeholder:text-muted/60"
          />
          <div className="max-h-[340px] overflow-auto bg-panel px-4 py-3">
            <Markdown content={value} />
          </div>
        </div>
      ) : null}

      <div className="border-t-2 border-ink/10 bg-panel px-3 py-2 text-[11px] leading-relaxed text-muted">
        Markdown supported: <code>**bold**</code> · <code>*italic*</code> ·{" "}
        <code>==highlight==</code> · <code>__underline__</code> ·{" "}
        <code>## heading</code> · <code>- list</code> ·{" "}
        <code>[text](url)</code> · <code>`code`</code> · <code>&gt; quote</code>
      </div>
    </div>
  )
}
