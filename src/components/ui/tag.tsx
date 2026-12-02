import type { ReactNode } from "react"

const tones = {
  default: "bg-ink/5 text-ink",
  accent: "bg-accent/15 text-accent",
  outline: "border border-ink/20 text-muted",
}

export default function Tag({
  children,
  tone = "default",
}: {
  children: ReactNode
  tone?: keyof typeof tones
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${tones[tone]}`}
    >
      {children}
    </span>
  )
}
