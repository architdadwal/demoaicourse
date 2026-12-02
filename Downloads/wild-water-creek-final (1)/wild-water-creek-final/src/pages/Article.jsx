import { Link, Navigate, useParams } from 'react-router-dom'
import { IMG, TH } from '../images'
import { POSTS } from '../data'
import { Banner, Pic, WaBtn } from '../components/UI'

export default function Article() {
  const { id } = useParams()
  const p = POSTS.find((x) => x.id === id)
  if (!p) return <Navigate to="/journal" replace />
  const recent = POSTS.filter((x) => x.id !== id).slice(0, 4)
  return (
    <>
      <Banner title={p.t} crumb={`Journal / ${p.tag}`} img={p.i} />
      <section className="sec"><div className="wrap split">
        <article>
          <Pic className="rounded" src={IMG[p.i]} alt={p.t} eager />
          <p className="tag">{p.tag} · {p.min} min read</p>
          {[...p.b, ...(p.x || [])].map((t, i) => <p key={i}>{t}</p>)}
          {p.k && <div className="callout"><h3>Quick tips</h3><ul className="ticks">{p.k.map((t) => <li key={t}>{t}</li>)}</ul></div>}
          <WaBtn msg={`Hi! I read “${p.t}” and want to plan a trip.`}>Plan a trip like this</WaBtn>
        </article>
        <aside className="side">
          <h3>Recent stories</h3>
          {recent.map((r) => <Link key={r.id} to={`/journal/${r.id}`} className="mini"><Pic src={TH[r.i]} alt="" /><span>{r.t}</span></Link>)}
        </aside>
      </div></section>
    </>
  )
}
