import { Link } from 'react-router-dom'
import { IMG } from '../images'
import { PROPS } from '../data'
import { Banner, Pic, WaBtn } from '../components/UI'

export default function Camps() {
  return (
    <>
      <Banner title="Our camps" crumb="Camps" img="bhill" />
      <section className="sec"><div className="wrap grid2">
        {PROPS.map((p) => (
          <article key={p.id} className="dest dest--light">
            <Pic src={IMG[p.img]} alt={p.name} />
            <div>
              <span className="tag">📍 {p.place}</span>
              <h3>{p.name.replace('Wild Water Creek ', '')}</h3>
              <p>{p.text}</p>
              <p>{p.tags.map((x) => <span className="tag" key={x}>{x}</span>)}</p>
              <p className="row"><Link className="btn" to={`/camps/${p.id}`}>View camp</Link><WaBtn cls="btn btn--dark" msg={`Hi! I’d like to book ${p.name}.`}>WhatsApp</WaBtn></p>
            </div>
          </article>
        ))}
      </div></section>
    </>
  )
}
