import { useEffect, useState, useCallback } from 'react'

const KEY = 'cra-app-v1'
const DEFAULTS = { role: null, checks: {}, w: { step: 0, done: null }, cat: 'd:0', hs: false, foss: false, rtype: 'v', aware: '', fix: '', notif: '', turn: '', oss: {}, mod: { step: 0, done: null } }

function load() {
  try { return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY) || '{}') } } catch { return { ...DEFAULTS } }
}

// App-wide state persisted in this browser only.
export function useStore() {
  const [s, setS] = useState(load)
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(s)) } catch { /* storage unavailable */ } }, [s])
  const set = useCallback((patch) => setS((p) => ({ ...p, ...(typeof patch === 'function' ? patch(p) : patch) })), [])
  const toggle = useCallback((id) => setS((p) => {
    const checks = { ...p.checks }
    if (checks[id]) delete checks[id]; else checks[id] = 1
    return { ...p, checks }
  }), [])
  return [s, set, toggle]
}

// Hash routing: #/<role>/<section>
export function useRoute() {
  const parse = () => { const [, role, section] = (location.hash.replace(/^#\/?/, '#/')).split('/'); return { role: role || null, section: section || null } }
  const [r, setR] = useState(parse)
  useEffect(() => {
    const on = () => { setR(parse()); window.scrollTo(0, 0) }
    addEventListener('hashchange', on)
    return () => removeEventListener('hashchange', on)
  }, [])
  return r
}

export const go = (role, section) => { location.hash = role ? `#/${role}/${section || 'home'}` : '#/' }
