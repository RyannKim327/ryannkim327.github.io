import { useEffect, useRef, useState } from "react"
import {
  ArrowLeft,
  Check,
  Copy,
  Download as DownloadIcon,
  FileQuestion,
  FileText,
  Globe,
  Loader2,
  RefreshCw,
  Share2,
} from "lucide-react"
import type { downloadInterface } from "@/interface"
import { getResponse, post } from "@/lib/api"
import { Markdown } from "@/components/ui/markdown"

type Status = "loading" | "success" | "empty" | "error" | "forbidden"

type Result = {
  key: string
  status: Exclude<Status, "loading" | "forbidden">
  data: downloadInterface | null
  error: string
}

function safeLink(link?: string): URL | null {
  if (!link) return null
  try {
    const url = new URL(link)
    return url.protocol === "http:" || url.protocol === "https:" ? url : null
  } catch {
    return null
  }
}

function fileInfo(link?: string) {
  const url = safeLink(link)
  if (!url) return null

  const parts = url.pathname.split("/").filter(Boolean)
  const raw = parts.length > 0 ? parts[parts.length - 1] : ""
  let file = raw
  try {
    file = decodeURIComponent(raw)
  } catch {
    file = raw
  }

  const extension = file.includes(".") ? file.split(".").pop()?.toUpperCase() ?? "" : ""

  return {
    file: file || url.hostname,
    host: url.hostname.replace(/^www\./, ""),
    type: extension || "LINK",
  }
}

async function copyText(value: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(value)
      return true
    }

    const area = document.createElement("textarea")
    area.value = value
    area.style.position = "fixed"
    area.style.opacity = "0"
    document.body.appendChild(area)
    area.select()
    const copied = document.execCommand("copy")
    document.body.removeChild(area)
    return copied
  } catch {
    return false
  }
}

