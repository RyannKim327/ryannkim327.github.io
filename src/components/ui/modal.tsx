import { useEffect, type ReactNode } from "react"
import { createPortal } from "react-dom"

export default function Modal({
  open,
  onClose,
  children,
  className,
}: {
  open: boolean
  onClose: () => void
  children: ReactNode
  className?: string
}) {
  useEffect(() => {
    if (!open) return

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose()
    }

    const previous = document.body.style.overflow
    document.body.style.overflow = "hidden"
    document.addEventListener("keydown", onKey)

    return () => {
      document.body.style.overflow = previous
      document.removeEventListener("keydown", onKey)
    }
  }, [open, onClose])

  if (!open) return null

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/50 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className={`panel relative max-h-[85dvh] w-full max-w-4xl overflow-auto ${className ?? ""}`}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute right-3 top-3 z-10 grid h-8 w-8 place-items-center rounded-full border-2 border-ink bg-panel text-sm font-extrabold text-ink hover:bg-accent hover:text-on-accent"
        >
          ✕
        </button>
        {children}
      </div>
    </div>,
    document.body,
  )
}
