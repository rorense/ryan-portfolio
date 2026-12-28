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
  highlights: string[]
}

export interface ExperienceEntry {
  company: string
  companyUrl?: string
  emoji?: string
  /** Newest first, never empty: Experience.tsx reads the first and last role. */
  roles: [ExperienceRole, ...ExperienceRole[]]
}
