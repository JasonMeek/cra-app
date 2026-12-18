import { useState } from 'react'
import { GLOSS } from '../data/content.js'
import { Page } from '../ui.jsx'
import { L } from '../law.jsx'

const SUPPLY = ['importer', 'distributor', 'representative']
const TECHNICAL = ['Remote data processing', 'Component', 'Logical connection', 'Physical connection', 'Indirect connection', 'Exploitable vulnerability', 'Incident having an impact on the security of the product', 'Cybersecurity risk']
// Terms each role does not need. Everything else is shown.
const HIDE = {
  importer: [...TECHNICAL, 'Software bill of materials (SBOM)', 'Open-source software steward', 'Free and open-source software'],
  distributor: [...TECHNICAL, 'Software bill of materials (SBOM)', 'Open-source software steward', 'Free and open-source software'],
  representative: [...TECHNICAL, 'Open-source software steward', 'Free and open-source software'],
  user: ['Logical connection', 'Physical connection', 'Indirect connection', 'Economic operator', 'Placing on the market', 'Notified body', 'Conformity assessment', 'ADCO', 'Open-source software steward', 'Authorised representative', 'Importer', 'Distributor', 'Incident having an impact on the security of the product', 'Exploitable vulnerability'],
  oss: ['Importer', 'Distributor', 'Authorised representative', 'Notified body', 'ADCO'],
  steward: ['Importer', 'Distributor', 'Authorised representative', 'Notified body'],
}

export default function Glossary({ role }) {
  const [q, setQ] = useState('')
  const hide = HIDE[role] || []
  const list = GLOSS.filter(([t, d]) => !hide.includes(t) && (t + ' ' + d).toLowerCase().includes(q.toLowerCase()))
  return (
    <Page title="Glossary" lead={`Definitions from Art 3 that matter for ${SUPPLY.includes(role) ? 'your supply-chain role' : 'your role'}.`}>
      <div className="field narrow"><label htmlFor="gq">Search terms</label><input id="gq" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="e.g. support period" /></div>
      <dl className="gl">
        {list.length ? list.map(([t, d]) => <div key={t}><dt>{t}</dt><dd><L>{d}</L></dd></div>) : <p className="muted">No term matches.</p>}
      </dl>
    </Page>
  )
}
