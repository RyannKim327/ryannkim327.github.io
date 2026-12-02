import { useEffect, useState, type ReactNode } from "react"
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  Download,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Upload,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { ToastProvider } from "@/components/ui/toast"
import { clearAdminSession, getAdminSession } from "@/lib/session"
import AdminLogin from "./login"
import AdminDashboard from "./dashboard"
import AdminBlogs from "./blogs"
import AdminCertificates from "./certificates"
import AdminProjects from "./projects"
import AdminExperiences from "./experiences"
import AdminUpload from "./upload"
import AdminDownloads from "./downloads"

interface AdminMenu {
  key: string
  label: string
  href: string
  icon: LucideIcon
}

const menus: AdminMenu[] = [
  {
    key: "",
    label: "Dashboard",
    href: "#/admin",
    icon: LayoutDashboard,
  },
  { key: "blogs", label: "Blog", href: "#/admin/blogs", icon: BookOpen },
  {
    key: "certificates",
    label: "Certificates",
    href: "#/admin/certificates",
    icon: Award,
  },
  {
    key: "projects",
    label: "Projects",
    href: "#/admin/projects",
    icon: FolderKanban,
  },
  {
    key: "experiences",
    label: "Experiences",
    href: "#/admin/experiences",
    icon: Briefcase,
  },
  {
    key: "upload",
    label: "Upload",
    href: "#/admin/upload",
    icon: Upload,
  },
  {
    key: "downloads",
    label: "Downloads",
    href: "#/admin/downloads",
    icon: Download,
  },
]

function readPage() {
  const hash = window.location.hash || "#/admin"
  if (!hash.startsWith("#/admin")) return ""

  return (hash.replace(/^#\/admin\/?/, "").split(/[?#]/)[0] ?? "").replace(
    /\/$/,
    "",
  )
}

function renderPage(page: string): ReactNode {
  switch (page) {
    case "blogs":
      return <AdminBlogs />
    case "certificates":
      return <AdminCertificates />
    case "projects":
      return <AdminProjects />
    case "experiences":
      return <AdminExperiences />
    case "upload":
      return <AdminUpload />
    case "downloads":
      return <AdminDownloads />
    default:
      return <AdminDashboard />
  }
}

function navClasses(active: boolean, horizontal: boolean) {
  const base = horizontal
    ? "flex shrink-0 items-center gap-2 rounded-full border-2 px-3 py-1.5 text-xs font-bold transition-colors"
    : "flex items-center gap-3 rounded-lg border-2 px-3 py-2 text-sm font-bold transition-colors"

  return `${base} ${
    active
      ? "border-accent bg-accent text-on-accent"
      : "border-transparent text-muted hover:border-accent/30 hover:bg-accent/10 hover:text-accent"
  }`
}

function AdminPanel() {
  const [verified, setVerified] = useState(() => Boolean(getAdminSession()))
  const [page, setPage] = useState(readPage)

  useEffect(() => {
    const onHashChange = () => setPage(readPage())
    window.addEventListener("hashchange", onHashChange)
    return () => window.removeEventListener("hashchange", onHashChange)
  }, [])

  useEffect(() => {
    const interval = window.setInterval(() => {
      if (!getAdminSession()) setVerified(false)
    }, 30_000)
    return () => window.clearInterval(interval)
  }, [])

  useEffect(() => {
    const previous = document.title
    document.title = "Admin — Ryann Kim Sesgundo"
    return () => {
      document.title = previous
    }
  }, [])

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [page])

  function logout() {
    clearAdminSession()
    setVerified(false)
    window.location.hash = "#/admin"
  }

  if (!verified) {
    return <AdminLogin onVerified={() => setVerified(true)} />
  }

  return (
    <div className="relative z-10 min-h-dvh">
      <header className="sticky top-0 z-40 border-b-2 border-ink/10 bg-paper/85 backdrop-blur">
        <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
          <a href="#/admin" className="flex shrink-0 items-center gap-2">
            <span className="grid h-10 w-10 place-items-center rounded-full border-2 border-ink bg-accent shadow-[2px_2px_0_0_var(--color-ink)]">
              <img
                src="/logo.png"
                alt=""
                className="h-7 w-7 object-contain dark:invert"
              />
            </span>
            <span className="font-hand text-2xl leading-none">Admin</span>
          </a>

          <div className="flex items-center gap-2">
            <span className="hidden items-center gap-2 rounded-full border-2 border-ink/10 px-3 py-1 text-[0.7rem] font-bold text-muted sm:flex">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Session active
            </span>
            <a href="#top" className="btn btn-ghost text-xs sm:text-sm">
              <ArrowUpRight className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">View site</span>
            </a>
            <button
              type="button"
              onClick={logout}
              className="btn btn-ghost text-xs sm:text-sm"
              title="Log out"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>

        <nav className="no-scrollbar flex items-center gap-2 overflow-x-auto border-t-2 border-ink/10 px-4 py-2 md:hidden">
          {menus.map((menu) => (
            <a
              key={menu.key}
              href={menu.href}
              className={navClasses(page === menu.key, true)}
            >
              <menu.icon className="h-3.5 w-3.5" />
              {menu.label}
            </a>
          ))}
        </nav>
      </header>

      <div className="mx-auto flex w-full max-w-7xl gap-6 px-4 py-6 sm:px-6">
        <aside className="hidden w-56 shrink-0 md:block">
          <nav className="panel-sm sticky top-24 flex flex-col gap-1 p-2">
            <span className="px-2 py-1 text-[0.65rem] font-bold uppercase tracking-[0.18em] text-muted">
              Menu
            </span>
            {menus.map((menu) => (
              <a
                key={menu.key}
                href={menu.href}
                className={navClasses(page === menu.key, false)}
              >
                <menu.icon className="h-4 w-4" />
                {menu.label}
              </a>
            ))}
            <div className="mt-2 rounded-lg border-2 border-ink/10 bg-paper p-3 text-[0.7rem] font-semibold text-muted">
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Admin session active
              </div>
            </div>
          </nav>
        </aside>

        <main key={page} className="min-w-0 flex-1">
          {renderPage(page)}
        </main>
      </div>
    </div>
  )
}

export default function Admin() {
  return (
    <ToastProvider>
      <AdminPanel />
    </ToastProvider>
  )
}
