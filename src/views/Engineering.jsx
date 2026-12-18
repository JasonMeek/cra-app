import { TECH } from '../data/content.js'
import { Page, Ref } from '../ui.jsx'
import { L } from '../law.jsx'

export default function Engineering() {
  return (
    <Page title="Provisions with technical impact" lead="Everything outside Annex I that changes what you design, build, ship, document or operate, grouped by engineering topic.">
      <div className="chips">
        {TECH.map((g) => <a key={g.g} href={'#tg-' + g.g} onClick={(e) => { e.preventDefault(); document.getElementById('tg-' + g.g)?.scrollIntoView({ block: 'start' }) }}>{g.n}</a>)}
      </div>
      {TECH.map((g) => (
        <div key={g.g} id={'tg-' + g.g} className="tg">
          <h2>{g.n}</h2>
          <div className="rl">
            {g.items.map((i, n) => (
              <div className="ri" key={n}>
                <div><b><L>{i[0]}</L></b><Ref r={i[1]} /></div>
                <p><L>{i[2]}</L></p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </Page>
  )
}
