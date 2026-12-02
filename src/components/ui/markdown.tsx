import { markdownToHtml } from "@/lib/markdown"

export function Markdown({
  content,
  className,
}: {
  content: string
  className?: string
}) {
  return (
    <div
      className={className}
      dangerouslySetInnerHTML={{ __html: markdownToHtml(content) }}
    />
  )
}
