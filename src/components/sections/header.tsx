const links = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Certificates", href: "#certificates" },
  { label: "Writing", href: "#writing" },
  { label: "Downloads", href: "#/download" },
]

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b-2 border-ink/10 bg-paper/85 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href="#top" className="flex shrink-0 items-center gap-2">
          <span className="grid h-10 w-10 place-items-center rounded-full border-2 border-ink bg-accent shadow-[2px_2px_0_0_var(--color-ink)]">
            <img
              src="/logo.png"
              alt=""
              className="h-7 w-7 object-contain dark:invert"
            />
          </span>
          <span className="font-hand text-2xl leading-none">RyannKim327</span>
        </a>

        <nav className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-muted transition-colors hover:text-accent"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a href="#contact" className="btn btn-ghost hidden text-sm md:inline-flex">
          Let&apos;s talk
        </a>
        <a href="#contact" className="btn btn-solid text-sm md:hidden">
          Contact
        </a>
      </div>

      <nav className="no-scrollbar flex items-center gap-5 overflow-x-auto border-t-2 border-ink/10 px-4 py-2 text-sm font-semibold md:hidden">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="shrink-0 whitespace-nowrap text-muted hover:text-accent"
          >
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  )
}
