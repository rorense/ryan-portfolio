import { experience } from '../../data/experience'
import type { ExperienceEntry } from '../../types'

const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/** 'Jun 2024' as a count of months, so two dates subtract. The type of `period` has checked the format. */
function toMonths(date: string) {
  return Number(date.slice(4)) * 12 + monthNames.indexOf(date.slice(0, 3))
}

function plural(count: number, unit: string) {
  return `${count} ${unit}${count === 1 ? '' : 's'}`
}

function formatDuration(period: string) {
  const [start, end] = period.split(' – ')
  const now = new Date()
  const last = end === 'Present' ? now.getFullYear() * 12 + now.getMonth() : toMonths(end)
  // A role can be listed before its first month starts; it then has no duration yet.
  const total = Math.max(0, last - toMonths(start) + 1)
  const years = Math.floor(total / 12)
  const months = total % 12

  return [years && plural(years, 'year'), months && plural(months, 'month')].filter(Boolean).join(', ')
}

function PeriodMeta({ period, current }: { period: string; current?: boolean }) {
  const duration = formatDuration(period)

  return (
    <>
      <p className="label tabular-nums">{period}</p>
      {duration && <p className="mt-1 text-sm tabular-nums text-ink-soft">{duration}</p>}
      {current && <p className="label mt-3 text-vermilion">Current</p>}
    </>
  )
}

function CompanyName({ entry }: { entry: ExperienceEntry }) {
  return (
    <>
      {entry.companyUrl ? (
        <a
          href={entry.companyUrl}
          target="_blank"
          rel="noreferrer"
          className="link underline-offset-4"
        >
          {entry.company}
        </a>
      ) : (
        entry.company
      )}
      {entry.emoji && <span aria-hidden="true"> {entry.emoji}</span>}
    </>
  )
}

function Highlights({ items }: { items: string[] }) {
  return (
    <ul className="mt-5 max-w-measure space-y-2.5 text-ink-mid">
      {items.map((highlight) => (
        <li key={highlight} className="flex gap-3 leading-[1.6]">
          <span aria-hidden="true" className="mt-[0.8em] h-px w-3 shrink-0 bg-ink-soft/45" />
          <span>{highlight}</span>
        </li>
      ))}
    </ul>
  )
}

const row = 'grid gap-x-10 gap-y-4 md:grid-cols-[9rem_1fr]'
const roleTitle = 'text-2xl leading-tight tracking-[-0.015em] md:text-[1.75rem]'

/** One role at one employer: the role leads, the company sits under it. */
function SingleRole({ entry }: { entry: ExperienceEntry }) {
  const [only] = entry.roles

  return (
    <article className={`${row} border-t border-rule py-8 last:border-b md:py-10`}>
      <div className="md:pt-2">
        <PeriodMeta period={only.period} current={only.period.endsWith('Present')} />
      </div>
      <div>
        <h3 className={roleTitle}>{only.role}</h3>
        <p className="mt-1.5 text-ink-soft">
          <CompanyName entry={entry} />
        </p>
        <Highlights items={only.highlights} />
      </div>
    </article>
  )
}

/** Several roles at one employer: the company leads, and each role hangs off a rule beneath it. */
function GroupedRoles({ entry }: { entry: ExperienceEntry }) {
  const newest = entry.roles[0]
  const oldest = entry.roles[entry.roles.length - 1]
  const tenure = `${oldest.period.split(' – ')[0]} – ${newest.period.split(' – ')[1]}`

  return (
    <article className="border-t border-rule py-8 last:border-b md:py-10">
      <div className={row}>
        <div className="md:pt-2">
          <PeriodMeta period={tenure} />
        </div>
        <div>
          <h3 className={roleTitle}>
            <CompanyName entry={entry} />
          </h3>
          <p className="mt-1.5 text-ink-soft">{entry.roles.length} roles</p>
        </div>
      </div>

      <ol className="mt-8 space-y-10 md:mt-10">
        {entry.roles.map((item) => (
          <li key={`${item.role}-${item.period}`} className={row}>
            <div className="md:pt-1">
              <PeriodMeta period={item.period} current={item.period.endsWith('Present')} />
            </div>
            <div className="border-l border-rule-soft pl-5 md:pl-6">
              <h4 className="text-xl leading-tight tracking-[-0.01em] md:text-[1.375rem]">
                {item.role}
              </h4>
              <Highlights items={item.highlights} />
            </div>
          </li>
        ))}
      </ol>
    </article>
  )
}

export function Experience() {
  return (
    <section id="experience" className="wrap section">
      <div className="grid gap-x-10 gap-y-8 md:grid-cols-12">
        <h2 className="section-title md:col-span-3">Where I’ve clocked in.</h2>

        <div className="md:col-span-9">
          {experience.map((entry) =>
            entry.roles.length > 1 ? (
              <GroupedRoles key={entry.company} entry={entry} />
            ) : (
              <SingleRole key={entry.company} entry={entry} />
            ),
          )}
        </div>
      </div>
    </section>
  )
}
