import { useState } from 'react'
import { TRIPS } from '../extra'
import { Banner, TripCard, WaBtn } from '../components/UI'

const TABS = ['All', 'Fishing', 'Trek & Birding', 'Family & Stay']

export default function Trips() {
  const [tab, setTab] = useState('All')
  const list = tab === 'All' ? TRIPS : TRIPS.filter((t) => t.cat === tab)
  return (
    <>
      <Banner title="Our trips" crumb="Trips" img="goonch3" />
      <section className="sec"><div className="wrap">
        <div className="chips">{TABS.map((t) => <button key={t} className={t === tab ? 'on' : ''} onClick={() => setTab(t)}>{t}</button>)}</div>
        <div className="grid3">{list.map((t) => <TripCard key={t.id} t={t} />)}</div>
        <p className="center note">Durations are typical and can be changed. Rates, inclusions and dates are confirmed when you enquire.<br /><br /><WaBtn msg="Hi! I’d like a custom trip at Wild Water Creek.">Ask for a custom trip</WaBtn></p>
      </div></section>
    </>
  )
}
