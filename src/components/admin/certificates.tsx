import { useState, type FormEvent } from "react"
import { Award, FileText, Link2, Loader2, Plus } from "lucide-react"
import { adminPost } from "@/lib/api"
import { getAdminCode } from "@/lib/session"
import { useToast } from "@/components/ui/toast"
import { AdminPageHeader } from "./page-header"

export default function AdminCertificates() {
  const toast = useToast()
  const [source, setSource] = useState("")
  const [url, setUrl] = useState("")
  const [category, setCategory] = useState("")
  const [link, setLink] = useState("")
  const [sending, setSending] = useState(false)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (sending) return

    setSending(true)
    const result = await adminPost("certs/submit", getAdminCode(), {
      source: source.trim(),
      url: url.trim(),
      category: category.trim(),
      link: link.trim(),
    })
    setSending(false)

    if (result.error) {
      toast.error(result.error)
      return
    }

    toast.success("Certificate published.")
    setSource("")
    setUrl("")
    setCategory("")
    setLink("")
  }

  return (
    <div className="flex flex-col gap-5">
      <AdminPageHeader
        icon={Award}
        title="Upload Certificate"
        description="Add another milestone to your journey."
      />

      <form onSubmit={submit} autoComplete="off" className="panel max-w-2xl p-4 sm:p-6">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="md:col-span-2">
            <label htmlFor="cert-source" className="field-label">
              <FileText className="h-3.5 w-3.5" />
              Source
            </label>
            <input
              id="cert-source"
              type="text"
              required
              value={source}
              onChange={(event) => setSource(event.target.value)}
              placeholder="e.g. Cisco Networking Academy"
              className="field"
            />
          </div>

          <div>
            <label htmlFor="cert-url" className="field-label">
              <Link2 className="h-3.5 w-3.5" />
              Certificate image
            </label>
            <input
              id="cert-url"
              type="text"
              required
              value={url}
              onChange={(event) => setUrl(event.target.value)}
              placeholder="Image URL or uploaded file code"
              className="field"
            />
          </div>

          <div>
            <label htmlFor="cert-category" className="field-label">
              <FileText className="h-3.5 w-3.5" />
              Category
            </label>
            <input
              id="cert-category"
              type="text"
              required
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              placeholder="e.g. Cyber Security"
              className="field"
            />
          </div>

          <div className="md:col-span-2">
            <label htmlFor="cert-link" className="field-label">
              <Link2 className="h-3.5 w-3.5" />
              Certification link
            </label>
            <input
              id="cert-link"
              type="url"
              value={link}
              onChange={(event) => setLink(event.target.value)}
              placeholder="https://www.credly.com/badges/..."
              className="field"
            />
          </div>
        </div>

        <p className="mt-3 text-xs font-semibold text-muted">
          Need an image code?{" "}
          <a
            href="#/admin/upload"
            className="text-accent underline decoration-accent/40 underline-offset-2 hover:decoration-accent"
          >
            Upload the file first
          </a>
          .
        </p>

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
          {sending ? "Publishing..." : "Publish certificate"}
        </button>
      </form>
    </div>
  )
}
