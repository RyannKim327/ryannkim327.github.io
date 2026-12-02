import { useState, type FormEvent } from "react"
import { Download, FileText, Link2, Loader2, Plus } from "lucide-react"
import { adminPost } from "@/lib/api"
import { getAdminCode } from "@/lib/session"
import { MarkdownEditor } from "@/components/ui/markdown-editor"
import { useToast } from "@/components/ui/toast"
import { AdminPageHeader } from "./page-header"

export default function AdminDownloads() {
  const toast = useToast()
  const [name, setName] = useState("")
  const [description, setDescription] = useState("")
  const [downloadLink, setDownloadLink] = useState("")
  const [sending, setSending] = useState(false)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (sending) return

    setSending(true)
    const result = await adminPost("download/submit", getAdminCode(), {
      name: name.trim(),
      description: description.trim(),
      downloadLink: downloadLink.trim(),
    })
    setSending(false)

    if (result.error) {
      toast.error(result.error)
      return
    }

    toast.success("Download created.")
    setName("")
    setDescription("")
    setDownloadLink("")
  }

  return (
    <div className="flex flex-col gap-5">
      <AdminPageHeader
        icon={Download}
        title="Download Entry"
        description="Add a new file to the download API."
      />

      <form onSubmit={submit} autoComplete="off" className="panel max-w-2xl p-4 sm:p-6">
        <div>
          <label htmlFor="download-name" className="field-label">
            <FileText className="h-3.5 w-3.5" />
            Name
          </label>
          <input
            id="download-name"
            type="text"
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="e.g. Notebook"
            className="field"
          />
        </div>

        <div className="mt-4">
          <label htmlFor="download-description" className="field-label">
            <FileText className="h-3.5 w-3.5" />
            Description
          </label>
          <MarkdownEditor
            id="download-description"
            value={description}
            onChange={setDescription}
            placeholder="Describe the file. Markdown is supported."
            rows={6}
          />
        </div>

        <div className="mt-4">
          <label htmlFor="download-link" className="field-label">
            <Link2 className="h-3.5 w-3.5" />
            Download link
          </label>
          <input
            id="download-link"
            type="url"
            required
            value={downloadLink}
            onChange={(event) => setDownloadLink(event.target.value)}
            placeholder="https://example.com/file.zip"
            className="field"
          />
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
          {sending ? "Creating..." : "Create download"}
        </button>
      </form>
    </div>
  )
}
