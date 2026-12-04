import { useEffect, useState } from "react"
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  FileQuestion,
  FileText,
  Globe,
  Loader2,
  PackageOpen,
  RefreshCw,
} from "lucide-react"
import type { downloadInterface } from "@/interface"
import { getResponse } from "@/lib/api"

const LIMIT = 6

type Status = "loading" | "success" | "empty" | "error"

type Result = {
  key: string
  status: Exclude<Status, "loading">
  data: downloadInterface[]
  pages: number
  count: number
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
    host: url.hostname.replace(/^www\./, ""),
    type: extension || "LINK",
  }
}

export default function Downloads({
  page,
  onPage,
}: {
  page: number
  onPage: (page: number) => void
}) {
  const [result, setResult] = useState<Result | null>(null)
  const [retry, setRetry] = useState(0)
  const key = `${page}:${retry}`

  const status: Status = result?.key === key ? result.status : "loading"
  const data = status === "success" ? result?.data ?? [] : []
  const pages = status === "success" ? result?.pages ?? 1 : 0
  const count = status === "success" ? result?.count ?? 0 : 0
  const error = status === "error" ? result?.error ?? "" : ""

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [page])

  useEffect(() => {
    let active = true
    const current = `${page}:${retry}`

    getResponse<downloadInterface[]>("dl-lists", {
      page,
      limit: LIMIT,
    }).then((response) => {
      if (!active) return

      if (response.error) {
        setResult({
          key: current,
          status: "error",
          data: [],
          pages: 0,
          count: 0,
          error: response.error,
        })
        return
      }

      const list = Array.isArray(response.data)
        ? response.data
        : response.data
          ? [response.data]
          : []

      setResult({
        key: current,
        status: list.length > 0 ? "success" : "empty",
        data: list,
        pages:
          typeof response.pages === "number"
            ? Math.max(1, response.pages)
            : 1,
        count:
          typeof response.count === "number" ? response.count : list.length,
        error: "",
      })
    })

    return () => {
      active = false
    }
  }, [page, retry])

  return (
    <div className="relative z-10 min-h-dvh px-4 py-10 sm:px-6 lg:py-16">
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-6">
        <a href="#top" className="btn btn-ghost self-start text-sm">
          <ArrowLeft className="h-4 w-4" />
          Back to home
        </a>

        <div className="flex items-center gap-4">
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl border-2 border-ink bg-accent text-on-accent shadow-[3px_3px_0_0_var(--color-ink)]">
            <PackageOpen className="h-7 w-7" />
          </span>
          <div className="min-w-0">
            <p className="font-hand text-2xl leading-none text-accent">
              free stuff
            </p>
            <h1 className="mt-1 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
              Downloads
            </h1>
            <p className="mt-1 text-sm text-muted">
              {status === "success" && count > 0
                ? `${count} file${count === 1 ? "" : "s"} available`
                : "Shared files and downloads"}
            </p>
          </div>
        </div>

        {status === "loading" ? (
          <div className="panel flex flex-col items-center justify-center gap-3 py-16 text-muted">
            <Loader2 className="h-6 w-6 animate-spin" />
            <span className="text-sm font-semibold">Loading downloads...</span>
          </div>
        ) : status === "error" ? (
          <div className="flex flex-col gap-3 rounded-xl border-2 border-red-500/40 bg-red-500/10 p-4 text-sm text-red-600 dark:text-red-300">
            <span className="flex items-center gap-2 font-bold">
              <FileQuestion className="h-4 w-4" />
              Unable to load downloads.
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
        ) : status === "empty" ? (
          <div className="panel flex flex-col items-center justify-center gap-2 py-16 text-center">
            <FileQuestion className="h-10 w-10 text-muted" />
            <span className="text-3xl font-extrabold">Nothing here yet</span>
            <span className="text-sm text-muted">
              No downloads have been shared yet.
            </span>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {data.map((item) => {
              const meta = fileInfo(item.downloadLink)

              return (
                <a
                  key={item.id ?? item.name}
                  href={
                    item.id
                      ? `#/download/${encodeURIComponent(item.id)}`
                      : undefined
                  }
                  aria-disabled={!item.id}
                  className="panel-sm flex items-center gap-3 p-4 text-left transition-transform duration-150 hover:-translate-y-0.5"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border-2 border-ink bg-paper">
                    <FileText className="h-5 w-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <span className="block truncate text-base font-extrabold leading-tight">
                      {item.name}
                    </span>
                    <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.75rem] font-semibold text-muted">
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
                    </p>
                  </div>
                  <ChevronRight className="h-4 w-4 shrink-0 text-muted" />
                </a>
              )
            })}

            {pages > 1 ? (
              <div className="flex flex-wrap items-center justify-center gap-1 pt-2">
                <button
                  type="button"
                  onClick={() => onPage(page - 1)}
                  disabled={page <= 1}
                  className="btn btn-ghost p-2 disabled:pointer-events-none disabled:opacity-40"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                {Array.from({ length: pages }).map((_, index) => (
                  <button
                    key={index + 1}
                    type="button"
                    onClick={() => onPage(index + 1)}
                    className={
                      page === index + 1
                        ? "min-w-9 rounded-full border-2 border-ink bg-accent px-2 py-1.5 text-sm font-bold text-on-accent"
                        : "min-w-9 rounded-full border-2 border-ink bg-panel px-2 py-1.5 text-sm font-bold transition-colors hover:bg-accent/15"
                    }
                  >
                    {index + 1}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => onPage(page + 1)}
                  disabled={page >= pages}
                  className="btn btn-ghost p-2 disabled:pointer-events-none disabled:opacity-40"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            ) : null}
          </div>
        )}
      </div>
    </div>
  )
}
