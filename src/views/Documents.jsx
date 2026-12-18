import { DOCS } from '../data/content.js'
import { Page, Note } from '../ui.jsx'
import { L } from '../law.jsx'

const LEAD = {
  representative: 'You hold the declaration and technical documentation for authorities for 10 years after placing on the market, or the support period if longer, and produce them on reasoned request (Art 18(3)).',
  nb: 'What a manufacturer must put in front of you. Technical documentation must be in an official language of your Member State or one you accept (Art 31(4)).',
}

export default function Documents({ role }) {
  // Representatives and notified bodies do not write user instructions, so they see the two files they handle.
  const docs = role === 'representative' ? DOCS.filter((d) => !/Annex II/.test(d[0])) : DOCS
  return (
    <Page title="Documents" lead={LEAD[role] || 'What you must draw up before placing the product on the market, keep updated at least during the support period, and retain for 10 years or the support period, whichever is longer (Art 13(12)–(13), 31).'}>
      {!LEAD[role] && <Note>Micro and small enterprises may use the Commission's simplified technical documentation form (Art 33(5)). Where other EU law also requires documentation or a declaration, draw up one set and one declaration covering all of it (Art 28(3), 31(3)).</Note>}
      <div className="cards three">
        {docs.map((d) => (
          <div key={d[0]} className="card static">
            <b><L>{d[0]}</L></b>
            <ul>{d[1].map((x, i) => <li key={i}><L>{x}</L></li>)}</ul>
          </div>
        ))}
      </div>
    </Page>
  )
}
