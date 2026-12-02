import { useState, type FormEvent } from "react"
import {
  FileText,
  FolderKanban,
  Image as ImageIcon,
  Link2,
  Loader2,
  Plus,
} from "lucide-react"
import { adminPost } from "@/lib/api"
import { getAdminCode } from "@/lib/session"
import { useToast } from "@/components/ui/toast"
import { AdminPageHeader } from "./page-header"
import { splitList } from "./utils"

export default function AdminProjects() {
  const toast = useToast()
  const [name, setName] = useState("")
  const [imageUrl, setImageUrl] = useState("")
  const [description, setDescription] = useState("")
  const [categories, setCategories] = useState("")
  const [link, setLink] = useState("")
  const [sending, setSending] = useState(false)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (sending) return

    setSending(true)
    const result = await adminPost("project/submit", getAdminCode(), {
      name: name.trim(),
      img: imageUrl.trim(),
      category: splitList(categories),
      link: link.trim(),
      description: description.trim(),
    })
    setSending(false)

    if (result.error) {
      toast.error(result.error)
      return
    }

    toast.success("Project published.")
    setName("")
    setImageUrl("")
    setDescription("")
    setCategories("")
    setLink("")
  }

  return (
    <div className="flex flex-col gap-5">
      <AdminPageHeader
        icon={FolderKanban}
        title="Upload Project"
        description="Add details about your project before publishing."
      />

      <form onSubmit={submit} autoComplete="off" className="panel max-w-2xl p-4 sm:p-6">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="md:col-span-2">
            <label htmlFor="project-name" className="field-label">
              <FolderKanban className="h-3.5 w-3.5" />
              Project name
            </label>
            <input
              id="project-name"
              type="text"
              required
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="e.g. Portfolio Redefine"
              className="field"
            />
          </div>

          <div>
            <label htmlFor="project-image" className="field-label">
              <ImageIcon className="h-3.5 w-3.5" />
              Cover image
            </label>
            <input
              id="project-image"
              type="text"
              value={imageUrl}
              onChange={(event) => setImageUrl(event.target.value)}
              placeholder="Image URL or uploaded file code"
              className="field"
            />
          </div>

          <div>
            <label htmlFor="project-link" className="field-label">
              <Link2 className="h-3.5 w-3.5" />
              Project link
            </label>
            <input
              id="project-link"
              type="url"
              value={link}
              onChange={(event) => setLink(event.target.value)}
              placeholder="https://github.com/..."
              className="field"
            />
          </div>

          <div className="md:col-span-2">
            <label htmlFor="project-categories" className="field-label">
              <FileText className="h-3.5 w-3.5" />
              Tags
            </label>
            <input
              id="project-categories"
              type="text"
              value={categories}
              onChange={(event) => setCategories(event.target.value)}
              placeholder="React, TypeScript, Vite"
              className="field"
            />
            <p className="mt-1 px-1 text-[0.7rem] font-semibold text-muted">
              Separate tags with commas.
            </p>
          </div>

          <div className="md:col-span-2">
            <label htmlFor="project-description" className="field-label">
              <FileText className="h-3.5 w-3.5" />
              Description
            </label>
            <textarea
              id="project-description"
              rows={6}
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="Describe your project."
              className="field resize-y leading-relaxed"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={sending}
          className="btn btn-solid mt-5 disabled:pointer-events-none disabled:opacity-60"
        >
          {sending ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Plus className="h-4 w-4" />
          )}
          {sending ? "Publishing..." : "Publish project"}
        </button>
      </form>
    </div>
  )
}
