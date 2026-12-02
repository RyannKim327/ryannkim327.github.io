import { useEffect, useState, type FormEvent } from "react"
import {
  AlertCircle,
  Briefcase,
  Loader2,
  Plus,
  RotateCcw,
  Save,
  X,
} from "lucide-react"
import type { experiencesInterface } from "@/interface"
import { adminPut, get } from "@/lib/api"
import { getAdminCode } from "@/lib/session"
import { useToast } from "@/components/ui/toast"
import { AdminPageHeader } from "./page-header"

const currentYear = new Date().getFullYear()

function emptyExperience(): experiencesInterface {
  return {
    title: "",
    year: currentYear,
    icon: "",
    content: [""],
  }
}

function normalizeExperience(value: experiencesInterface): experiencesInterface {
  return {
    ...value,
    year: Number(value.year) || currentYear,
    content: Array.isArray(value.content) ? value.content.map(String) : [],
  }
}

export default function AdminExperiences() {
  const toast = useToast()
  const [experiences, setExperiences] = useState<experiencesInterface[]>([])
  const [form, setForm] = useState<experiencesInterface>(emptyExperience)
  const [editingIndex, setEditingIndex] = useState<number | null>(null)
  const [loading, setLoading] = useState(true)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    let active = true

    get<experiencesInterface[]>("experiences").then((result) => {
      if (!active) return
      if (!result) {
        setError("Could not load experiences.")
        setExperiences([])
      } else {
        setExperiences(result.map(normalizeExperience))
      }
      setLoading(false)
    })

    return () => {
      active = false
    }
  }, [])

  const ordered = experiences
    .map((experience, index) => ({ experience, index }))
    .sort((a, b) => b.experience.year - a.experience.year)

  function updateForm(patch: Partial<experiencesInterface>) {
    setForm((prev) => ({ ...prev, ...patch }))
  }

  function updateContent(index: number, value: string) {
    setForm((prev) => ({
      ...prev,
      content: prev.content.map((item, i) => (i === index ? value : item)),
    }))
  }

  function addContent() {
    setForm((prev) => ({ ...prev, content: [...prev.content, ""] }))
  }

  function removeContent(index: number) {
    setForm((prev) => ({
      ...prev,
      content: prev.content.filter((_, i) => i !== index),
    }))
  }

  function editExperience(index: number) {
    const experience = experiences[index]
    setForm({ ...experience, content: [...experience.content] })
    setEditingIndex(index)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  function resetForm() {
    setForm(emptyExperience())
    setEditingIndex(null)
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (sending) return

    if (!form.title.trim()) {
      toast.error("Title is required.")
      return
    }

    const payload: experiencesInterface = {
      ...form,
      title: form.title.trim(),
      icon: form.icon.trim(),
      year: Number(form.year) || currentYear,
      content: form.content.map((item) => item.trim()).filter(Boolean),
    }

    const next =
      editingIndex === null
        ? [...experiences, payload]
        : experiences.map((experience, index) =>
            index === editingIndex ? payload : experience,
          )

    setSending(true)
    const result = await adminPut<experiencesInterface[]>(
      "experiences",
      getAdminCode(),
      next,
    )
    setSending(false)

    if (result.error) {
      toast.error(result.error)
      return
    }

    setExperiences(next)
    toast.success(
      editingIndex === null ? "Experience added." : "Experience updated.",
    )
    resetForm()
  }

  return (
    <div className="flex flex-col gap-5">
      <AdminPageHeader
        icon={Briefcase}
        title={editingIndex === null ? "Add Experience" : "Update Experience"}
        description="Manage the timeline shown on your portfolio."
      />

      <div className="grid gap-4 lg:grid-cols-[minmax(0,24rem)_minmax(0,1fr)]">
        <form onSubmit={submit} autoComplete="off" className="panel h-fit p-4 sm:p-5">
          <div>
            <label htmlFor="experience-title" className="field-label">
              <Briefcase className="h-3.5 w-3.5" />
              Title
            </label>
            <input
              id="experience-title"
              type="text"
              required
              value={form.title}
              onChange={(event) => updateForm({ title: event.target.value })}
              placeholder="Beginner's Path"
              className="field"
            />
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="experience-year" className="field-label">
                <Briefcase className="h-3.5 w-3.5" />
                Year
              </label>
              <input
                id="experience-year"
                type="number"
                min={1900}
                max={currentYear + 5}
                required
                value={form.year}
                onChange={(event) =>
                  updateForm({ year: Number(event.target.value) })
                }
                className="field"
              />
            </div>
            <div>
              <label htmlFor="experience-icon" className="field-label">
                <Briefcase className="h-3.5 w-3.5" />
                Icon
              </label>
              <input
                id="experience-icon"
                type="text"
                value={form.icon}
                onChange={(event) => updateForm({ icon: event.target.value })}
                placeholder="fa-solid fa-hourglass"
                className="field"
              />
            </div>
          </div>

          <div className="mt-4">
            <div className="flex items-center justify-between gap-2">
              <span className="field-label mb-0">
                <Briefcase className="h-3.5 w-3.5" />
                Points
              </span>
              <button
                type="button"
                onClick={addContent}
                className="flex items-center gap-1 rounded-md border-2 border-ink/15 px-2 py-1 text-[0.7rem] font-bold text-muted transition-colors hover:border-accent/40 hover:text-accent"
              >
                <Plus className="h-3 w-3" />
                Add point
              </button>
            </div>

            <div className="mt-2 flex flex-col gap-2">
              {form.content.length > 0 ? (
                form.content.map((item, index) => (
                  <div key={index} className="flex gap-2">
                    <input
                      type="text"
                      value={item}
                      onChange={(event) =>
                        updateContent(index, event.target.value)
                      }
                      placeholder="Experience detail..."
                      className="field min-w-0 flex-1"
                    />
                    <button
                      type="button"
                      onClick={() => removeContent(index)}
                      title="Remove point"
                      aria-label="Remove point"
                      className="grid w-10 shrink-0 place-items-center rounded-lg border-2 border-red-500/30 bg-red-500/10 text-red-600 transition-colors hover:bg-red-500/20 dark:text-red-300"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ))
              ) : (
                <span className="rounded-lg border-2 border-dashed border-ink/15 p-3 text-center text-xs font-semibold text-muted">
                  No content points yet
                </span>
              )}
            </div>
          </div>

          <div className="mt-5 flex gap-2">
            <button
              type="submit"
              disabled={sending}
              className="btn btn-solid flex-1 disabled:pointer-events-none disabled:opacity-60"
            >
              {sending ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Save className="h-4 w-4" />
              )}
              {sending
                ? "Saving..."
                : editingIndex === null
                  ? "Save"
                  : "Update"}
            </button>
            <button
              type="button"
              onClick={resetForm}
              disabled={sending}
              className="btn btn-ghost disabled:opacity-60"
            >
              <RotateCcw className="h-4 w-4" />
              Reset
            </button>
          </div>
        </form>

        <div className="flex flex-col gap-3">
          <h2 className="px-1 text-[0.7rem] font-bold uppercase tracking-[0.2em] text-muted">
            Timeline ({experiences.length})
          </h2>

          {loading ? (
            <div className="panel flex flex-col items-center justify-center gap-2 p-10 text-muted">
              <Loader2 className="h-6 w-6 animate-spin" />
              <span className="text-sm font-semibold">
                Loading experiences...
              </span>
            </div>
          ) : error ? (
            <div className="flex items-center gap-2 rounded-xl border-2 border-red-500/40 bg-red-500/10 p-4 text-sm font-semibold text-red-600 dark:text-red-300">
              <AlertCircle className="h-4 w-4" />
              {error}
            </div>
          ) : ordered.length > 0 ? (
            ordered.map(({ experience, index }) => (
              <article
                key={`${experience.year}-${experience.title}-${index}`}
                className="panel-sm flex flex-col gap-3 p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-lg border-2 border-ink/15 bg-accent/15 text-accent">
                      <Briefcase className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="text-sm font-extrabold leading-snug">
                        {experience.title}
                      </h3>
                      <p className="text-[0.7rem] font-bold text-muted">
                        {experience.year}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => editExperience(index)}
                    className="rounded-md border-2 border-ink/15 px-3 py-1.5 text-[0.7rem] font-bold text-muted transition-colors hover:border-accent/40 hover:text-accent"
                  >
                    Edit
                  </button>
                </div>

                {experience.content.length > 0 ? (
                  <ul className="flex flex-col gap-1.5">
                    {experience.content.map((content, contentIndex) => (
                      <li
                        key={`${contentIndex}-${content}`}
                        className="flex items-start gap-2 text-sm leading-relaxed text-ink/80"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        {content}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <span className="text-xs font-semibold text-muted">
                    No content points
                  </span>
                )}
              </article>
            ))
          ) : (
            <div className="panel flex flex-col items-center justify-center gap-2 p-10 text-center">
              <Briefcase className="h-8 w-8 text-muted/50" />
              <span className="font-hand text-2xl text-accent">
                No experience yet
              </span>
              <span className="text-xs font-semibold text-muted">
                Add your first experience using the form.
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
