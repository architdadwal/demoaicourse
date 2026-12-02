import { Link, Navigate, useParams } from 'react-router-dom'
import { IMG, TH } from '../images'
import { TRIPS } from '../extra'
import { campName } from '../util'
import { Banner, Pic, WaBtn, TripCard } from '../components/UI'

export default function Trip() {
  const { id } = useParams()
  const t = TRIPS.find((x) => x.id === id)
  if (!t) return <Navigate to="/trips" replace />
  const more = TRIPS.filter((x) => x.id !== id).slice(0, 3)
  return (
    <>
      <Banner title={t.t} crumb={`Trips / ${t.t}`} img={t.img} />
      <section className="sec"><div className="wrap split">
        <div>
          <Pic className="rounded" src={IMG[t.img]} alt={t.t} eager />
          <h2>About this trip</h2>
          <p>{t.sum}</p>
          <h3>Highlights</h3>
          <ul className="ticks">{t.hi.map((h) => <li key={h}>{h}</li>)}</ul>
          <h3>Suggested plan</h3>
          <ol className="plan">{t.plan.map(([d, x]) => <li key={d}><b>{d}</b><p>{x}</p></li>)}</ol>
          <p className="note">The plan is a guide. We adjust it to the river, the weather and your group.</p>
        </div>
        <aside className="side">
          <h3>Trip details</h3>
          <ul className="facts">
            <li><span>Camp</span><b>{campName(t.camp)}</b></li>
            <li><span>Duration</span><b>{t.days}</b></li>
            <li><span>Level</span><b>{t.lvl}</b></li>
            <li><span>Type</span><b>{t.cat}</b></li>
            <li><span>Price</span><b>On request</b></li>
          </ul>
          <WaBtn msg={`Hi! I’d like to book the “${t.t}” trip.`}>Book this trip</WaBtn>
        </aside>
      </div></section>
      <section className="sec sec--sand"><div className="wrap"><h2>You may also like</h2><div className="grid3">{more.map((m) => <TripCard key={m.id} t={m} />)}</div></div></section>
    </>
  )
}
