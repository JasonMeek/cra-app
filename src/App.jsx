import { useEffect } from 'react'
import { useStore, useRoute, go } from './store.js'
import { SECTIONS, ROLE_SECTIONS, ROLE_META } from './data/roles.js'
import { EURLEX } from './law.jsx'
import Welcome from './views/Welcome.jsx'
import Home from './views/Home.jsx'
import Obligations from './views/Obligations.jsx'
import Scope from './views/Scope.jsx'
import Requirements from './views/Requirements.jsx'
import Engineering from './views/Engineering.jsx'
import Reporting from './views/Reporting.jsx'
import Conformity from './views/Conformity.jsx'
import Documents from './views/Documents.jsx'
import Penalties from './views/Penalties.jsx'
import Timeline from './views/Timeline.jsx'
import Glossary from './views/Glossary.jsx'
import { Verify, Escalate, Mandate, Policy, OssCheck, Buyer, Procure, SpeakUp, Assess, Enforce, Csirt, ModCheck } from './views/RoleViews.jsx'

const VIEWS = { home: Home, obligations: Obligations, scope: Scope, requirements: Requirements, engineering: Engineering, reporting: Reporting, conformity: Conformity, documents: Documents, penalties: Penalties, timeline: Timeline, glossary: Glossary, verify: Verify, escalate: Escalate, mandate: Mandate, policy: Policy, osscheck: OssCheck, buyer: Buyer, procure: Procure, speakup: SpeakUp, assess: Assess, enforce: Enforce, csirt: Csirt, modcheck: ModCheck }

export default function App() {
  const [s, set, toggle] = useStore()
  const route = useRoute()

  // The URL decides the role; fall back to the remembered role on first load.
  const role = ROLE_SECTIONS[route.role] ? route.role : null
  useEffect(() => {
    if (role && role !== s.role) set({ role })
    if (!route.role && !location.hash && s.role) go(s.role, 'home')
  }, [role]) // eslint-disable-line react-hooks/exhaustive-deps

  if (!role) return <Welcome current={s.role} />

  const sections = ROLE_SECTIONS[role]
  const section = sections.includes(route.section) ? route.section : 'home'
  const View = VIEWS[section]
  const props = { role, s, set, toggle, sections }

  return (
    <div className="shell">
      <header className="top">
        <a className="brand" href={`#/${role}/home`}>CRA navigator</a>
        <div className="who">
          <span className="rolepill">{ROLE_META[role].short}</span>
          <a className="switch" href="#/" onClick={() => set({ role: null })}>Switch<span className="hide-sm"> role</span></a>
        </div>
      </header>
      <div className="body">
        <nav className="side" aria-label="Sections">
          {sections.map((k) => (
            <a key={k} href={`#/${role}/${k}`} aria-current={k === section ? 'page' : undefined}>{SECTIONS[k].label}</a>
          ))}
        </nav>
        <main className="main">
          <View {...props} />
          <footer className="foot">
            Based on <a href={EURLEX} target="_blank" rel="noopener noreferrer">Regulation (EU) 2024/2847 (Cyber Resilience Act)</a>, OJ L, 20.11.2024. Article, recital and annex references open the official text on EUR-Lex in a new tab. A study aid, not legal advice; Commission guidance, delegated and implementing acts and harmonised standards add detail not shown here.
          </footer>
        </main>
      </div>
    </div>
  )
}
