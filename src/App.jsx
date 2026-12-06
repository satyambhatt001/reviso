import { useEffect, useState } from 'react'
import { Routes, Route, NavLink, Link, useLocation } from 'react-router-dom'
import { useStore } from './lib/store.jsx'
import { site } from './site.js'
import SearchPalette from './components/SearchPalette.jsx'
import { AIDrawerProvider } from './components/AIDrawer.jsx'
import Home from './pages/Home.jsx'
import Section from './pages/Section.jsx'
import Sprint from './pages/Sprint.jsx'
import Saved from './pages/Saved.jsx'
import AICoach from './pages/AICoach.jsx'
import Resume from './pages/Resume.jsx'
import NotFound from './pages/NotFound.jsx'
import Login from './pages/Login.jsx'
import Progress from './pages/Progress.jsx'
import Review from './pages/Review.jsx'
import MyQuestions from './pages/MyQuestions.jsx'
import SharedReport from './pages/SharedReport.jsx'
import MySections from './pages/MySections.jsx'
import ManageSection from './pages/ManageSection.jsx'
import AccountMenu from './components/AccountMenu.jsx'
import { useAccount } from './lib/account.jsx'

export default function App() {
  const { state, toggleTheme } = useStore()
  const { user, review, contentVersion } = useAccount()
  const [searchOpen, setSearchOpen] = useState(false)
  const loc = useLocation()

  useEffect(() => {
    if (!loc.hash) window.scrollTo(0, 0)
  }, [loc.pathname])

  useEffect(() => {
    const onKey = (e) => {
      const typing = /input|textarea|select/i.test(document.activeElement?.tagName)
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearchOpen((o) => !o)
      } else if (e.key === '/' && !typing) {
        e.preventDefault()
        setSearchOpen(true)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const starred = Object.values(state.progress).filter((p) => p.star).length

  return (
    <AIDrawerProvider>
      <header className="topbar">
        <div className="container topbar-inner">
          <Link to="/" className="wordmark">
            reviso<span>.</span>
          </Link>
          <nav className="topnav">
            <NavLink to="/" end>Sections</NavLink>
            <NavLink to="/sprint">Sprint</NavLink>
            <NavLink to="/ai">AI interview</NavLink>
            <NavLink to="/resume">Resume</NavLink>
            <NavLink to="/saved">Starred{starred > 0 && <span className="count">{starred}</span>}</NavLink>
            {user && (
              <NavLink to="/review">
                Review{review?.dueCount > 0 && <span className="count due">{review.dueCount}</span>}
              </NavLink>
            )}
          </nav>
          <div className="topbar-tools">
            <button className="search-trigger" onClick={() => setSearchOpen(true)}>
              Search <kbd>/</kbd>
            </button>
            <button className="theme-toggle" onClick={toggleTheme} title="Toggle theme">
              {state.theme === 'dark' ? 'Light' : 'Dark'}
            </button>
            <AccountMenu />
          </div>
        </div>
      </header>

      {/* remounts the pages when private sections arrive or leave, so lists pick them up */}
      <main className="container" key={contentVersion}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/s/:id" element={<Section />} />
          <Route path="/sprint" element={<Sprint />} />
          <Route path="/saved" element={<Saved />} />
          <Route path="/ai" element={<AICoach />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="/login" element={<Login />} />
          <Route path="/progress" element={<Progress />} />
          <Route path="/review" element={<Review />} />
          <Route path="/mine" element={<MyQuestions />} />
          <Route path="/my-sections" element={<MySections />} />
          <Route path="/my-sections/:id" element={<ManageSection />} />
          <Route path="/r/:id" element={<SharedReport />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <footer className="container footer">
        <span>
          Reviso{site.author && <> · made by {site.author}</>} for placement season.
        </span>
        <span className="footer-links">
          {site.github && <a href={site.github} target="_blank" rel="noreferrer">GitHub</a>}
          {site.linkedin && <a href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
        </span>
      </footer>

      {searchOpen && <SearchPalette onClose={() => setSearchOpen(false)} />}
    </AIDrawerProvider>
  )
}
