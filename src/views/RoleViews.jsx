// Views that exist for one or two roles only.
import { VERIFY, ESCALATE, MANDATE, POLICY, OSSTEST, BUYER, MODCHECK, ASSESS, ENFORCE, CSIRT } from '../data/roles.js'
import { Page, Checklist, RefList, Note, Ref } from '../ui.jsx'
import { L } from '../law.jsx'

export function Verify({ role, s, toggle }) {
  const items = VERIFY.filter((v) => v.r.includes(role)).map((v) => [v.t, v.d, v.ref])
  return (
    <Page title="Pre-sale checks" lead={role === 'importer' ? 'Before placing a product on the market, make sure of each of these, and be able to prove it (Art 19(2)).' : 'Before making a product available, verify each of these and act with due care (Art 20(1)–(2)).'}>
      <Checklist ns={role + '-verify-'} items={items} checks={s.checks} toggle={toggle} />
      <Note>Use the list for each product line you take on; clear the ticks before checking the next one.</Note>
    </Page>
  )
}

export function Escalate({ role }) {
  return (
    <Page title="When things go wrong" lead="What the CRA expects you to do in each situation.">
      <div className="scen">
        {ESCALATE.filter((e) => e.r.includes(role)).map((e, i) => (
          <div key={i} className="sc">
            <h3>{e.s}</h3>
            <ol>{e.a.map((a, n) => <li key={n}><L>{a}</L></li>)}</ol>
            <Ref r={e.ref} />
          </div>
        ))}
      </div>
    </Page>
  )
}

export function Mandate({ s, toggle }) {
  return (
    <Page title="Your mandate" lead="A manufacturer appoints you by written mandate. It sets out your tasks, within these limits (Art 18).">
      <h2>The mandate must let you</h2>
      <Checklist ns="rep-must-" items={MANDATE.must} checks={s.checks} toggle={toggle} />
      <h2>It may also let you</h2>
      <RefList items={MANDATE.may} />
      <h2>It cannot transfer</h2>
      <ul className="plain">{MANDATE.cannot.map((c, i) => <li key={i}><L>{c}</L></li>)}</ul>
      <Note>For a manufacturer with no EU establishment, your Member State becomes the one whose CSIRT receives its vulnerability and incident notifications, if you represent it for the largest number of its products (Art 14(7)(a)).</Note>
    </Page>
  )
}

export function Policy({ s, toggle }) {
  return (
    <Page title="Your cybersecurity policy" lead="Put in place and document, in a verifiable way, a policy that fosters secure development and effective vulnerability handling, taking account of your nature and legal set-up (Art 24(1)). Tick each element once your policy covers it.">
      <Checklist ns="steward-policy-" items={POLICY} checks={s.checks} toggle={toggle} />
      <Note>Stewards may not affix the CE marking to the software they support (recital 19). The Commission may set up voluntary security attestation programmes for open source (Art 25).</Note>
    </Page>
  )
}

export function OssCheck({ s, set }) {
  const picks = s.oss || {}
  const any = OSSTEST.commercial.some((_, i) => picks[i])
  const flip = (i) => set({ oss: { ...picks, [i]: !picks[i] } })
  return (
    <Page title="Is your project a commercial activity?" lead="The CRA applies to open-source software only when it is made available in the course of a commercial activity. Tick anything that describes your project.">
      <div className="two">
        <div>
          <h2>Signs of commercial activity</h2>
          <ul className="ck">{OSSTEST.commercial.map((c, i) => (
            <li key={i}><label><input type="checkbox" checked={!!picks[i]} onChange={() => flip(i)} /><span><span className="t">{c}</span></span><Ref r="recital 15" /></label></li>
          ))}</ul>
        </div>
        <div>
          <h2>Not commercial on their own</h2>
          <ul className="plain">{OSSTEST.not.map((c, i) => <li key={i}>{c}</li>)}</ul>
          <p><Ref r="Recitals 15–20" /></p>
        </div>
      </div>
      <div className={'result ' + (any ? 'in' : 'out')}>
        <h3>{any ? 'Likely commercial: you act as a manufacturer' : 'Likely outside the CRA'}</h3>
        <p><L>{any
          ? 'Switch to the Manufacturer view for your obligations. If your software is in Annex III, you may still self-assess with module A, provided the technical documentation is public (Art 32(5)).'
          : 'Non-monetised open source is not made available on the market, so the CRA does not apply to you. Manufacturers that integrate your code must still exercise due diligence and report vulnerabilities they find to you (Art 13(5)–(6)).'}</L></p>
        {any && <a className="btn" href="#/manufacturer/home">Open the manufacturer view</a>}
      </div>
    </Page>
  )
}

