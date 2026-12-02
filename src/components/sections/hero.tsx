import Profile from "@/assets/profile-anime-sketch.webp"
import type { devInterface } from "@/interface"

const socials = [
  { label: "GitHub", href: "https://github.com/RyannKim327" },
  { label: "LinkedIn", href: "https://linkedin.com/in/RyannKim327" },
  { label: "WakaTime", href: "https://wakatime.com/@RyannKim327" },
]

export default function Hero({
  dev,
  stats,
}: {
  dev: devInterface | null
  stats: { label: string; value: string }[]
}) {
  const email = dev?.email ?? "weryses19@gmail.com"

  return (
    <section
      id="top"
      className="relative overflow-x-clip px-4 pb-16 pt-10 sm:px-6 lg:pb-24 lg:pt-16"
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="halftone absolute -left-10 top-24 h-40 w-40 rounded-full opacity-40" />
        <div className="halftone absolute -right-8 bottom-10 h-52 w-52 rounded-full opacity-30" />
        <div className="absolute right-1/4 top-10 h-24 w-1.5 rotate-12 rounded-full bg-accent/40" />
        <div className="absolute left-1/3 bottom-24 h-1.5 w-24 -rotate-6 rounded-full bg-accent-2/40" />
      </div>

      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-[1.05fr_0.9fr_0.75fr] lg:gap-6">
        <div>
          <p className="font-hand text-3xl text-accent">Hello, I&apos;m</p>
          <h1 className="mt-1 text-5xl font-extrabold leading-[0.92] tracking-tight sm:text-6xl xl:text-7xl">
            Ryann Kim
            <br />
            <span className="text-accent">Sesgundo</span>
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted">
            Full-stack developer, automation tinkerer, and builder of small tools
            that make everyday life a little lighter.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#projects" className="btn btn-solid">
              View my work
            </a>
            <a href="#contact" className="btn btn-ghost">
              Contact me
            </a>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold">
            {socials.map((social) => (
              <a
                key={social.href}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="text-muted underline decoration-accent/50 decoration-2 underline-offset-4 transition-colors hover:text-accent"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>

        <div className="flex justify-center">
          <div className="relative w-[min(76vw,21rem)] animate-float-soft">
            <span className="absolute -left-5 -top-3 z-10 h-6 w-24 -rotate-12 bg-accent/40" />
            <span className="absolute -bottom-3 -right-5 z-10 h-6 w-20 rotate-6 bg-accent-2/30" />
            <div className="panel rotate-[1.5deg] p-2">
              <div className="overflow-hidden rounded-lg border-2 border-ink/20 bg-paper">
                <img
                  src={Profile}
                  alt="Ryann Kim Sesgundo drawn as an anime pencil sketch"
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>
            <div className="absolute -bottom-4 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border-2 border-ink bg-panel px-3 py-1 text-xs font-bold shadow-[2px_2px_0_0_var(--color-ink)]">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
              Open to work
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="panel-sm p-5">
            <p className="font-hand text-2xl text-accent-2">Currently</p>
            <p className="mt-1 text-lg font-extrabold leading-snug">
              {dev?.position ?? "Full-stack Developer"}
            </p>
            <p className="mt-1 text-sm text-muted">
              {dev?.address ?? "Lucena City, Philippines"}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="panel-sm px-2 py-3 text-center"
              >
                <p className="text-2xl font-extrabold text-accent">
                  {stat.value}
                </p>
                <p className="text-[10px] font-semibold uppercase tracking-wide text-muted">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <a
            href={`mailto:${email}`}
            className="panel-sm block px-5 py-4 text-sm font-semibold transition-transform hover:-translate-y-0.5"
          >
            <span className="font-hand text-xl text-accent-2">Say hello</span>
            <span className="mt-1 block break-all text-muted">{email}</span>
          </a>
        </div>
      </div>

      <a
        href="#about"
        className="mx-auto mt-14 flex w-fit flex-col items-center gap-2 text-xs font-bold uppercase tracking-[0.3em] text-muted transition-colors hover:text-accent"
      >
        <span className="animate-bob grid h-9 w-9 place-items-center rounded-full border-2 border-ink bg-panel">
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4 fill-none stroke-current stroke-[2.5]"
            aria-hidden="true"
          >
            <path d="M12 5v14M6 13l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        Scroll
      </a>
    </section>
  )
}
