import { useState } from "react"
import SectionTitle from "@/components/ui/section-title"
import Modal from "@/components/ui/modal"
import Tag from "@/components/ui/tag"
import { retrieval } from "@/lib/api"
import type { projectsInterface } from "@/interface"

function normalizeCategories(value: unknown): string[] {
  if (Array.isArray(value)) return value.map(String).filter(Boolean)
  if (typeof value === "string") {
    return value
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean)
  }
  return []
}

function ProjectImage({
  project,
  className,
}: {
  project: projectsInterface
  className?: string
}) {
  if (!project.img) {
    return (
      <div
        className={`halftone flex min-h-40 items-center justify-center bg-ink/5 text-3xl font-extrabold text-ink/30 ${className ?? ""}`}
      >
        {project.name.slice(0, 2)}
      </div>
    )
  }

  return (
    <img
      src={retrieval("retrieve", { file: project.img })}
      alt={project.name}
      loading="lazy"
      className={className}
    />
  )
}

export default function Projects({
  projects,
  categories,
}: {
  projects: projectsInterface[]
  categories: string[]
}) {
  const [category, setCategory] = useState("all")
  const [expanded, setExpanded] = useState(false)
  const [selected, setSelected] = useState<projectsInterface | null>(null)

  if (projects.length === 0) return null

  const filtered =
    category === "all"
      ? projects
      : projects.filter((project) =>
          normalizeCategories(project.category).includes(category),
        )
  const visible = expanded ? filtered : filtered.slice(0, 6)

  return (
    <section
      id="projects"
      className="scroll-mt-32 md:scroll-mt-20 px-4 py-16 sm:px-6 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          eyebrow="selected work"
          title="Things I've built"
          description="Apps, bots, extensions, and experiments. Tap any panel to see the full picture."
        />

        <div className="mt-6 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setCategory("all")
              setExpanded(false)
            }}
            className={`rounded-full border-2 border-ink px-3 py-1 text-xs font-bold transition-colors ${
              category === "all"
                ? "bg-accent text-on-accent"
                : "bg-panel text-ink hover:bg-accent/15"
            }`}
          >
            All
          </button>
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => {
                setCategory(item)
                setExpanded(false)
              }}
              className={`rounded-full border-2 border-ink px-3 py-1 text-xs font-bold capitalize transition-colors ${
                category === item
                  ? "bg-accent text-on-accent"
                  : "bg-panel text-ink hover:bg-accent/15"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((project) => (
            <button
              key={`${project.name}-${project.src}`}
              type="button"
              onClick={() => setSelected(project)}
              className="panel group overflow-hidden text-left transition-transform duration-150 hover:-translate-y-1"
            >
              <div className="relative aspect-video overflow-hidden border-b-2 border-ink bg-ink/5">
                <ProjectImage
                  project={project}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <span className="absolute bottom-2 right-2 rounded-full border-2 border-ink bg-panel/90 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide">
                  {normalizeCategories(project.category)[0] ?? "project"}
                </span>
              </div>
              <div className="p-4">
                <h3 className="text-lg font-extrabold leading-tight">
                  {project.name}
                </h3>
                <p className="mt-1 line-clamp-2 text-sm text-muted">
                  {project.description}
                </p>
              </div>
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <p className="mt-8 font-hand text-2xl text-muted">
            Nothing here yet — check another category.
          </p>
        ) : null}

        {filtered.length > 6 ? (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setExpanded((value) => !value)}
              className="btn btn-ghost text-sm"
            >
              {expanded ? "Show fewer" : `Show all ${filtered.length}`}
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
          <div>
            <div className="border-b-2 border-ink bg-ink/5">
              <ProjectImage
                project={selected}
                className="max-h-[45dvh] w-full object-contain"
              />
            </div>
            <div className="p-6">
              <h3 className="text-2xl font-extrabold">{selected.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                {selected.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {normalizeCategories(selected.category).map((item) => (
                  <Tag key={item} tone="accent">
                    {item}
                  </Tag>
                ))}
              </div>
              {selected.link ? (
                <a
                  href={selected.link}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-solid mt-6 text-sm"
                >
                  Open project
                </a>
              ) : null}
            </div>
          </div>
        ) : null}
      </Modal>
    </section>
  )
}
