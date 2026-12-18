import { useEffect, useState } from 'react'
import { Page, Note, fmtT, localISO } from '../ui.jsx'
import { L } from '../law.jsx'

const H = 36e5
const dur = (m) => { const h = Math.floor(m / H); return h >= 48 ? `${Math.floor(h / 24)} days ${h % 24} h` : `${h} h ${Math.floor((m % H) / 6e4)} min` }

function rows(s) {
  const v = s.rtype === 'v'
  const a = new Date(s.aware)
  if (!s.aware || isNaN(a)) return null
  const out = [
    ['24 h', 'Early warning', new Date(+a + 24 * H), v ? ['Which Member States the product is available in, where known'] : ['Whether the incident is suspected to be caused by unlawful or malicious acts', 'Which Member States the product is available in, where known']],
    ['72 h', v ? 'Vulnerability notification' : 'Incident notification', new Date(+a + 72 * H), v ? ['General information about the product', 'General nature of the exploit and the vulnerability', 'Corrective or mitigating measures taken, and those users can take', 'How sensitive you consider the information'] : ['Nature of the incident and initial assessment', 'Corrective or mitigating measures taken, and those users can take', 'How sensitive you consider the information']],
  ]
  if (v) {
    const f = new Date(s.fix)
    out.push(['14 days', 'Final report', s.fix && !isNaN(f) ? new Date(+f + 14 * 864e5) : null, ['Description of the vulnerability, its severity and impact', 'Information on any malicious actor exploiting it, where available', 'Details of the security update or other corrective measures'], '14 days after a fix or mitigation is available'])
  } else {
    const n = new Date(s.notif); let d = null
    if (s.notif && !isNaN(n)) { d = new Date(n); d.setMonth(d.getMonth() + 1) }
    out.push(['1 month', 'Final report', d, ['Detailed description, severity and impact', 'Type of threat or likely root cause', 'Applied and ongoing mitigation measures'], 'One month after the 72-hour incident notification'])
  }
  return out
}

export default function Reporting({ role, s, set }) {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => { const t = setInterval(() => setNow(new Date()), 60000); return () => clearInterval(t) }, [])
  useEffect(() => { if (!s.aware) set({ aware: localISO(new Date(Date.now() - 5 * H)) }) }, []) // eslint-disable-line react-hooks/exhaustive-deps
  const steward = role === 'steward'
  const r = rows(s)
  return (
    <Page title="Reporting clock (Article 14)" lead="Applies since 11 September 2026 to every in-scope product, including those placed on the market before 11 December 2027 (Art 69(3), 71(2)).">
      {steward && <Note>As a steward you must notify actively exploited vulnerabilities to the extent you are involved in the development of the product, and severe incidents affecting the network and information systems you provide for its development, such as repositories, build systems or package hosting, and inform users of them (Art 24(3)). You cannot be fined (Art 64(10)(b)).</Note>}
      <div className="two">
        <div>
          <div className="field"><label htmlFor="rtype">What happened?</label>
            <select id="rtype" value={s.rtype} onChange={(e) => set({ rtype: e.target.value })}>
              <option value="v">Actively exploited vulnerability</option>
              <option value="i">{steward ? 'Severe incident on development infrastructure you provide' : 'Severe incident affecting product security'}</option>
            </select></div>
          <div className="field"><label htmlFor="aware">When did you become aware of it?</label><input id="aware" type="datetime-local" value={s.aware} onChange={(e) => set({ aware: e.target.value })} /></div>
          {s.rtype === 'v'
            ? <div className="field"><label htmlFor="fix">When did a fix or mitigation become available? (optional)</label><input id="fix" type="datetime-local" value={s.fix} onChange={(e) => set({ fix: e.target.value })} /></div>
            : <div className="field"><label htmlFor="notif">When did you submit the 72-hour incident notification? (optional)</label><input id="notif" type="datetime-local" value={s.notif} onChange={(e) => set({ notif: e.target.value })} /></div>}
          <div className="clock">
            {!r ? <p className="muted">Enter when you became aware to see your deadlines.</p> : r.map((x, i) => (
              <div key={i} className={'dl' + (x[2] && x[2] < now ? ' over' : '')}>
                <b className="k">{x[0]}</b>
                <div><b>{x[1]}</b><br />{x[2] ? fmtT(x[2]) : <span className="muted">{x[4]}</span>}<ul>{x[3].map((y, n) => <li key={n}>{y}</li>)}</ul></div>
                <span className="w">{x[2] ? (x[2] < now ? 'Overdue by ' + dur(now - x[2]) : dur(x[2] - now) + ' left') : ''}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="box">
          <h3>Where to report</h3>
          <ul>
            <li><L>{`Through ENISA's single reporting platform, at the end-point of the CSIRT designated as coordinator; ENISA has simultaneous access (Art 14(7), 16).`}</L></li>
            <li><L>{`Use the CSIRT of your main establishment: where cybersecurity decisions about your products are mainly taken, otherwise where you have most EU employees.`}</L></li>
            {!steward && <li><L>{`No EU establishment? In order: the Member State of your authorised representative for most products, then your largest importer, then largest distributor, then where most users are.`}</L></li>}
          </ul>
          <h3>What counts</h3>
          <ul>
            <li><b>Actively exploited:</b> <L>{`reliable evidence a malicious actor exploited it without the system owner's permission. Good-faith research findings are not reportable (Art 3(42), recital 68).`}</L></li>
            <li><b>Severe incident:</b> <L>{`affects or could affect protection of sensitive or important data or functions, or leads or could lead to malicious code in the product or users' systems (Art 14(5)). Includes compromise of your release channel (recital 68).`}</L></li>
          </ul>
          <h3>Also</h3>
          <ul>
            <li><L>{`Inform affected users and the mitigations they can apply, where appropriate in machine-readable form (Art 14(8)).`}</L></li>
            <li><L>{`Flag how sensitive the information is; the CSIRT may delay dissemination on justified grounds (Art 14(2), 16(2)).`}</L></li>
            <li><L>{`The CSIRT may request an intermediate report (Art 14(6)). Notifying does not by itself increase liability (Art 17(4)).`}</L></li>
            {!steward && <li><L>{`Micro and small enterprises cannot be fined for missing the 24-hour early warning (Art 64(10)(a)). CSIRTs offer helpdesk support to SMEs (Art 17(6)).`}</L></li>}
          </ul>
        </div>
      </div>
    </Page>
  )
}
