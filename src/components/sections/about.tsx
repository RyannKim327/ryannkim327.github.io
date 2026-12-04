import SectionTitle from "@/components/ui/section-title"
import Tag from "@/components/ui/tag"
import type { devInterface, wakatimeInterface } from "@/interface"

const fallbackAbout =
  "I am Ryann Kim M. Sesgundo, a graduate of Bachelor of Science in Information Technology. I focus on web development and scripting for automation, using artificial intelligence to build projects that help people with their daily needs."

function decodeProjectName(name: string) {
  try {
    return decodeURIComponent(name)
  } catch {
    return name
  }
}

export default function About({
  dev,
  wakatime,
}: {
  dev: devInterface | null
  wakatime: wakatimeInterface | null
}) {
  const skills = dev?.skills ?? []
  const education = dev?.education ?? []
  const week = wakatime?.coding_in_a_week
  const languages = week?.languages.slice(0, 5) ?? []
  const topProjects = [...(wakatime?.projects ?? [])]
    .sort(
      (a, b) =>
        new Date(b.last_heartbeat_at).getTime() -
        new Date(a.last_heartbeat_at).getTime(),
    )
    .slice(0, 5)
    .map((project) => ({
      ...project,
      key: project.urlencoded_name,
      name: decodeProjectName(project.urlencoded_name),
    }))
  const totalMinutes =
    week?.categories.reduce(
      (sum, category) => sum + category.hours * 60 + category.minutes,
      0,
    ) ?? 0
  const totalLabel =
    totalMinutes >= 60
      ? `${Math.floor(totalMinutes / 60)}h ${totalMinutes % 60}m`
      : `${totalMinutes}m`

  return (
    <section id="about" className="scroll-mt-32 md:scroll-mt-20 px-4 py-16 sm:px-6 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          eyebrow="about me"
          title="A developer with a sketchbook mind"
          description="I like turning rough ideas into working things — clean interfaces on the front, dependable plumbing on the back, and a little automation wherever it saves someone a click."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-6">
            <div className="panel p-6 sm:p-8">
              <p className="text-base leading-relaxed sm:text-lg">
                {dev?.about ?? fallbackAbout}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                I&apos;m based in {dev?.address ?? "Lucena City"} and I&apos;m
                happiest when a project has a real user on the other side of it.
              </p>
            </div>

            {skills.length > 0 ? (
              <div className="panel p-6 sm:p-8">
                <h3 className="font-hand text-3xl text-accent">Toolbox</h3>
                <div className="mt-5 grid gap-5 sm:grid-cols-2">
                  {skills.map((skill) => (
                    <div key={skill.header}>
                      <p className="text-xs font-bold uppercase tracking-wide text-muted">
                        {skill.header}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {skill.content.map((item) => (
                          <Tag key={item}>{item}</Tag>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>

          <div className="space-y-6">
            {education.length > 0 ? (
              <div className="panel-sm p-6">
                <h3 className="font-hand text-2xl text-accent-2">Education</h3>
                <ol className="mt-4 space-y-4">
                  {education.map((item) => (
                    <li
                      key={`${item.degree}-${item.school}`}
                      className="border-l-2 border-ink/15 pl-4"
                    >
                      <p className="text-sm font-bold">{item.degree}</p>
                      <p className="text-sm text-muted">{item.school}</p>
                    </li>
                  ))}
                </ol>
              </div>
            ) : null}

            <div className="panel-sm p-6">
              <h3 className="font-hand text-2xl text-accent-2">Quick facts</h3>
              <dl className="mt-4 space-y-3 text-sm">
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wide text-muted">
                    Location
                  </dt>
                  <dd className="font-semibold">{dev?.address ?? "Lucena City"}</dd>
                </div>
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wide text-muted">
                    Email
                  </dt>
                  <dd>
                    <a
                      href={`mailto:${dev?.email ?? "weryses19@gmail.com"}`}
                      className="break-all font-semibold underline decoration-accent/50 decoration-2 underline-offset-4 hover:text-accent"
                    >
                      {dev?.email ?? "weryses19@gmail.com"}
                    </a>
                  </dd>
                </div>
                {dev?.phone ? (
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wide text-muted">
                      Phone
                    </dt>
                    <dd>
                      <a
                        href={`tel:${dev.phone.replace(/\s/g, "")}`}
                        className="font-semibold hover:text-accent"
                      >
                        {dev.phone}
                      </a>
                    </dd>
                  </div>
                ) : null}
              </dl>
            </div>

            {topProjects.length > 0 ? (
              <div className="panel-sm p-6">
                <h3 className="font-hand text-2xl text-accent-2">
                  Currently maintaining
                </h3>
                <ol className="mt-4 space-y-2">
                  {topProjects.map((project, index) => (
                    <li
                      key={project.key}
                      className="flex items-center gap-3 text-sm"
                    >
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 border-ink bg-accent/15 text-[10px] font-extrabold">
                        {index + 1}
                      </span>
                      {project.repository?.html_url ? (
                        <a
                          href={project.repository.html_url}
                          target="_blank"
                          rel="noreferrer"
                          className="min-w-0 flex-1 truncate font-semibold underline decoration-accent/50 decoration-2 underline-offset-4 hover:text-accent"
                        >
                          {project.name}
                        </a>
                      ) : (
                        <span className="min-w-0 flex-1 truncate font-semibold">
                          {project.name}
                        </span>
                      )}
                      <span className="shrink-0 text-xs text-muted">
                        {new Date(project.last_heartbeat_at).toLocaleDateString()}
                      </span>
                    </li>
                  ))}
                </ol>
                <p className="mt-3 text-xs text-muted">via WakaTime</p>
              </div>
            ) : null}

            {week ? (
              <div className="panel-sm p-6">
                <div className="flex items-end justify-between gap-3">
                  <h3 className="font-hand text-2xl text-accent-2">
                    This week
                  </h3>
                  <span className="text-xs font-bold uppercase tracking-wide text-muted">
                    {totalLabel} coded
                  </span>
                </div>
                <ul className="mt-4 space-y-2">
                  {languages.map((language) => (
                    <li
                      key={language.name}
                      className="flex items-center justify-between gap-3 text-sm"
                    >
                      <span className="font-semibold">{language.name}</span>
                      <span className="text-muted">
                        {language.hours}h {language.minutes}m
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-xs text-muted">via WakaTime</p>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  )
}
