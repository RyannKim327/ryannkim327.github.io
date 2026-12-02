import { useState, type FormEvent } from "react"
import type { devInterface } from "@/interface"

const socials = [
  { label: "GitHub", href: "https://github.com/RyannKim327" },
  { label: "LinkedIn", href: "https://linkedin.com/in/RyannKim327" },
  { label: "WakaTime", href: "https://wakatime.com/@RyannKim327" },
]

export default function Footer({ dev }: { dev: devInterface | null }) {
  const [sent, setSent] = useState(false)
  const email = dev?.email ?? "weryses19@gmail.com"

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const name = String(form.get("name") ?? "")
    const from = String(form.get("email") ?? "")
    const message = String(form.get("message") ?? "")

    const subject = encodeURIComponent(`Portfolio message from ${name}`)
    const body = encodeURIComponent(
      `${message}\n\n— ${name}\n${from}`,
    )

    setSent(true)
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`
  }

  return (
    <footer id="contact" className="scroll-mt-32 md:scroll-mt-20 px-4 pb-10 pt-16 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="panel grid gap-8 p-6 sm:p-10 lg:grid-cols-2">
          <div>
            <p className="font-hand text-3xl text-accent">say hello</p>
            <h2 className="mt-2 text-3xl font-extrabold leading-tight sm:text-4xl">
              Let&apos;s build something
              <br />
              that helps people.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted sm:text-base">
              Have a project, a fix, or a half-formed idea? My inbox is open —
              I&apos;ll reply as soon as I can.
            </p>
            <a href={`mailto:${email}`} className="btn btn-solid mt-6">
              {email}
            </a>

            <div className="mt-8">
              <p className="text-xs font-bold uppercase tracking-wide text-muted">
                Find me
              </p>
              <div className="mt-3 flex flex-wrap gap-4 text-sm font-semibold">
                {socials.map((social) => (
                  <a
                    key={social.href}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="underline decoration-accent/50 decoration-2 underline-offset-4 transition-colors hover:text-accent"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="grid gap-3 sm:grid-cols-2">
              <input
                name="name"
                required
                placeholder="Your name"
                className="w-full rounded-lg border-2 border-ink bg-paper px-3 py-2 text-sm outline-none transition-colors focus:border-accent"
              />
              <input
                name="email"
                type="email"
                required
                placeholder="Email address"
                className="w-full rounded-lg border-2 border-ink bg-paper px-3 py-2 text-sm outline-none transition-colors focus:border-accent"
              />
            </div>
            <textarea
              name="message"
              required
              rows={6}
              placeholder="What are we building?"
              className="w-full resize-none rounded-lg border-2 border-ink bg-paper px-3 py-2 text-sm outline-none transition-colors focus:border-accent"
            />
            <button type="submit" className="btn btn-solid w-full">
              Send message
            </button>
            {sent ? (
              <p className="text-center text-sm font-semibold text-accent">
                Opening your mail app…
              </p>
            ) : null}
          </form>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 text-xs text-muted sm:flex-row">
          <p>
            © {new Date().getFullYear()} Ryann Kim Sesgundo. All rights
            reserved.
          </p>
          <div className="flex items-center gap-4">
            <p>Built with React, Vite, and a pencil.</p>
            <a
              href="#/admin"
              className="font-bold text-muted underline decoration-accent/40 decoration-2 underline-offset-4 transition-colors hover:text-accent"
            >
              Admin
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
