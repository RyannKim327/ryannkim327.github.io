import { useState } from "react"
import SectionTitle from "@/components/ui/section-title"
import Modal from "@/components/ui/modal"
import { retrieval } from "@/lib/api"
import type { certsInterface } from "@/interface"

function certificateImage(certificate: certsInterface) {
  return certificate.url.startsWith("http")
    ? certificate.url
    : retrieval("retrieve", { file: certificate.url })
}

export default function Certificates({ data }: { data: certsInterface[] }) {
  const [expanded, setExpanded] = useState(false)
  const [selected, setSelected] = useState<certsInterface | null>(null)

  if (data.length === 0) return null

  const visible = expanded ? data : data.slice(0, 6)

  return (
    <section
      id="certificates"
      className="scroll-mt-32 md:scroll-mt-20 px-4 py-16 sm:px-6 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          eyebrow="proof of practice"
          title="Certificates & badges"
          description="A few checkpoints from courses, exams, and the occasional late-night rabbit hole."
        />

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((certificate) => (
            <button
              key={`${certificate.source}-${certificate.category}-${certificate.url}`}
              type="button"
              onClick={() => setSelected(certificate)}
              className="panel group overflow-hidden text-left transition-transform duration-150 hover:-translate-y-1"
            >
              <div className="relative aspect-video overflow-hidden border-b-2 border-ink bg-ink/5">
                <img
                  src={certificateImage(certificate)}
                  alt={`${certificate.source} ${certificate.category} certificate`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-4">
                <p className="text-xs font-bold uppercase tracking-wide text-accent">
                  {certificate.source}
                </p>
                <h3 className="mt-1 text-base font-extrabold leading-tight">
                  {certificate.category}
                </h3>
              </div>
            </button>
          ))}
        </div>

        {data.length > 6 ? (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setExpanded((value) => !value)}
              className="btn btn-ghost text-sm"
            >
              {expanded ? "Show fewer" : `Show all ${data.length}`}
            </button>
          </div>
        ) : null}
      </div>

      <Modal
        open={selected !== null}
        onClose={() => setSelected(null)}
        className="max-w-3xl"
      >
        {selected ? (
          <div>
            <div className="border-b-2 border-ink bg-ink/5">
              <img
                src={certificateImage(selected)}
                alt={`${selected.source} ${selected.category} certificate`}
                className="max-h-[50dvh] w-full object-contain"
              />
            </div>
            <div className="p-6">
              <p className="text-xs font-bold uppercase tracking-wide text-accent">
                {selected.source}
              </p>
              <h3 className="mt-1 text-2xl font-extrabold">
                {selected.category}
              </h3>
              {selected.link ? (
                <a
                  href={selected.link}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-solid mt-5 text-sm"
                >
                  Verify certificate
                </a>
              ) : null}
            </div>
          </div>
        ) : null}
      </Modal>
    </section>
  )
}
