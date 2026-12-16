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

type Month = 'Jan' | 'Feb' | 'Mar' | 'Apr' | 'May' | 'Jun' | 'Jul' | 'Aug' | 'Sep' | 'Oct' | 'Nov' | 'Dec'
type MonthYear = `${Month} ${number}`

export interface ExperienceRole {
  role: string
  /** Experience.tsx parses this for the duration line, so a typo fails the build instead of hiding it. */
  period: `${MonthYear} – ${MonthYear | 'Present'}`
  current?: boolean
  highlights: string[]
}

/** One employer. Roles run newest first; more than one role renders as a grouped block. */
export interface ExperienceEntry {
  company: string
  companyUrl?: string
  emoji?: string
  /** At least one: Experience.tsx reads the first role, so an empty list fails the build instead of crashing the page. */
  roles: [ExperienceRole, ...ExperienceRole[]]
}
