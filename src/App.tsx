import { useEffect, useState } from "react"
import Header from "@/components/sections/header"
import Hero from "@/components/sections/hero"
import About from "@/components/sections/about"
import Experiences from "@/components/sections/experiences"
import Projects from "@/components/sections/projects"
import Certificates from "@/components/sections/certificates"
import Blogs from "@/components/sections/blogs"
import Feedback from "@/components/sections/feedback"
import Footer from "@/components/sections/footer"
import { get } from "@/lib/api"
import type {
  blogInterface,
  certsInterface,
  devInterface,
  experiencesInterface,
  feedbackInterface,
  portfolioInterface,
  projectInterface,
  wakatimeInterface,
} from "@/interface"

const initialData: portfolioInterface = {
  blogs: [],
  certificates: [],
  experiences: [],
  feedbacks: [],
  projects: [],
  projectCategories: [],
  dev: null,
  wakatime: null,
}

export default function App() {
  const [data, setData] = useState<portfolioInterface>(initialData)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let alive = true

    const load = async () => {
      const [blogs, certificates, dev, experiences, feedbacks, projectData, wakatime] =
        await Promise.all([
          get<blogInterface[]>("blog", { limit: 12 }),
          get<certsInterface[]>("certs", { limit: 24 }),
          get<devInterface>("dev"),
          get<experiencesInterface[]>("experiences"),
          get<feedbackInterface[]>("feedback"),
          get<projectInterface>("projects"),
          get<wakatimeInterface>("wakatime"),
        ])

      if (!alive) return

      setData({
        blogs: blogs ?? [],
        certificates: certificates ?? [],
        experiences: experiences ?? [],
        feedbacks: feedbacks ?? [],
        projects: projectData?.projects ?? [],
        projectCategories: projectData?.categories ?? [],
        dev: dev ?? null,
        wakatime: wakatime ?? null,
      })
      setLoading(false)
    }

    void load()

    return () => {
      alive = false
    }
  }, [])

  const currentYear = new Date().getFullYear()
  const earliest = data.experiences.length
    ? Math.min(...data.experiences.map((item) => item.year))
    : currentYear
  const years = data.experiences.length
    ? Math.max(1, currentYear - earliest)
    : 0

  const stats = [
    { label: "Years", value: years ? `${years}+` : "—" },
    { label: "Projects", value: data.projects.length ? `${data.projects.length}` : "—" },
    {
      label: "Certs",
      value: data.certificates.length ? `${data.certificates.length}` : "—",
    },
  ]

  return (
    <div className="relative z-10 flex min-h-dvh flex-col">
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:border-2 focus:border-ink focus:bg-panel focus:px-4 focus:py-2 focus:font-bold"
      >
        Skip to content
      </a>

      {loading ? (
        <div className="fixed inset-x-0 top-0 z-[60] h-1 animate-pulse bg-accent" />
      ) : null}

      <Header />

      <main className="flex-1">
        <Hero dev={data.dev} stats={stats} />
        <About dev={data.dev} wakatime={data.wakatime} />
        <Experiences data={data.experiences} />
        <Projects
          projects={data.projects}
          categories={data.projectCategories}
        />
        <Certificates data={data.certificates} />
        <Blogs data={data.blogs} />
        <Feedback feedbacks={data.feedbacks} />
      </main>

      <Footer dev={data.dev} />

      <a
        href="#top"
        aria-label="Back to top"
        className="fixed bottom-5 right-5 z-40 grid h-11 w-11 place-items-center rounded-full border-2 border-ink bg-panel text-lg font-extrabold shadow-[2px_2px_0_0_var(--color-ink)] transition-transform hover:-translate-y-0.5"
      >
        ↑
      </a>
    </div>
  )
}
