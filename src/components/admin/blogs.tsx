import { useState, type FormEvent } from "react"
import { BookOpen, FileText, Loader2, Plus } from "lucide-react"
import { adminPost } from "@/lib/api"
import { getAdminCode } from "@/lib/session"
import { MarkdownEditor } from "@/components/ui/markdown-editor"
import { useToast } from "@/components/ui/toast"
import { AdminPageHeader } from "./page-header"
import { splitList } from "./utils"

export default function AdminBlogs() {
  const toast = useToast()
  const [title, setTitle] = useState("")
  const [tags, setTags] = useState("")
  const [media, setMedia] = useState("")
  const [content, setContent] = useState("")
  const [sending, setSending] = useState(false)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (sending) return

    if (!title.trim() || !content.trim()) {
      toast.error("Title and content are required.")
      return
    }

    setSending(true)
    const result = await adminPost("blog/submit", getAdminCode(), {
      title: title.trim(),
      content,
      tags: splitList(tags),
      media: media.trim(),
    })
    setSending(false)

    if (result.error) {
      toast.error(result.error)
      return
    }

    toast.success("Blog post published.")
    setTitle("")
    setTags("")
    setMedia("")
    setContent("")
  }

  return (
    <div className="flex flex-col gap-5">
      <AdminPageHeader
        icon={BookOpen}
        title="Create Blog Post"
        description="Write markdown content with a live preview."
      />

      <form onSubmit={submit} autoComplete="off" className="panel max-w-4xl p-4 sm:p-6">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label htmlFor="blog-title" className="field-label">
              <FileText className="h-3.5 w-3.5" />
              Title
            </label>
            <input
              id="blog-title"
              type="text"
              required
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="e.g. Building my portfolio"
              className="field"
            />
          </div>

          <div>
            <label htmlFor="blog-tags" className="field-label">
              <FileText className="h-3.5 w-3.5" />
              Tags
            </label>
            <input
              id="blog-tags"
              type="text"
              value={tags}
              onChange={(event) => setTags(event.target.value)}
              placeholder="React, TypeScript, Vite"
              className="field"
            />
            <p className="mt-1 px-1 text-[0.7rem] font-semibold text-muted">
              Separate tags with commas.
            </p>
          </div>

          <div className="md:col-span-2">
            <label htmlFor="blog-media" className="field-label">
              <FileText className="h-3.5 w-3.5" />
              Media files
            </label>
            <input
              id="blog-media"
              type="text"
              value={media}
              onChange={(event) => setMedia(event.target.value)}
              placeholder="Optional media file code or link"
              className="field"
            />
          </div>

          <div className="md:col-span-2">
            <label htmlFor="blog-content" className="field-label">
              <FileText className="h-3.5 w-3.5" />
              Content
            </label>
            <MarkdownEditor
              id="blog-content"
              value={content}
              onChange={setContent}
              placeholder="Write your blog content here..."
              rows={14}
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
          {sending ? "Publishing..." : "Publish post"}
        </button>
      </form>
    </div>
  )
}
