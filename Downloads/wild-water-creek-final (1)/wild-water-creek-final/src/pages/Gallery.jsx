import { useEffect, useRef, useState } from 'react'
import { IMG, TH } from '../images'
import { GAL } from '../data'
import { Banner, Pic } from '../components/UI'

const TABS = ['All', 'Goonch', 'Mahseer', 'Pancheshwar', 'Bhikiyasain', 'Scenery']

export default function Gallery() {
  const [tab, setTab] = useState('All')
  const [idx, setIdx] = useState(null)
  const x0 = useRef(0)
  const list = tab === 'All' ? GAL : GAL.filter((g) => g[1] === tab)
  const n = list.length
  const step = (d) => setIdx((i) => (i + d + n) % n)

  useEffect(() => {
    if (idx === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') setIdx(null)
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey) }
  }, [idx === null, tab])

  const cur = idx !== null && list[idx]
  return (
    <>
      <Banner title="Gallery" crumb="Gallery" img="mahseer" />
      <section className="sec"><div className="wrap">
        <div className="chips">{TABS.map((t) => <button key={t} className={t === tab ? 'on' : ''} onClick={() => { setTab(t); setIdx(null) }}>{t}</button>)}</div>
        <div className="mas">
          {list.map((g, i) => (
            <button key={g[0]} className="gi" onClick={() => setIdx(i)}><Pic src={TH[g[0]]} alt={g[2]} /><span>{g[2]}</span></button>
          ))}
        </div>
      </div></section>
      {cur && (
        <div className="lb" onClick={() => setIdx(null)}
          onTouchStart={(e) => { x0.current = e.touches[0].clientX }}
          onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - x0.current; if (Math.abs(d) > 50) step(d < 0 ? 1 : -1) }}>
          <img src={IMG[cur[0]]} alt={cur[2]} onClick={(e) => e.stopPropagation()} />
          <p>{cur[2]} · {idx + 1}/{n}</p>
          <button className="x" aria-label="Close" onClick={() => setIdx(null)}>✕</button>
          <button className="pv" aria-label="Previous" onClick={(e) => { e.stopPropagation(); step(-1) }}>‹</button>
          <button className="nx" aria-label="Next" onClick={(e) => { e.stopPropagation(); step(1) }}>›</button>
        </div>
      )}
    </>
  )
}
