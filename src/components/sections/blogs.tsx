import { useState } from "react"
import SectionTitle from "@/components/ui/section-title"
import Modal from "@/components/ui/modal"
import Tag from "@/components/ui/tag"
import { Markdown } from "@/components/ui/markdown"
import { getExcerpt } from "@/lib/markdown"
import type { blogInterface } from "@/interface"

function formatDate(value: string) {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value
  return date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  })
}

function normalizeTags(tags: unknown): string[] {
  if (Array.isArray(tags)) return tags.map(String).filter(Boolean)
  if (typeof tags === "string") {
    return tags
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean)
  }
  return []
}

export default function Blogs({ data }: { data: blogInterface[] }) {
  const [expanded, setExpanded] = useState(false)
  const [selected, setSelected] = useState<blogInterface | null>(null)

  if (data.length === 0) return null

  const visible = expanded ? data : data.slice(0, 6)

  return (
    <section id="writing" className="scroll-mt-32 md:scroll-mt-20 px-4 py-16 sm:px-6 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          eyebrow="notes & experiments"
          title="From the writing desk"
          description="Write-ups on languages, tooling, and whatever I happened to break that week."
        />

        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((blog) => (
            <article
              key={blog.id}
              className="panel flex flex-col p-5 transition-transform duration-150 hover:-translate-y-1"
            >
              <div className="flex items-center justify-between gap-2 text-xs text-muted">
                <span className="font-semibold">{formatDate(blog.time)}</span>
                <span className="font-hand text-lg text-accent">note</span>
              </div>
              <h3 className="mt-2 line-clamp-2 text-lg font-extrabold leading-tight">
                {blog.title}
              </h3>
              <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-muted">
                {getExcerpt(blog.content, 150)}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {normalizeTags(blog.tags)
                  .slice(0, 3)
                  .map((tag) => (
                    <Tag key={tag} tone="outline">
                      #{tag}
                    </Tag>
                  ))}
              </div>
              <button
                type="button"
                onClick={() => setSelected(blog)}
                className="btn btn-ghost mt-4 w-full text-sm"
              >
                Read note
              </button>
            </article>
          ))}
        </div>

        {data.length > 6 ? (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setExpanded((value) => !value)}
              className="btn btn-ghost text-sm"
            >
              {expanded ? "Show fewer notes" : `Read all ${data.length} notes`}
            </button>
          </div>
        ) : null}
      </div>

      <Modal
        open={selected !== null}
        onClose={() => setSelected(null)}
        className="max-w-3xl"
      >
        {selected ? (
          <div className="p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">
              {formatDate(selected.time)}
            </p>
            <h3 className="mt-2 text-2xl font-extrabold leading-tight sm:text-3xl">
              {selected.title}
            </h3>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {normalizeTags(selected.tags).map((tag) => (
                <Tag key={tag} tone="accent">
                  #{tag}
                </Tag>
              ))}
            </div>
            <div className="mt-6 border-t-2 border-ink/10 pt-4">
              <Markdown content={selected.content} />
            </div>
          </div>
        ) : null}
      </Modal>
    </section>
  )
}
