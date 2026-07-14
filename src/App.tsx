import { useEffect, useMemo, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import {
  createLibraryItem,
  filterLibrary,
  readLibrary,
  type MediaCategory,
  type VisualLibraryItem,
} from './library'
import './App.css'

const categories: MediaCategory[] = ['All', 'Film', 'Book', 'Music', 'Series', 'Game', 'Article']

const seedLibrary: VisualLibraryItem[] = [
  { id: '1', title: 'Perfect Days', creator: 'Wim Wenders', category: 'Film', status: 'Watched', year: '2023', detail: '2h 4m', tone: 'sun', symbol: '日' },
  { id: '2', title: 'The Left Hand of Darkness', creator: 'Ursula K. Le Guin', category: 'Book', status: 'Reading', year: '1969', detail: '304 pages', tone: 'ice', symbol: 'LHD' },
  { id: '3', title: 'Blonde', creator: 'Frank Ocean', category: 'Music', status: 'Loved', year: '2016', detail: '60 min', tone: 'coral', symbol: 'blond' },
  { id: '4', title: 'Scavengers Reign', creator: 'Joseph Bennett', category: 'Series', status: 'Watching', year: '2023', detail: '12 episodes', tone: 'lime', symbol: 'SR' },
  { id: '5', title: 'Outer Wilds', creator: 'Mobius Digital', category: 'Game', status: 'Played', year: '2019', detail: '22 hours', tone: 'night', symbol: '◌' },
  { id: '6', title: 'On Seeing', creator: 'John Berger', category: 'Article', status: 'Saved', year: '1972', detail: 'Essay', tone: 'paper', symbol: 'WAYS' },
]

function Mark() {
  return <span className="mark" aria-label="Atlas">a</span>
}

function Icon({ name }: { name: 'search' | 'plus' | 'arrow' | 'spark' | 'bell' }) {
  const paths = {
    search: <><circle cx="11" cy="11" r="6.2" /><path d="m16 16 4 4" /></>,
    plus: <><path d="M12 5v14M5 12h14" /></>,
    arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
    spark: <path d="m12 2 1.8 7.2L21 11l-7.2 1.8L12 20l-1.8-7.2L3 11l7.2-1.8L12 2Z" />,
    bell: <><path d="M18 10a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9Z" /><path d="M10 22h4" /></>,
  }
  return <svg viewBox="0 0 24 24" aria-hidden="true" className="icon">{paths[name]}</svg>
}

function App() {
  const [active, setActive] = useState('Overview')
  const [category, setCategory] = useState<MediaCategory>('All')
  const [query, setQuery] = useState('')
  const [isComposerOpen, setIsComposerOpen] = useState(false)
  const [items, setItems] = useState(() => readLibrary(window.localStorage, seedLibrary))
  const [title, setTitle] = useState('')
  const [creator, setCreator] = useState('')
  const [newCategory, setNewCategory] = useState<Exclude<MediaCategory, 'All'>>('Film')
  const [message, setMessage] = useState('')
  const searchRef = useRef<HTMLInputElement>(null)

  const filtered = useMemo(() => filterLibrary(items, query, category), [items, query, category])

  useEffect(() => {
    window.localStorage.setItem('atlas-library', JSON.stringify(items))
  }, [items])

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === '/' && document.activeElement?.tagName !== 'INPUT') {
        event.preventDefault()
        searchRef.current?.focus()
      }
      if (event.key === 'Escape') setIsComposerOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  function addItem(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    try {
      const item = createLibraryItem(
        { title, creator, category: newCategory },
        crypto.randomUUID(),
        new Date().getFullYear(),
      )
      setItems((current) => [item, ...current])
      setTitle('')
      setCreator('')
      setIsComposerOpen(false)
      setMessage(`${item.title} was added to your atlas.`)
      window.setTimeout(() => setMessage(''), 3000)
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Could not add that item.')
    }
  }

  return (
    <main>
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <aside className="sidebar">
        <div className="brand"><Mark /><span>atlas</span></div>
        <nav aria-label="Primary">
          {['Overview', 'Library', 'Journal', 'People', 'Collections'].map((item) => (
            <button key={item} className={active === item ? 'nav-item active' : 'nav-item'} onClick={() => setActive(item)}>
              <span>{item === 'Overview' ? '◉' : item === 'Library' ? '⌘' : item === 'Journal' ? '◇' : item === 'People' ? '◎' : '□'}</span>{item}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <button className="nav-item"><span>?</span>Help & inspiration</button>
          <div className="profile"><div className="avatar">P</div><div><strong>Paranjay</strong><small>Curator mode</small></div><span className="more">···</span></div>
        </div>
      </aside>

      <section className="workspace">
        <header className="topbar">
          <div className="crumb"><span>Tuesday, July 15</span><i /> <strong>Good evening, Paranjay</strong></div>
          <div className="top-actions">
            <button className="icon-button" aria-label="Notifications"><Icon name="bell" /></button>
            <button className="add-button" onClick={() => setIsComposerOpen(true)}>Add to atlas <span><Icon name="plus" /></span></button>
          </div>
        </header>

        <div className="content">
          <section className="intro reveal">
            <div><p className="eyebrow">YOUR CULTURAL OPERATING SYSTEM</p><h1>Make a life<br /><em>worth revisiting.</em></h1></div>
            <p className="intro-copy">A calm home for everything that moves you. Track the media, ideas, places and people shaping your point of view.</p>
          </section>

          <section className="dash-grid reveal delay-one">
            <article className="shell now-card">
              <div className="card-core">
                <div className="card-head"><div><p className="mini-label">IN PROGRESS</p><h2>Continue your orbit</h2></div><button className="text-button">View queue <Icon name="arrow" /></button></div>
                <div className="current-item">
                  <div className="cover cover-ice large-cover"><span>LHD</span><b>THE LEFT HAND<br />OF DARKNESS</b><i>URSULA K. LE GUIN</i></div>
                  <div className="now-copy"><div className="chip">Reading · 41%</div><h3>The Left Hand<br />of Darkness</h3><p>Ursula K. Le Guin</p><div className="progress"><span /></div><small>124 of 304 pages</small><button className="continue">Continue <span><Icon name="arrow" /></span></button></div>
                </div>
              </div>
            </article>

            <article className="shell pulse-card">
              <div className="card-core"><div className="card-head"><div><p className="mini-label">THIS MONTH</p><h2>Your pulse</h2></div><button className="round-button" aria-label="View stats"><Icon name="arrow" /></button></div>
                <div className="pulse-number">27 <span>hours</span></div><p className="pulse-caption">spent inside other worlds</p>
                <div className="bar-chart" aria-label="Weekly listening and viewing activity"><i style={{ height: '35%' }} /><i style={{ height: '67%' }} /><i style={{ height: '49%' }} /><i style={{ height: '92%' }} /><i style={{ height: '71%' }} /><i style={{ height: '54%' }} /><i style={{ height: '82%' }} /></div><div className="days"><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span></div>
              </div>
            </article>

            <article className="shell taste-card"><div className="card-core"><div className="card-head"><div><p className="mini-label">TASTE PROFILE</p><h2>A little north of strange.</h2></div><Icon name="spark" /></div><div className="taste-orb"><span>91<small>%</small></span><i>curious</i></div><p>Your recent trail leans toward expansive worlds, human rituals, and a touch of beautiful unease.</p><button className="text-button">Explore your signal <Icon name="arrow" /></button></div></article>
          </section>

          <section className="library-section reveal delay-two">
            <div className="section-heading"><div><p className="eyebrow">UNIFIED LIBRARY</p><h2>Everything, in its right place.</h2></div><div className="library-tools"><label className="search"><Icon name="search" /><input ref={searchRef} value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search your world" aria-label="Search your library" /><kbd>/</kbd></label></div></div>
            <div className="filters" aria-label="Library filter">{categories.map((item) => <button className={category === item ? 'selected' : ''} onClick={() => setCategory(item)} key={item}>{item}</button>)}</div>
            <div className="media-grid">{filtered.map((item, index) => <article className="media-card" key={item.id} style={{ animationDelay: `${index * 70}ms` }}><div className={`cover cover-${item.tone}`}><span>{item.symbol}</span>{item.category === 'Book' && <b>{item.title.toUpperCase()}</b>}{item.category === 'Music' && <i>FRANK OCEAN</i>}</div><div className="media-info"><div><h3>{item.title}</h3><p>{item.creator}</p></div><span className="media-status">{item.status}</span></div><div className="media-meta"><span>{item.category}</span><span>{item.year}</span><span>{item.detail}</span></div></article>)}</div>
            {filtered.length === 0 && <div className="empty">Nothing in your atlas matches that yet.</div>}
          </section>
        </div>
      </section>

      {isComposerOpen && <div className="modal-backdrop" role="presentation" onMouseDown={() => setIsComposerOpen(false)}><section className="composer" role="dialog" aria-modal="true" aria-labelledby="composer-title" onMouseDown={(event) => event.stopPropagation()}><button className="close" onClick={() => setIsComposerOpen(false)} aria-label="Close dialog">×</button><p className="eyebrow">ADD A NEW THREAD</p><h2 id="composer-title">What found you today?</h2><form onSubmit={addItem}><label className="field"><span>Title</span><input autoFocus value={title} onChange={(event) => setTitle(event.target.value)} placeholder="The name of the thing" /></label><label className="field"><span>Creator</span><input value={creator} onChange={(event) => setCreator(event.target.value)} placeholder="Artist, author, director…" /></label><fieldset><legend>Kind</legend><div className="composer-options">{categories.slice(1).map((type) => <button type="button" className={newCategory === type ? 'chosen' : ''} key={type} onClick={() => setNewCategory(type as Exclude<MediaCategory, 'All'>)}>{type}</button>)}</div></fieldset><button className="save-item" type="submit">Save to atlas <span><Icon name="arrow" /></span></button></form></section></div>}
      {message && <div className="toast" role="status">{message}</div>}
    </main>
  )
}

export default App
