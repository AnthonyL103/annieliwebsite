import { useLayoutEffect, useRef, useSyncExternalStore } from 'react'
import { About } from './components/About'
import { CampusBand } from './components/CampusBand'
import { Contact } from './components/Contact'
import { Hero } from './components/Hero'
import { Life } from './components/Life'
import { Nav } from './components/Nav'
import { Projects } from './components/Projects'
import { Stats } from './components/Stats'
import { Strengths } from './components/Strengths'
import { Experience } from './components/Experience'
import { nav } from './data/profile'

const pages = {
  top: <><Hero /><About /><Stats /><CampusBand /></>,
  experience: <Experience />,
  strengths: <Strengths />,
  contact: <Contact />,
}

function subscribeToHash(listener: () => void) {
  window.addEventListener('hashchange', listener)
  return () => window.removeEventListener('hashchange', listener)
}

function getHash() {
  return window.location.hash
}

function App() {
  const hash = useSyncExternalStore(subscribeToHash, getHash)
  const [route, detail = '', subpage = ''] = hash.replace(/^#\/?/, '').split('/')
  const pageId = route === 'pitches' || route === 'eatclean' ? 'projects'
    : route === 'about' ? 'top'
    : route === 'creator-work' ? 'life'
    : ['work', 'service', 'healing-with-horses'].includes(route) ? 'experience'
    : route === 'skills' ? 'strengths'
    : nav.find(({ id }) => id === route)?.id ?? 'top'
  const projectId = route === 'eatclean' ? 'eatclean' : detail
  const anchor = route === 'service' ? 'leadership' : ['about', 'creator-work', 'healing-with-horses', 'skills'].includes(route) ? route : ''
  const main = useRef<HTMLElement>(null)
  const previousHash = useRef(hash)

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    if (anchor) document.getElementById(anchor)?.scrollIntoView({ behavior: 'instant' })
    if (previousHash.current !== hash) main.current?.focus({ preventScroll: true })
    previousHash.current = hash
    const label = nav.find(({ id }) => id === pageId)?.label
    document.title = pageId === 'top' ? 'Annie Li | Official Portfolio' : `${label} | Annie Li`
  }, [anchor, hash, pageId])

  return (
    <div className="flex min-h-screen flex-col">
      <Nav active={pageId} />
      <main key={hash} ref={main} tabIndex={-1} className={`grow overflow-x-clip focus:outline-none ${pageId === 'contact' ? 'flex' : ''}`}>
        {pageId === 'projects' ? <Projects projectId={projectId} subpage={subpage} /> : pageId === 'life' ? <Life /> : pages[pageId]}
      </main>
    </div>
  )
}

export default App
