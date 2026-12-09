export interface Project {
  title: string
  description: string
  outcome: string
  stack: string[]
  heroImage: string
  liveUrl?: string
  githubUrl?: string
  category: string
  featured?: boolean
}

export interface ExperienceRole {
  role: string
  period: string
  current?: boolean
  highlights: string[]
}

/** One employer. Roles run newest first; more than one role renders as a grouped block. */
export interface ExperienceEntry {
  company: string
  companyUrl?: string
  emoji?: string
  roles: ExperienceRole[]
}