export function Buyer() {
  return (
    <Page title="Buying guide" lead="What to look for before you buy, what the CRA entitles you to, and your part of the deal.">
      <h2>Check before you buy</h2>
      <RefList items={BUYER.check} />
      <h2>What you are entitled to</h2>
      <RefList items={BUYER.rights} />
      <h2>Your part</h2>
      <RefList items={BUYER.yours} />
    </Page>
  )
}

export function Procure({ s, toggle }) {
  return (
    <Page title="Procurement" lead="Requirements to put in tenders, supplier questionnaires and contracts.">
      <Checklist ns="user-procure-" items={BUYER.procure} checks={s.checks} toggle={toggle} />
    </Page>
  )
}

export function SpeakUp() {
  return (
    <Page title="Report and complain" lead="Where to go when a product is insecure or does not comply.">
      <RefList items={BUYER.speak} />
    </Page>
  )
}

export function ModCheck({ s, set }) {
  const m = s.mod || { step: 0, done: null }
  const setM = (v) => set({ mod: v })
  if (m.done) {
    const sub = m.done === 'sub'
    return (
      <Page title="Is it a substantial modification?" lead="A change after placing on the market that affects compliance with Annex I Part I, or changes the intended purpose the product was assessed for (Art 3(30)).">
        <div className={'result ' + (sub ? 'in' : 'out')}>
          <h3>{sub ? 'Likely a substantial modification' : 'Likely not a substantial modification'}</h3>
          <p><L>{sub
            ? 'If you make the modified product available, you are treated as its manufacturer for the part affected, or for the whole product if the change affects its cybersecurity as a whole (Art 21–22). The product needs a new conformity assessment; tell any notified body involved (recital 41).'
            : 'Your manufacturer obligations do not attach to this change. Keep a record of the reasoning, and revisit it if the change grows in scope.'}</L></p>
          <div className="row">
            {sub && <a className="btn" href="#/modifier/obligations">See your obligations</a>}
            <button className="btn" onClick={() => setM({ step: 0, done: null })}>Check another change</button>
          </div>
        </div>
        <Note>The Commission is to publish guidance on substantial modification (Art 26(2)(d)). Products placed on the market before 11 December 2027 become subject to the CRA if substantially modified from that date (Art 69(2)).</Note>
      </Page>
    )
  }
  const q = MODCHECK[m.step]
  const answer = (v) => {
    const next = q[v]
    if (next === 'sub' || next === 'not') setM({ step: m.step, done: next })
    else setM({ step: MODCHECK.findIndex((x) => x.id === next), done: null })
  }
  return (
    <Page title="Is it a substantial modification?" lead="Answer a few questions about the change you made or plan.">
      <div className="wiz">
        <p className="muted">Question {m.step + 1} of up to {MODCHECK.length}</p>
        <h3>{q.q}</h3>
        {q.h && <p className="muted"><L>{q.h}</L></p>}
        <div className="row">
          <button className="btn pri" onClick={() => answer('yes')}>Yes</button>
          <button className="btn" onClick={() => answer('no')}>No</button>
          {m.step > 0 && <button className="btn ghost" onClick={() => setM({ step: 0, done: null })}>Restart</button>}
        </div>
      </div>
      <p><Ref r="Art 3(30), recitals 38–42" /></p>
    </Page>
  )
}

export function Assess({ s, toggle }) {
  return (
    <Page title="Assessment procedures" lead="How to run module B and module H under the CRA, and the duties that come with being notified.">
      <h2>Module B · EU-type examination</h2>
      <RefList items={ASSESS.b} />
      <h2>Module H · full quality assurance</h2>
      <RefList items={ASSESS.h} />
      <h2>Your operational duties</h2>
      <Checklist ns="nb-duty-" items={ASSESS.duties} checks={s.checks} toggle={toggle} />
    </Page>
  )
}

export function Enforce() {
  return (
    <Page title="Enforcement" lead="Market surveillance powers and procedures under Chapter V. Regulation (EU) 2019/1020 applies in full (Art 52(1)).">
      <RefList items={ENFORCE.map((e) => [e.t, e.d, e.ref])} />
    </Page>
  )
}

export function Csirt() {
  return (
    <Page title="Notification handling" lead="For CSIRTs designated as coordinators under NIS2. Notifications arrive through ENISA's single reporting platform.">
      <RefList items={CSIRT.map((e) => [e.t, e.d, e.ref])} />
    </Page>
  )
}
