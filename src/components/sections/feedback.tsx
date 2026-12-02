import SectionTitle from "@/components/ui/section-title"
import type { feedbackInterface } from "@/interface"

function formatDate(value: string) {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value
  return date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  })
}

export default function Feedback({
  feedbacks,
}: {
  feedbacks: feedbackInterface[]
}) {
  if (feedbacks.length === 0) return null

  return (
    <section id="feedback" className="scroll-mt-32 md:scroll-mt-20 px-4 py-16 sm:px-6 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          eyebrow="kind words"
          title="What people say"
          description="Small notes from the people who used the things I built."
        />

        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {feedbacks.map((feedback) => (
            <figure
              key={`${feedback.application}-${feedback.userId}-${feedback.date}`}
              className="panel flex flex-col p-5"
            >
              <span className="font-hand text-5xl leading-none text-accent">
                &ldquo;
              </span>
              <blockquote className="-mt-3 flex-1 text-sm leading-relaxed text-muted">
                {feedback.message}
              </blockquote>
              <figcaption className="mt-5 flex items-end justify-between gap-3 border-t-2 border-ink/10 pt-3">
                <div>
                  <p className="text-sm font-extrabold">{feedback.userId}</p>
                  <p className="text-xs text-muted">{feedback.application}</p>
                </div>
                <span className="text-xs text-muted">
                  {formatDate(feedback.date)}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
