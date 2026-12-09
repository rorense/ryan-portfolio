import { experience } from '../../data/experience'
import type { ExperienceEntry } from '../../types'

const monthIndex: Record<string, number> = {
  Jan: 0,
  Feb: 1,
  Mar: 2,
  Apr: 3,
  May: 4,
  Jun: 5,
  Jul: 6,
  Aug: 7,
  Sep: 8,
  Oct: 9,
  Nov: 10,
  Dec: 11,
}

function parseMonthYear(value = '') {
  const [month, year] = value.trim().split(' ')
  const monthValue = monthIndex[month]
  const yearValue = Number(year)

  if (monthValue === undefined || Number.isNaN(yearValue)) {
    return null
  }

  return { month: monthValue, year: yearValue }
}

function formatDuration(period: string) {
  const [startRaw, endRaw] = period.split(/ [-–] /).map((part) => part.trim())
  const start = parseMonthYear(startRaw)
  if (!start) {
    return ''
  }

  const end =
    endRaw === 'Present'
      ? { month: new Date().getMonth(), year: new Date().getFullYear() }
      : parseMonthYear(endRaw)

  if (!end) {
    return ''
  }

  const totalMonths = (end.year - start.year) * 12 + (end.month - start.month) + 1
  if (totalMonths <= 0) {
    return ''
  }

  const years = Math.floor(totalMonths / 12)
  const months = totalMonths % 12

  if (years > 0 && months > 0) {
    return `${years} year${years === 1 ? '' : 's'}, ${months} month${months === 1 ? '' : 's'}`
  }
  if (years > 0) {
    return `${years} year${years === 1 ? '' : 's'}`
  }
  return `${months} month${months === 1 ? '' : 's'}`
}

function splitPeriod(period: string) {
  const [start = '', end = ''] = period.split(/ [-–] /).map((part) => part.trim())
  return { start, end }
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
          className="underline decoration-ink-soft decoration-1 underline-offset-4 transition-colors duration-200 hover:text-vermilion hover:decoration-vermilion"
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
          {/* Hairline marker, drawn rather than set as a dash character. */}
          <span aria-hidden="true" className="mt-[0.8em] h-px w-3 shrink-0 bg-ink-soft/45" />
          <span>{highlight}</span>
        </li>
      ))}
    </ul>
  )
}

const row = 'grid gap-x-10 gap-y-4 md:grid-cols-[9rem_1fr]'
const roleTitle =
  'font-serif text-2xl font-normal leading-tight tracking-[-0.015em] text-ink md:text-[1.75rem]'

/** One role at one employer: the role leads, the company sits under it. */
function SingleRole({ entry }: { entry: ExperienceEntry }) {
  const [only] = entry.roles

  return (
    <article className={`${row} border-t border-rule py-8 last:border-b md:py-10`}>
      <div className="md:pt-2">
        <PeriodMeta period={only.period} current={only.current} />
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
  const tenure = `${splitPeriod(oldest.period).start} – ${splitPeriod(newest.period).end}`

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
              <PeriodMeta period={item.period} current={item.current} />
            </div>
            <div className="border-l border-rule-soft pl-5 md:pl-6">
              <h4 className="font-serif text-xl font-normal leading-tight tracking-[-0.01em] text-ink md:text-[1.375rem]">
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
    <section id="experience" className="wrap scroll-mt-20 border-t border-rule py-14 md:py-20">
      <div className="grid gap-x-10 gap-y-8 md:grid-cols-12">
        <div className="md:col-span-3">
          <h2 className="section-title">Where I’ve clocked in.</h2>
        </div>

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
