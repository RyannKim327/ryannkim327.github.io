import { useState, type FormEvent } from "react"
import { Copy, FileUp, Loader2, Upload } from "lucide-react"
import { adminPostMultipart } from "@/lib/api"
import { getAdminCode } from "@/lib/session"
import { useToast } from "@/components/ui/toast"
import { AdminPageHeader } from "./page-header"

interface TelegramFile {
  file_id: string
}

interface TelegramResult {
  video?: TelegramFile
  document?: TelegramFile
  photo?: TelegramFile[]
  audio?: TelegramFile
  animation?: TelegramFile
}

interface TelegramResponse {
  ok?: boolean
  description?: string
  result?: TelegramResult
}

interface UploadResponse {
  error?: string
  chunks?: number
  parts?: TelegramResponse[]
  from?: {
    description?: string
    result?: TelegramResult
  }
  result?: TelegramResult
}

function fileIdFromResult(result?: TelegramResult): string | null {
  if (!result) return null

  const file =
    result.video ?? result.document ?? result.audio ?? result.animation
  if (file?.file_id) return file.file_id

  const photos = result.photo?.filter((item) => item?.file_id)
  if (photos && photos.length > 0) {
    return photos[photos.length - 1].file_id
  }

  return null
}

function fileCodeFromResponse(response: UploadResponse): string | null {
  if (Array.isArray(response.parts) && response.parts.length > 0) {
    const codes: string[] = []

    for (const part of response.parts) {
      if (!part?.ok && part?.description) {
        throw new Error(part.description)
      }

      const code = fileIdFromResult(part?.result)
      if (!code) return null
      codes.push(code)
    }

    return codes.join(",")
  }

  return fileIdFromResult(response.from?.result ?? response.result)
}

export default function AdminUpload() {
  const toast = useToast()
  const [file, setFile] = useState<File | null>(null)
  const [fileCode, setFileCode] = useState("")
  const [sending, setSending] = useState(false)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (sending) return

    if (!file) {
      toast.error("Choose a file first.")
      return
    }

    const formData = new FormData()
    formData.append("file", file)

    setSending(true)
    setFileCode("")

    try {
      const result = await adminPostMultipart<UploadResponse>(
        "upload/submit",
        getAdminCode(),
        formData,
      )
      const payload = result as typeof result & UploadResponse

      if (payload.error) {
        toast.error(payload.error)
        return
      }

      if (payload.from?.description) {
        toast.error(payload.from.description)
        return
      }

      const code = fileCodeFromResponse(payload)
      if (!code) {
        toast.error("Upload failed.")
        return
      }

      setFileCode(code)
      toast.success("File uploaded. Use the code wherever a file is requested.")
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Upload failed.")
    } finally {
      setSending(false)
    }
  }

  async function copyCode() {
    if (!fileCode) return
    try {
      await navigator.clipboard.writeText(fileCode)
      toast.success("File code copied.")
    } catch {
      toast.error("Could not copy the file code.")
    }
  }

  return (
    <div className="flex flex-col gap-5">
      <AdminPageHeader
        icon={Upload}
        title="Upload File"
        description="Upload images and files, then use the returned code in other forms."
      />

      <form onSubmit={submit} autoComplete="off" className="panel max-w-2xl p-4 sm:p-6">
        <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border-2 border-dashed border-ink/20 bg-ink/5 p-6 text-center transition-colors hover:border-accent/40">
          <FileUp className="h-8 w-8 text-accent" />
          <div>
            <h2 className="text-lg font-extrabold">Choose a file</h2>
            <p className="text-xs font-semibold text-muted">
              Drag and drop or browse from your device.
            </p>
          </div>
          <input
            id="admin-file"
            type="file"
            aria-label="Choose a file to upload"
            onChange={(event) => setFile(event.target.files?.[0] ?? null)}
            className="w-full cursor-pointer rounded-xl border-2 border-ink/15 bg-paper p-2 text-sm text-ink file:mr-3 file:rounded-lg file:border-2 file:border-ink file:bg-accent file:px-3 file:py-1.5 file:text-xs file:font-bold file:text-on-accent"
          />
          {file ? (
            <div className="w-full rounded-xl border-2 border-ink/10 bg-panel px-4 py-3 text-sm">
              Selected:{" "}
              <span className="font-bold text-ink">{file.name}</span>
            </div>
          ) : null}
        </div>

        <button
          type="submit"
          disabled={sending}
          className="btn btn-solid mt-5 disabled:pointer-events-none disabled:opacity-60"
        >
          {sending ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Upload className="h-4 w-4" />
          )}
          {sending ? "Uploading..." : "Upload file"}
        </button>

        {fileCode ? (
          <div className="mt-4 rounded-xl border-2 border-accent/40 bg-accent/10 p-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[0.7rem] font-bold uppercase tracking-[0.15em] text-accent">
                File code
              </span>
              <button
                type="button"
                onClick={() => void copyCode()}
                className="flex items-center gap-1 rounded-md border-2 border-ink/15 bg-paper px-2 py-1 text-[0.7rem] font-bold text-muted transition-colors hover:border-accent/40 hover:text-accent"
              >
                <Copy className="h-3 w-3" />
                Copy
              </button>
            </div>
            <code className="mt-2 block break-all rounded-md bg-paper px-2 py-1.5 text-xs">
              {fileCode}
            </code>
          </div>
        ) : null}
      </form>
    </div>
  )
}
