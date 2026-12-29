import type { ExperienceEntry } from '../types'

export const experience: ExperienceEntry[] = [
  {
    company: 'Gherkin Media',
    companyUrl: 'https://gherkinmedia.co.nz',
    emoji: '🥒',
    roles: [
      {
        role: 'Technical Lead',
        period: 'Dec 2026 – Present',
        highlights: [
          'Set the technical direction for client websites and applications, and own decisions on migrations, hosting, plugins and changes to live sites.',
          'Manage the development team: assign work, review code and set technical standards.',
          'Keep client sites secure, reliable and online, covering care plans, WordPress hosting, DNS and email deliverability.',
          'Run and extend the in-house AI system I built as a developer, adding automations that cut manual work for the team.',
        ],
      },
      {
        role: 'Full Stack Developer',
        period: 'Jun 2024 – Nov 2026',
        highlights: [
          'Maintained more than 600 client websites across New Zealand, Australia, the United States and the United Kingdom.',
          'Developed and customised WordPress and Shopify sites, along with REST API and SQL/NoSQL integrations.',
          'Designed and built the company’s in-house AI system, centralising client context and automating repetitive tasks.',
          'Saved the company tens of thousands of dollars through website migrations and performance optimisation.',
          'Mentored and managed interns through code reviews, pair programming and structured feedback.',
        ],
      },
    ],
  },
  {
    company: 'Self-Employed',
    roles: [
      {
        role: 'Freelance Web Developer',
        period: 'Oct 2023 – May 2024',
        highlights: [
          'Built e-commerce and full stack web applications using React and Next.js.',
          'Delivered online stores that generated more than $5,000 in sales.',
        ],
      },
    ],
  },
  {
    company: 'Ghella Abergeldie JV',
    roles: [
      {
        role: 'Plant and Equipment / Mechanical Engineer',
        period: 'Apr 2021 – Mar 2023',
        highlights: [
          'Implemented a site-wide pre-start check application that improved efficiency by 60%.',
          'Managed the asset database for plant and equipment across multiple project sites.',
          'Led the water treatment plant division, providing operational and administrative support.',
          'Represented the health and safety committee, raising concerns and implementing improvements on the microtunnel sites.',
          'Provided technical, administrative and organisational support to the Shafts and Microtunnels Mechanical team on Auckland’s Central Interceptor project.',
        ],
      },
    ],
  },
]
