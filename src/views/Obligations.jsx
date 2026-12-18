import { ROLES } from '../data/content.js'
import { Page, Checklist, Note } from '../ui.jsx'

const TITLES = { oss: 'What applies to you', user: 'What the CRA gives you', authority: 'Your tasks' }

export default function Obligations({ role, s, toggle }) {
  const r = ROLES.find((x) => x.id === role)
  const m = ROLES.find((x) => x.id === 'manufacturer')
  return (
    <Page title={TITLES[role] || 'Your obligations'} lead={r.who}>
      <Checklist ns={role} items={r.ob} checks={s.checks} toggle={toggle} />
      {role === 'modifier' && (
        <>
          <h2>Then: manufacturer obligations for the modified product</h2>
          <Note>These apply to the part affected by the modification, or to the whole product if the change affects its cybersecurity as a whole (Art 22(2)).</Note>
          <Checklist ns="modifier-m" items={m.ob} checks={s.checks} toggle={toggle} />
        </>
      )}
      {role === 'component' && (
        <>
          <h2>Plus: everything a manufacturer must do</h2>
          <Note>A component placed on the market separately is a product in its own right, so the full manufacturer duties apply to it.</Note>
          <Checklist ns="component-m" items={m.ob} checks={s.checks} toggle={toggle} />
        </>
      )}
    </Page>
  )
}
