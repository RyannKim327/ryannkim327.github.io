import { useState, type FormEvent } from "react"
import { ArrowLeft, Loader2, LockKeyhole } from "lucide-react"
import { login, type AdminResult } from "@/lib/api"
import { setAdminSession } from "@/lib/session"
import { useToast } from "@/components/ui/toast"

function decodeAccess(result: AdminResult) {
  const raw = typeof result.code === "string" ? result.code : ""

  if (raw) {
    try {
      const parsed = JSON.parse(atob(raw)) as {
        code?: unknown
        time?: unknown
      }
      const code = typeof parsed.code === "string" ? parsed.code : ""
      const time = Number(parsed.time)
      if (code && Number.isFinite(time)) {
        return { code, time }
      }
    } catch {
      // Fall through to the plain response shape.
    }
  }

  const time = Number(result.time)
  if (raw && Number.isFinite(time)) {
    return { code: raw, time }
  }

  return null
}

export default function AdminLogin({ onVerified }: { onVerified: () => void }) {
  const toast = useToast()
  const [password, setPassword] = useState("")
  const [sending, setSending] = useState(false)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (sending) return

    setSending(true)
    const result = await login(password)
    setSending(false)

    if (result.error) {
      toast.error(result.error)
      return
    }

    const access = decodeAccess(result)
    if (!access) {
      toast.error("Unexpected response from the server.")
      return
    }

    setAdminSession(access.code, access.time)
    setPassword("")
    toast.success("Welcome back.")
    onVerified()
  }

  return (
    <div className="relative z-10 flex min-h-dvh items-center justify-center px-4 py-12">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <span className="absolute left-[12%] top-[18%] h-24 w-1.5 rotate-12 rounded-full bg-accent/30" />
        <span className="absolute bottom-[20%] right-[14%] h-1.5 w-28 -rotate-6 rounded-full bg-accent-2/30" />
      </div>

      <form
        onSubmit={submit}
        autoComplete="off"
        className="panel relative w-full max-w-sm p-6 sm:p-8"
      >
        <div className="flex flex-col items-center text-center">
          <span className="grid h-16 w-16 place-items-center rounded-full border-2 border-ink bg-accent shadow-[3px_3px_0_0_var(--color-ink)]">
            <img
              src="/logo.png"
              alt=""
              className="h-10 w-10 object-contain dark:invert"
            />
          </span>
          <p className="mt-4 font-hand text-2xl text-accent">admin access</p>
          <h1 className="text-2xl font-extrabold tracking-tight">
            Administrator Login
          </h1>
          <p className="mt-1 text-xs font-semibold text-muted">
            Authorized personnel only.
          </p>
        </div>

        <div className="mt-6">
          <label htmlFor="admin-password" className="field-label">
            <LockKeyhole className="h-3.5 w-3.5" />
            Password
          </label>
          <input
            id="admin-password"
            type="password"
            required
            autoFocus
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Enter your admin password"
            className="field"
          />
        </div>

        <button
          type="submit"
          disabled={sending}
          className="btn btn-solid mt-4 w-full disabled:pointer-events-none disabled:opacity-60"
        >
          {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
          {sending ? "Signing in..." : "Sign in"}
        </button>

        <a
          href="#top"
          className="mt-5 flex items-center justify-center gap-1.5 text-xs font-bold text-muted transition-colors hover:text-accent"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to portfolio
        </a>
      </form>
    </div>
  )
}
