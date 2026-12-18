import { MODS, MATRIX } from '../data/content.js'
import { Page } from '../ui.jsx'
import { L } from '../law.jsx'
import { ClassPicker } from './Scope.jsx'

export default function Conformity({ s, set }) {
  return (
    <Page title="Conformity assessment" lead="Pick your product's category to see the routes open to you, then follow the steps: technical documentation, assessment, declaration and CE marking.">
      <ClassPicker s={s} set={set} />
      <h2>The four routes (<L>{'Art 32, Annex VIII'}</L>)</h2>
      <div className="cards four">
        {MODS.map((m) => <div key={m[0]} className="card static"><b className="big">{m[0]}</b><b>{m[1]}</b><span><L>{m[2]}</L></span></div>)}
      </div>
      <h2>Routes by class</h2>
      <div className="scroll">
        <table>
          <thead><tr><th>Class</th><th>Module A</th><th>Modules B + C</th><th>Module H</th><th>EU certification</th></tr></thead>
          <tbody>{MATRIX.map((r, i) => <tr key={i}>{r.map((c, j) => j ? <td key={j} className={c === 'Yes' ? 'y' : c === 'No' ? 'n' : ''}><L>{c}</L></td> : <th key={j}><L>{c}</L></th>)}</tr>)}</tbody>
        </table>
      </div>
      <p className="muted"><L>{`Harmonised standards, common specifications and EU cybersecurity certificates give a presumption of conformity for the requirements they cover (Art 27). An EU certificate at "substantial" or higher removes the need for third-party assessment of the requirements it covers (Art 27(9)). SMEs pay proportionately reduced fees (Art 32(6)). Software counts as "produced" when it is compiled, built, packaged or made available for download (recital 92).`}</L></p>
    </Page>
  )
}
