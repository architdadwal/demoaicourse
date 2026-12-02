import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { WA } from '../data'
import { wa } from '../util'

const LINKS = [['/', 'Home'], ['/trips', 'Trips'], ['/camps', 'Camps'], ['/gallery', 'Gallery'], ['/journal', 'Journal'], ['/contact', 'Contact']]

export const TopBar = () => (
  <div className="top"><div className="wrap">
    <span>📍 Bhikiyasain, Almora · Pancheshwar, Champawat</span>
    <span>💬 WhatsApp +{WA}</span>
  </div></div>
)

export function Nav() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return (
    <header className="nav"><div className="wrap">
      <Link to="/" className="logo" onClick={close}>Wild <b>Water</b> Creek</Link>
      <nav className={'menu' + (open ? ' open' : '')}>
        {LINKS.map(([to, t]) => <NavLink key={to} to={to} end={to === '/'} onClick={close}>{t}</NavLink>)}
      </nav>
      <a className="btn btn--sm nav__cta" href={wa('Hi! I’d like to book a stay at Wild Water Creek.')} target="_blank" rel="noreferrer">Book now</a>
      <button className="burger" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>{open ? '✕' : '☰'}</button>
    </div></header>
  )
}

export const Footer = () => (
  <footer className="foot">
    <div className="wrap foot__grid">
      <div><p className="logo logo--light">Wild <b>Water</b> Creek</p><p>Angling and adventure camps in the hills of Uttarakhand: Golden Mahseer, Goonch, trekking and birding.</p></div>
      <div><h4>Explore</h4><Link to="/trips">Trips</Link><Link to="/camps">Camps</Link><Link to="/gallery">Gallery</Link><Link to="/journal">Journal</Link></div>
      <div><h4>Camps</h4><Link to="/camps/bhikiyasain">Bhikiyasain</Link><Link to="/camps/pancheshwar">Pancheshwar</Link></div>
      <div><h4>Contact</h4><p>Bhikiyasain, Almora<br />Pancheshwar, Champawat<br />Uttarakhand, India</p><a href={wa('Hi!')} target="_blank" rel="noreferrer">WhatsApp us</a></div>
    </div>
    <p className="foot__copy">© 2026 Wild Water Creek. All rights reserved.</p>
  </footer>
)
