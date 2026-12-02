import { Link, Navigate, useParams } from 'react-router-dom'
import { TH } from '../images'
import { PROPS, DET } from '../data'
import { TRIPS } from '../extra'
import { Banner, Pic, WaBtn, TripCard } from '../components/UI'

export default function Camp() {
  const { id } = useParams()
  const p = PROPS.find((x) => x.id === id)
  const d = DET[id]
  if (!p || !d) return <Navigate to="/camps" replace />
  const trips = TRIPS.filter((t) => t.camp === id || t.camp === 'both').slice(0, 3)
  const other = PROPS.find((x) => x.id !== id)
  return (
    <>
      <Banner title={p.name.replace('Wild Water Creek ', '')} crumb={`Camps / ${p.name.replace('Wild Water Creek ', '')}`} img={d.bnr} />
      <section className="sec"><div className="wrap split">
        <div>
          <p className="loc">📍 {p.place}</p>
          {d.over.map((t, i) => <p key={i}>{t}</p>)}
          <h3>What you’ll find</h3>
          <div className="acts acts--2">{d.feat.map(([ic, t, x]) => <div key={t}><span>{ic}</span><h3>{t}</h3><p>{x}</p></div>)}</div>
          <h3>Photos</h3>
          <div className="teaser">{d.gal.map((k) => <Link key={k} to="/gallery"><Pic src={TH[k]} alt={p.name} /></Link>)}</div>
        </div>
        <aside className="side">
          <h3>Good to know</h3>
          <ul className="ticks">{d.good.map((x) => <li key={x}>{x}</li>)}</ul>
          <h3>Things to do</h3>
          <ul className="ticks">{d.acts.map((x) => <li key={x}>{x}</li>)}</ul>
          <WaBtn msg={`Hi! I’d like to book ${p.name}.`}>Enquire on WhatsApp</WaBtn>
        </aside>
      </div></section>
      <section className="sec sec--sand"><div className="wrap">
        <h2>Trips from here</h2>
        <div className="grid3">{trips.map((t) => <TripCard key={t.id} t={t} />)}</div>
        <p className="center"><Link className="btn btn--dark" to={`/camps/${other.id}`}>Also see {other.name.replace('Wild Water Creek ', '')}</Link></p>
      </div></section>
    </>
  )
}
