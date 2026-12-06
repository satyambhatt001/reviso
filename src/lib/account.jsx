// Accounts on the client: who is signed in, syncing progress and resume with the server,
// your own questions, the review count, and saving interview answers.
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { api } from './api.js'
import { useStore } from './store.jsx'
import { getResumeState, replaceResumeState, subscribeResume } from './resume.js'
import { setPrivateSections, setUserSections } from './data.js'

const Ctx = createContext(null)

const entryKey = (p) => (p ? `${p.s || ''}|${p.star ? 1 : 0}` : '|0')

// Your own questions in the same shape as questions parsed from the markdown files.
export const toQuestion = (c, i = 0) => ({
  id: `custom--${c.id}`,
  dbId: c.id,
  custom: true,
  section: c.section,
  group: c.group || 'My questions',
  question: c.question,
  answer: c.answer || '',
  prompt: '',
  difficulty: c.difficulty || null,
  tags: c.tags || [],
  important: c.frequency === 'high',
  frequency: c.frequency || 'medium',
  hints: [],
  asked: [],
  index: 100000 + i,
})

export function AccountProvider({ children }) {
  const { state, replaceProgress } = useStore()
  const [accounts, setAccounts] = useState(null) // null = checking, false = not set up on this server
  const [user, setUser] = useState(undefined) // undefined = loading
  const [synced, setSynced] = useState(false)
  const [syncError, setSyncError] = useState(null)
  const [custom, setCustom] = useState([])
  const [review, setReview] = useState(null) // { due: n, ... }
  const [contentVersion, setContentVersion] = useState(0) // bumps when sections are added, renamed or removed
  const [mySections, setMySections] = useState([])
  const sectionsKey = useRef('[]')

  const progressRef = useRef(state.progress)
  progressRef.current = state.progress
  const sent = useRef(null) // qid -> entryKey last sent to (or read from) the server
  const pending = useRef(new Map())
  const timer = useRef(null)
  const resumeSent = useRef(null)
  const resumeTimer = useRef(null)

  // Is the backend there, and who am I?
  useEffect(() => {
    let alive = true
    api
      .get('/health')
      .then(async (h) => {
        if (!alive) return
        setAccounts(Boolean(h.accounts))
        if (!h.accounts) return setUser(null)
        const { user } = await api.get('/auth/me')
        if (alive) setUser(user)
      })
      .catch(() => {
        if (!alive) return
        setAccounts(false)
        setUser(null)
      })
    return () => {
      alive = false
    }
  }, [])

  const refreshReview = useCallback(async () => {
    try {
      const r = await api.get('/review/today')
      setReview({ ...r, dueCount: r.due.length })
      return r
    } catch {
      return null
    }
  }, [])

  const reloadCustom = useCallback(async () => {
    try {
      const [{ questions }, { sections }] = await Promise.all([api.get('/questions'), api.get('/my-sections')])
      setCustom(questions)
      setMySections(sections)
    } catch {
      /* keep what we have */
    }
  }, [])

  // Your own sections go into the shared section list (search, sprint, review, AI interview all see them).
  // Only a change to the sections themselves remounts the pages; new questions just update the lists.
  useEffect(() => {
    setUserSections(
      mySections.map((s) => ({
        id: s.id,
        name: s.name,
        full: s.name,
        blurb: s.blurb,
        materials: s.materials,
        questions: custom.filter((c) => c.section === s.id).map(toQuestion),
      })),
    )
    const key = JSON.stringify(mySections.map((s) => [s.id, s.name, s.blurb]))
    if (key !== sectionsKey.current) {
      sectionsKey.current = key
      setContentVersion((v) => v + 1)
    }
  }, [mySections, custom])

  // The owner's private sections (projects, internship) come from the server, never the public bundle.
  const owner = Boolean(user?.owner)
  const hasPrivate = useRef(false)
  useEffect(() => {
    let alive = true
    if (!owner) {
      if (hasPrivate.current) {
        setPrivateSections([])
        hasPrivate.current = false
        setContentVersion((v) => v + 1)
      }
      return
    }
    api
      .get('/private')
      .then(({ sections }) => {
        if (!alive) return
        setPrivateSections(sections)
        hasPrivate.current = sections.length > 0
        setContentVersion((v) => v + 1)
      })
      .catch(() => {})
    return () => {
      alive = false
    }
  }, [owner])

  // After sign-in: merge this browser's progress with the account's, newest change wins.
  useEffect(() => {
    if (!user) {
      sent.current = null
      setSynced(false)
      setCustom([])
      setMySections([])
      setReview(null)
      return
    }
    let alive = true
    ;(async () => {
      try {
        const data = await api.get('/progress')
        if (!alive) return
        const server = Object.fromEntries(data.items.map((i) => [i.qid, i]))
        const local = progressRef.current
        const merged = {}
        const push = []
        for (const qid of new Set([...Object.keys(server), ...Object.keys(local)])) {
          const l = local[qid]
          const s = server[qid]
          if (l && (!s || (l.at || 0) > s.at)) {
            merged[qid] = l
            push.push({ qid, s: l.s || null, star: Boolean(l.star), at: l.at || Date.now() })
          } else if (s) {
            merged[qid] = { ...(s.s ? { s: s.s } : {}), ...(s.star ? { star: true } : {}), at: s.at }
          }
        }
        for (let i = 0; i < push.length; i += 1000) await api.put('/progress', { items: push.slice(i, i + 1000) })

        // Resume: the account's copy wins; if the account has none, upload this browser's.
        const local_r = getResumeState()
        if (data.resume || data.resumeQuestions.length) {
          replaceResumeState({ resume: data.resume, saved: data.resumeQuestions })
        } else if (local_r.resume || local_r.saved.length) {
          await api.put('/progress/resume', { resume: local_r.resume, resumeQuestions: local_r.saved })
        }
        resumeSent.current = JSON.stringify(getResumeState())

        if (!alive) return
        sent.current = Object.fromEntries(Object.entries(merged).map(([k, v]) => [k, entryKey(v)]))
        replaceProgress(merged)
        setSynced(true)
        setSyncError(null)
        reloadCustom()
        refreshReview()
      } catch (e) {
        if (alive) setSyncError(e.message)
      }
    })()
    return () => {
      alive = false
    }
  }, [user, replaceProgress, reloadCustom, refreshReview])

  const flush = useCallback((keepalive = false) => {
    clearTimeout(timer.current)
    const items = [...pending.current.values()]
    if (!items.length) return
    pending.current.clear()
    api
      .put('/progress', { items }, { keepalive })
      .then(() => setSyncError(null))
      .catch((e) => {
        // put them back so the next change retries them
        for (const it of items) if (!pending.current.has(it.qid)) pending.current.set(it.qid, it)
        setSyncError(e.message)
      })
  }, [])

  // Every later change to known / revisit / star goes to the server shortly after.
  useEffect(() => {
    if (!synced || !sent.current) return
    const now = Date.now()
    const cur = state.progress
    for (const qid of new Set([...Object.keys(cur), ...Object.keys(sent.current)])) {
      const k = entryKey(cur[qid])
      if (k === (sent.current[qid] ?? '|0')) continue
      sent.current[qid] = k
      const p = cur[qid]
      pending.current.set(qid, { qid, s: p?.s || null, star: Boolean(p?.star), at: p?.at || now })
    }
    if (pending.current.size) {
      clearTimeout(timer.current)
      timer.current = setTimeout(() => flush(), 700)
    }
  }, [state.progress, synced, flush])

  useEffect(() => {
    const onHide = () => flush(true)
    window.addEventListener('pagehide', onHide)
    return () => window.removeEventListener('pagehide', onHide)
  }, [flush])

  // Resume and saved resume questions.
  useEffect(() => {
    if (!synced) return
    return subscribeResume(() => {
      const snap = getResumeState()
      const json = JSON.stringify(snap)
      if (json === resumeSent.current) return
      resumeSent.current = json
      clearTimeout(resumeTimer.current)
      resumeTimer.current = setTimeout(() => {
        api.put('/progress/resume', { resume: snap.resume, resumeQuestions: snap.saved }).catch((e) => setSyncError(e.message))
      }, 800)
    })
  }, [synced])

  const value = useMemo(() => {
    // Both return { user } when signed in, or { needsVerification, email, devCode? } when a code was sent.
    const login = async (email, password) => {
      try {
        const data = await api.post('/auth/login', { email, password })
        setUser(data.user)
        return data
      } catch (e) {
        if (e.data?.needsVerification) return e.data
        throw e
      }
    }
    const register = async (name, email, password) => api.post('/auth/register', { name, email, password })
    const verify = async (email, code) => {
      const { user } = await api.post('/auth/verify', { email, code })
      setUser(user)
      return user
    }
    const resend = (email) => api.post('/auth/resend', { email })
    const logout = async () => {
      flush(true)
      await api.post('/auth/logout').catch(() => {})
      // The account keeps everything; this browser forgets it so the next person starts clean.
      sent.current = null
      setSynced(false)
      replaceProgress({})
      replaceResumeState({ resume: null, saved: [] })
      setUser(null)
    }

    // Saves one scored interview answer. Does nothing when signed out.
    const recordAttempt = (a) => {
      if (!user) return Promise.resolve(null)
      return api
        .post('/attempts', a)
        .then((r) => {
          refreshReview()
          return r.attempt
        })
        .catch(() => null)
    }

    const customFor = (sectionId) => custom.filter((c) => c.section === sectionId).map(toQuestion)

    return {
      accounts,
      user,
      loading: user === undefined,
      synced,
      syncError,
      login,
      register,
      verify,
      resend,
      logout,
      recordAttempt,
      custom,
      customFor,
      reloadCustom,
      setCustom,
      review,
      refreshReview,
      contentVersion,
      mySections,
      setMySections,
    }
  }, [accounts, user, synced, syncError, custom, review, contentVersion, flush, replaceProgress, refreshReview, reloadCustom])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export const useAccount = () => useContext(Ctx)
