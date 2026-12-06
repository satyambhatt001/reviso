import { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react'

const KEY = 'reviso:v1'

const initial = {
  progress: {}, // { [questionId]: { s: 'known' | 'revise', star: true, at: timestamp } }
  interview: { company: '', date: '' },
  theme: 'light',
}

function load() {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return initial
    return { ...initial, ...JSON.parse(raw) }
  } catch {
    return initial
  }
}

const Ctx = createContext(null)

export function StoreProvider({ children }) {
  const [state, setState] = useState(load)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state))
    } catch {
      /* storage full or blocked, keep going in memory */
    }
  }, [state])

  useEffect(() => {
    document.documentElement.dataset.theme = state.theme
  }, [state.theme])

  const patchQ = useCallback((id, patch) => {
    setState((st) => {
      const prev = st.progress[id] || {}
      const next = { ...prev, ...patch, at: Date.now() }
      if (!next.s) delete next.s
      if (!next.star) delete next.star
      const progress = { ...st.progress }
      if (!next.s && !next.star) delete progress[id]
      else progress[id] = next
      return { ...st, progress }
    })
  }, [])

  // used by account sync: swap in the merged progress from the server, or clear it on sign-out
  const replaceProgress = useCallback((progress) => setState((st) => ({ ...st, progress })), [])

  const api = useMemo(
    () => ({
      state,
      get: (id) => state.progress[id] || {},
      setStatus: (id, s) => patchQ(id, { s: state.progress[id]?.s === s ? undefined : s }),
      markStatus: (id, s) => patchQ(id, { s }),
      toggleStar: (id) => patchQ(id, { star: !state.progress[id]?.star }),
      setInterview: (interview) => setState((st) => ({ ...st, interview })),
      toggleTheme: () => setState((st) => ({ ...st, theme: st.theme === 'dark' ? 'light' : 'dark' })),
      resetSection: (ids) =>
        setState((st) => {
          const progress = { ...st.progress }
          ids.forEach((id) => {
            if (progress[id]) {
              const { star } = progress[id]
              if (star) progress[id] = { star, at: Date.now() }
              else delete progress[id]
            }
          })
          return { ...st, progress }
        }),
      replaceProgress,
      exportData: () => JSON.stringify(state, null, 2),
      importData: (json) => setState({ ...initial, ...JSON.parse(json) }),
    }),
    [state, patchQ, replaceProgress],
  )

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>
}

export const useStore = () => useContext(Ctx)

export function statsFor(questions, progress) {
  let known = 0
  let revise = 0
  let starred = 0
  for (const q of questions) {
    const p = progress[q.id]
    if (!p) continue
    if (p.s === 'known') known++
    if (p.s === 'revise') revise++
    if (p.star) starred++
  }
  const total = questions.length
  return { total, known, revise, starred, unseen: total - known - revise, pct: total ? Math.round((known / total) * 100) : 0 }
}

export function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}
