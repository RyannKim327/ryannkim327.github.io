import type { LucideIcon } from "lucide-react"
import type { ReactNode } from "react"

export function AdminPageHeader({
  icon: Icon,
  title,
  description,
  action,
}: {
  icon: LucideIcon
  title: string
  description: string
  action?: ReactNode
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        <span className="grid h-11 w-11 place-items-center rounded-xl border-2 border-ink bg-accent text-on-accent shadow-[2px_2px_0_0_var(--color-ink)]">
          <Icon className="h-5 w-5" />
        </span>
        <div>
          <h1 className="text-2xl font-extrabold leading-tight tracking-tight">
            {title}
          </h1>
          <p className="text-xs font-semibold text-muted">{description}</p>
        </div>
      </div>
      {action}
    </div>
  )
}
