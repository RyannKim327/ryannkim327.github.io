export type json = Record<string, unknown>

export interface blogInterface {
  id: number
  title: string
  tags: string[]
  time: string
  content: string
}

export interface certsInterface {
  category: string
  link?: string
  url: string
  source: string
}

export interface experiencesInterface {
  content: string[]
  icon: string
  title: string
  year: number
}

export interface feedbackInterface {
  application: string
  userId: string
  message: string
  date: string
}

export interface contactInterface {
  name: string
  email: string
  content: string
}

export interface downloadInterface {
  id?: string
  name: string
  description: string
  downloadLink: string
  downloads?: number
}

export interface projectInterface {
  categories: string[]
  projects: projectsInterface[]
}

export interface projectsInterface {
  category: string[]
  description: string
  img?: string
  link?: string
  name: string
  src: string
}

export interface educationInterface {
  degree: string
  school: string
}

export interface jobInterface {
  company: string
  description: string
  title: string
  year: string
}

export interface hackathonInterface {
  organizer: string
  position?: string
  technologies: string[]
  title: string
  year: number
  description?: string
}

export interface skillInterface {
  header: string
  content: string[]
}

export interface devInterface {
  about: string
  address: string
  education: educationInterface[]
  email: string
  first_name: string
  middle_name: string
  last_name: string
  phone: string
  position: string
  skills: skillInterface[]
  job: jobInterface[]
  hackathons: hackathonInterface[]
}

interface durationInterface {
  name: string
  hours: number
  minutes: number
}

export interface wakatimeProjectInterface {
  urlencoded_name: string
  created_at: string
  last_heartbeat_at: string
  repository?: {
    html_url?: string
    description?: string
    name?: string
  }
}

export interface wakatimeInterface {
  coding_in_a_week: {
    categories: durationInterface[]
    languages: durationInterface[]
    daily_average_including_other_language: number
  }
  projects: wakatimeProjectInterface[]
}

export interface portfolioInterface {
  blogs: blogInterface[]
  certificates: certsInterface[]
  experiences: experiencesInterface[]
  feedbacks: feedbackInterface[]
  projects: projectsInterface[]
  projectCategories: string[]
  dev: devInterface | null
  wakatime: wakatimeInterface | null
}
