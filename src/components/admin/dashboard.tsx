import { useCallback, useEffect, useState } from "react"
import { Inbox, Loader2, Mail, RefreshCw } from "lucide-react"
import type { contactInterface } from "@/interface"
import { adminGet } from "@/lib/api"
import { getAdminCode } from "@/lib/session"
import { AdminPageHeader } from "./page-header"

export default function AdminDashboard() {
  const [contacts, setContacts] = useState<contactInterface[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  const load = useCallback(async () => {
    setLoading(true)
    setError("")
    const result = await adminGet<contactInterface[]>(
      "contact",
      getAdminCode(),
    )

    if (result.error) {
      setError(result.error)
      setContacts([])
    } else {
      setContacts((result.data as contactInterface[]) ?? [])
    }
    setLoading(false)
  }, [])

  useEffect(() => {
    void load()
  }, [load])

  return (
    <div className="flex flex-col gap-5">
      <AdminPageHeader
        icon={Inbox}
        title="Contacts"
        description="Messages sent through your portfolio."
        action={
          <button
            type="button"
            onClick={() => void load()}
            disabled={loading}
            className="btn btn-ghost text-sm disabled:opacity-60"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <RefreshCw className="h-4 w-4" />
            )}
            Refresh
          </button>
        }
      />

      {loading ? (
        <div className="panel flex flex-col items-center justify-center gap-2 p-12 text-muted">
          <Loader2 className="h-6 w-6 animate-spin" />
          <span className="text-sm font-semibold">Loading contacts...</span>
        </div>
      ) : error ? (
        <div className="rounded-xl border-2 border-red-500/40 bg-red-500/10 p-4 text-sm font-semibold text-red-600 dark:text-red-300">
          {error}
        </div>
      ) : contacts.length > 0 ? (
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {contacts.map((contact, index) => (
            <article
              key={`${contact.email}-${index}`}
              className="panel-sm flex flex-col gap-3 p-4"
            >
              <div className="flex items-start justify-between gap-2">
                <span className="font-hand text-2xl leading-none text-accent">
                  {contact.name}
                </span>
                <a
                  href={`mailto:${contact.email}`}
                  title={contact.email}
                  className="flex items-center gap-1 text-[0.7rem] font-semibold text-muted transition-colors hover:text-accent"
                >
                  <Mail className="h-3.5 w-3.5" />
                  {contact.email}
                </a>
              </div>
              <p className="whitespace-pre-wrap text-sm leading-relaxed text-ink/80">
                {contact.content}
              </p>
            </article>
          ))}
        </div>
      ) : (
        <div className="panel flex flex-col items-center justify-center gap-2 p-12 text-center">
          <Inbox className="h-10 w-10 text-muted/50" />
          <span className="font-hand text-3xl text-accent">No contacts yet</span>
          <span className="text-sm font-semibold text-muted">
            Messages from the portfolio form will show up here.
          </span>
        </div>
      )}
    </div>
  )
}
