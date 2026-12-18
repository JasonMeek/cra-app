import { MS, MORE } from '../data/content.js'
import { ROLE_DATES } from '../data/roles.js'
import { Page, D, fmt, daysUntil } from '../ui.jsx'
import { L } from '../law.jsx'

export default function Timeline({ role }) {
  const items = [...MS, ...MORE].filter((m) => ROLE_DATES[role].includes(m.d)).sort((a, b) => D(a.d) - D(b.d))
  return (
    <Page title="Key dates for you" lead="Only the dates that change something for your role.">
      <ol className="tl">
        {items.map((m) => {
          const d = daysUntil(m.d)
          return (
            <li key={m.d} className={d <= 0 ? 'past' : ''}>
              <span className="dot" />
              <div>
                <b>{fmt(D(m.d))}</b>
                <span className="t">{m.t}</span>
                <span className="muted"><L>{m.s}</L></span>
              </div>
              <span className="when">{d > 0 ? `in ${d} days` : d === 0 ? 'today' : 'applies now'}</span>
            </li>
          )
        })}
      </ol>
    </Page>
  )
}