export default function Download({ id }: { id?: string }) {
  const [result, setResult] = useState<Result | null>(null)
  const [retry, setRetry] = useState(0)
  const [copied, setCopied] = useState<"link" | "page" | null>(null)
  const [opening, setOpening] = useState(false)
  const copiedTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const key = `${id ?? ""}:${retry}`

  const status: Status = !id
    ? "forbidden"
    : result?.key === key
      ? result.status
      : "loading"
  const data = status === "success" ? result?.data ?? null : null
  const error = status === "error" ? result?.error ?? "" : ""

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [id])

  useEffect(() => {
    return () => {
      if (copiedTimer.current) clearTimeout(copiedTimer.current)
    }
  }, [])

  useEffect(() => {
    let active = true

    if (!id) {
      return () => {
        active = false
      }
    }

    const current = `${id}:${retry}`

    getResponse<downloadInterface>("download", {
      id: id.toLowerCase(),
    }).then((response) => {
      if (!active) return

      if (response.error) {
        setResult({
          key: current,
          status: "error",
          data: null,
          error: response.error,
        })
        return
      }

      if (response.data) {
        setResult({
          key: current,
          status: "success",
          data: response.data,
          error: "",
        })
        return
      }

      setResult({
        key: current,
        status: "empty",
        data: null,
        error: "",
      })
    })

    return () => {
      active = false
    }
  }, [id, retry])

  function markCopied(target: "link" | "page") {
    setCopied(target)
    if (copiedTimer.current) clearTimeout(copiedTimer.current)
    copiedTimer.current = setTimeout(() => setCopied(null), 2000)
  }

  async function trackDownload() {
    if (!id || opening) return
    const href = safeLink(data?.downloadLink)?.href
    if (!href) return

    setOpening(true)
    const tracked = await post("dlcounts", null, { id: id.toLowerCase() })
    setOpening(false)

    if (tracked.error) return

    setResult((prev) =>
      prev?.data
        ? {
            ...prev,
            data: {
              ...prev.data,
              downloads: (prev.data.downloads ?? 0) + 1,
            },
          }
        : prev,
    )

    window.open(href, "_blank", "noopener,noreferrer")
  }

  async function copyLink() {
    if (!data) return
    if (await copyText(data.downloadLink)) {
      markCopied("link")
    }
  }

  async function share() {
    if (!data) return

    const url = window.location.href
    if (navigator.share) {
      try {
        await navigator.share({
          title: data.name,
          text: `Download ${data.name}`,
          url,
        })
        return
      } catch (event) {
        if (event instanceof DOMException && event.name === "AbortError") return
      }
    }

    if (await copyText(url)) {
      markCopied("page")
    }
  }

  const link = safeLink(data?.downloadLink)
  const meta = fileInfo(data?.downloadLink)

  return (
    <div className="relative z-10 min-h-dvh px-4 py-10 sm:px-6 lg:py-16">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <a href="#top" className="btn btn-ghost text-sm">
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </a>
          <a href="#/download" className="btn btn-ghost text-sm">
            All downloads
          </a>
        </div>

        {status === "loading" ? (
          <div className="panel flex flex-col items-center justify-center gap-3 py-16 text-muted">
            <Loader2 className="h-6 w-6 animate-spin" />
            <span className="text-sm font-semibold">Loading download...</span>
          </div>
        ) : status === "error" ? (
          <div className="flex flex-col gap-3 rounded-xl border-2 border-red-500/40 bg-red-500/10 p-4 text-sm text-red-600 dark:text-red-300">
            <span className="flex items-center gap-2 font-bold">
              <FileQuestion className="h-4 w-4" />
              Unable to load this download.
            </span>
            <span className="opacity-80">{error}</span>
            <button
              type="button"
              onClick={() => setRetry((value) => value + 1)}
              className="btn w-fit border-red-600 bg-red-600 px-3 py-2 text-xs text-white"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Try again
            </button>
          </div>
        ) : status === "forbidden" ? (
          <div className="panel flex flex-col items-center justify-center gap-2 py-16 text-center">
            <FileQuestion className="h-10 w-10 text-muted" />
            <span className="text-3xl font-extrabold">403 | Forbidden</span>
            <span className="text-sm text-muted">
              This download link is missing an ID.
            </span>
          </div>
        ) : status === "empty" ? (
          <div className="panel flex flex-col items-center justify-center gap-2 py-16 text-center">
            <FileQuestion className="h-10 w-10 text-muted" />
            <span className="text-3xl font-extrabold">404 | Not found</span>
            <span className="text-sm text-muted">
              This download does not exist or was removed.
            </span>
          </div>
        ) : data ? (
          <article className="panel overflow-hidden">
            <div className="flex items-start gap-3 border-b-2 border-ink/10 p-5 sm:p-6">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border-2 border-ink bg-accent text-on-accent">
                <FileText className="h-6 w-6" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-hand text-2xl leading-none text-accent">
                  download
                </p>
                <h1 className="mt-1 break-words text-2xl font-extrabold leading-tight sm:text-3xl">
                  {data.name}
                </h1>
                <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.75rem] font-semibold text-muted">
                  {meta ? (
                    <>
                      <span className="rounded-full border-2 border-ink/10 bg-paper px-1.5 py-0.5 text-[10px]">
                        {meta.type}
                      </span>
                      <span className="flex items-center gap-1">
                        <Globe className="h-3 w-3" />
                        {meta.host}
                      </span>
                    </>
                  ) : (
                    <span>Shared file</span>
                  )}
                  <span className="flex items-center gap-1">
                    <DownloadIcon className="h-3 w-3" />
                    {data.downloads ?? 0} download
                    {(data.downloads ?? 0) === 1 ? "" : "s"}
                  </span>
                </p>
              </div>
            </div>

            <div className="p-5 sm:p-6">
              {data.description ? (
                <Markdown
                  className="max-h-64 overflow-y-auto text-ink/80"
                  content={data.description}
                />
              ) : (
                <p className="text-sm text-muted">No description provided.</p>
              )}
              {meta ? (
                <div className="mt-4 flex items-center gap-2 rounded-lg border-2 border-ink/10 bg-paper px-3 py-2 text-xs font-semibold text-muted">
                  <FileText className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{meta.file}</span>
                </div>
              ) : null}
            </div>

            <div className="flex flex-col gap-2 border-t-2 border-ink/10 p-5 sm:flex-row sm:p-6">
              {link ? (
                <button
                  type="button"
                  onClick={trackDownload}
                  disabled={opening}
                  className="btn btn-solid flex-1 text-sm disabled:pointer-events-none disabled:opacity-60"
                >
                  {opening ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <DownloadIcon className="h-4 w-4" />
                  )}
                  {opening ? "Opening..." : "Download"}
                </button>
              ) : (
                <span className="flex flex-1 items-center justify-center gap-2 rounded-full border-2 border-ink/10 bg-paper px-3 py-2 text-sm font-bold text-muted">
                  <DownloadIcon className="h-4 w-4" />
                  Invalid download link
                </span>
              )}
              <button
                type="button"
                onClick={copyLink}
                disabled={!link}
                className="btn btn-ghost text-sm disabled:pointer-events-none disabled:opacity-50"
              >
                {copied === "link" ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
                {copied === "link" ? "Copied" : "Copy link"}
              </button>
              <button
                type="button"
                onClick={share}
                className="btn btn-ghost text-sm"
              >
                {copied === "page" ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <Share2 className="h-4 w-4" />
                )}
                {copied === "page" ? "Link copied" : "Share"}
              </button>
            </div>
          </article>
        ) : null}
      </div>
    </div>
  )
}
