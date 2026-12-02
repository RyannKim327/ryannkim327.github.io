export default function SectionTitle({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string
  title: string
  description?: string
}) {
  return (
    <div className="max-w-3xl">
      <p className="font-hand text-2xl text-accent">{eyebrow}</p>
      <h2 className="mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl">
        <span className="sketch-underline">{title}</span>
      </h2>
      {description ? (
        <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
          {description}
        </p>
      ) : null}
    </div>
  )
}
