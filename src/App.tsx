import { useLayoutEffect, useRef, useSyncExternalStore } from 'react'
import { About } from './components/About'
import { CampusBand } from './components/CampusBand'
import { Contact } from './components/Contact'
import { Hero } from './components/Hero'
import { Life } from './components/Life'
import { Nav } from './components/Nav'
import { Projects } from './components/Projects'
import { Service } from './components/Service'
import { Skills } from './components/Skills'
import { Stats } from './components/Stats'
import { Strengths } from './components/Strengths'
import { Work } from './components/Work'
import { nav } from './data/profile'

const pages = {
  top: <><Hero /><About /><Stats /><CampusBand /></>,
  work: <Work />,
  strengths: <><Strengths /><Skills /></>,
  service: <Service />,
  life: <Life />,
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
    : route === 'healing-with-horses' ? 'service'
    : route === 'skills' ? 'strengths'
    : nav.find(({ id }) => id === route)?.id ?? 'top'
  const projectId = route === 'eatclean' ? 'eatclean' : detail
  const anchor = ['about', 'creator-work', 'healing-with-horses', 'skills'].includes(route) ? route : ''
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
        {pageId === 'projects' ? <Projects projectId={projectId} subpage={subpage} /> : pages[pageId]}
      </main>
    </div>
  )
}

export default App
