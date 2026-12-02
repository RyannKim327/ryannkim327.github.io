import { useState } from "react"
import SectionTitle from "@/components/ui/section-title"
import type { experiencesInterface } from "@/interface"

export default function Experiences({
  data,
}: {
  data: experiencesInterface[]
}) {
  const [expanded, setExpanded] = useState(false)

  if (data.length === 0) return null

  const sorted = [...data].sort((a, b) => b.year - a.year)
  const visible = expanded ? sorted : sorted.slice(0, 4)

  return (
    <section
      id="experience"
      className="scroll-mt-32 md:scroll-mt-20 px-4 py-16 sm:px-6 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionTitle
            eyebrow="the journey"
            title="Experience, arc by arc"
            description="From tinkering with Android ROMs to shipping full-stack apps — every year added a new tool to the kit."
          />
          <span className="font-hand text-2xl text-muted">
            {sorted.length} arcs so far
          </span>
        </div>

        <div className="mt-10 space-y-0">
          {visible.map((item, index) => (
            <div key={`${item.year}-${item.title}`} className="flex gap-4">
              <div className="flex flex-col items-center pt-5">
                <span className="h-3.5 w-3.5 shrink-0 rounded-full border-2 border-ink bg-accent shadow-[1px_1px_0_0_var(--color-ink)]" />
                {index < visible.length - 1 ? (
                  <span className="w-0.5 flex-1 bg-ink/15" />
                ) : null}
              </div>

              <div className="panel mb-4 flex-1 p-5 sm:p-6">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full border-2 border-ink bg-accent-2 px-2.5 py-0.5 text-xs font-extrabold text-on-accent">
                    {item.year}
                  </span>
                  <h3 className="text-lg font-extrabold">{item.title}</h3>
                </div>

                <ul className="mt-3 grid gap-x-6 gap-y-1.5 sm:grid-cols-2">
                  {item.content.map((entry) => (
                    <li
                      key={entry}
                      className="flex items-start gap-2 text-sm text-muted"
                    >
                      <span className="mt-0.5 text-accent">▸</span>
                      <span>{entry}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {sorted.length > 4 ? (
          <div className="mt-4 flex justify-center">
            <button
              type="button"
              onClick={() => setExpanded((value) => !value)}
              className="btn btn-ghost text-sm"
            >
              {expanded ? "Show fewer arcs" : `Show all ${sorted.length} arcs`}
            </button>
          </div>
        ) : null}
      </div>
    </section>
  )
}
