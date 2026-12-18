import { useState } from 'react'
import { ROLE_META, FINDER } from '../data/roles.js'
import { daysUntil } from '../ui.jsx'
import { L, EURLEX } from '../law.jsx'

const GROUPS = ['Make', 'Sell', 'Open source', 'Use', 'Oversee']

function Finder() {
  const [path, setPath] = useState(['start'])
  const cur = path[path.length - 1]
  const answer = (v) => setPath([...path, FINDER[cur][v]])
  if (cur.startsWith('=')) {
    const r = cur.slice(1)
    return (
      <div className="finder done">
        <p className="muted">Your role</p>
        <h3>{ROLE_META[r].short}</h3>
        <p>{ROLE_META[r].blurb}</p>
        <div className="row">
          <a className="btn pri" href={`#/${r}/home`}>Open the {ROLE_META[r].short.toLowerCase()} view</a>
          <button className="btn" onClick={() => setPath(['start'])}>Start again</button>
        </div>
        <p className="muted small">One company can hold several roles. Run the finder again for each product line.</p>
      </div>
    )
  }
  const f = FINDER[cur]
  return (
    <div className="finder">
      <p className="muted">Question {path.length}</p>
      <h3>{f.q}</h3>
      {f.h && <p className="muted"><L>{f.h}</L></p>}
      <div className="row">
        <button className="btn pri" onClick={() => answer('yes')}>Yes</button>
        <button className="btn" onClick={() => answer('no')}>No</button>
        {path.length > 1 && <button className="btn ghost" onClick={() => setPath(path.slice(0, -1))}>Back</button>}
      </div>
    </div>
  )
}

export default function Welcome({ current }) {
  const days = daysUntil('2027-12-11')
  return (
    <div className="welcome">
      <header className="hero">
        <div className="wrap herogrid">
          <div>
            <p className="kicker">EU Cyber Resilience Act · Regulation (EU) 2024/2847</p>
            <h1>What does the CRA ask of you?</h1>
            <p className="lead">Choose your role. The whole app then shows only the obligations, requirements, deadlines and tools that apply to you.</p>
          </div>
          <div className="countbox">
            <b>{days > 0 ? days : 'In force'}</b>
            <span>{days > 0 ? 'days until full application on 11 December 2027' : 'Fully applicable since 11 December 2027'}</span>
            <span className="pill live">Vulnerability and incident reporting in force since 11 September 2026</span>
          </div>
        </div>
      </header>
      <div className="wrap welcomegrid">
        <div>
          <h2>I am a…</h2>
          {GROUPS.map((g) => (
            <div key={g} className="rgroup">
              <h3>{g}</h3>
              <div className="rcards">
                {Object.entries(ROLE_META).filter(([, m]) => m.group === g).map(([id, m]) => (
                  <a key={id} className={'rcard' + (id === current ? ' cur' : '')} href={`#/${id}/home`}>
                    <b>{m.short}</b>
                    <span>{m.blurb}</span>
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
        <aside>
          <h2>Not sure?</h2>
          <Finder />
        </aside>
      </div>
      <footer className="wrap foot">Based on <a href={EURLEX} target="_blank" rel="noopener noreferrer">Regulation (EU) 2024/2847</a>, OJ L, 20.11.2024. Article, recital and annex references open the official text on EUR-Lex in a new tab. A study aid, not legal advice. Your role and progress are stored only in this browser.</footer>
    </div>
  )
}
