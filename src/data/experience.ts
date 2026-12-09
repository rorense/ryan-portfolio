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
        current: true,
        highlights: [
          'Lead the technical direction for how Gherkin Media builds, hosts and maintains client websites and applications.',
          'Own key technical decisions, including migrations, hosting, plugins and changes to live sites.',
          'Manage the development team by assigning work, reviewing code, setting technical standards and mentoring interns.',
          'Deliver client projects in WordPress, Shopify and custom applications on schedule and to a launch-ready standard.',
          'Maintain the security, reliability and uptime of client sites, covering care plans, WordPress hosting, DNS and email deliverability.',
          'Develop and run the company’s in-house AI system and automations, reducing manual work across the team.',
        ],
      },
      {
        role: 'Full Stack Developer',
        period: 'Jun 2024 – Nov 2026',
        highlights: [
          'Maintained websites for more than 600 clients across New Zealand, Australia, the United States and the United Kingdom.',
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
          'Improved user engagement by up to 40% through UX and performance improvements.',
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
