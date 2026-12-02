import { Link } from 'react-router-dom'
import { IMG, TH } from '../images'
import { wa, campName } from '../util'

export const Pic = ({ src, alt = '', className, eager }) => (
  <img className={className} src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />
)

export const WaBtn = ({ msg = 'Hi! I’d like to plan a trip to Wild Water Creek.', cls = 'btn', children = 'Book on WhatsApp' }) => (
  <a className={cls} href={wa(msg)} target="_blank" rel="noreferrer">{children}</a>
)

export const Title = ({ label, children, text, dark }) => (
  <div className="title">
    <span>{label}</span>
    <h2>{children}</h2>
    {text && <p>{text}</p>}
  </div>
)

export const Banner = ({ title, crumb, img = 'bhill' }) => (
  <section className="banner" style={{ backgroundImage: `linear-gradient(rgba(8,26,19,.62),rgba(8,26,19,.72)),url(${IMG[img]})` }}>
    <div className="wrap">
      <h1>{title}</h1>
      <p className="crumbs"><Link to="/">Home</Link> / {crumb}</p>
    </div>
  </section>
)

export const TripCard = ({ t }) => (
  <article className="tcard">
    <Link to={`/trips/${t.id}`} className="tcard__img">
      <Pic src={TH[t.img]} alt={t.t} />
      <span className="badge">{t.days}</span>
      <span className="cat">{t.cat}</span>
    </Link>
    <div className="tcard__b">
      <p className="loc">📍 {campName(t.camp)}</p>
      <h3><Link to={`/trips/${t.id}`}>{t.t}</Link></h3>
      <p>{t.sum}</p>
      <ul className="meta"><li>⏱ {t.days}</li><li>🎯 {t.lvl}</li></ul>
      <div className="tcard__f"><span>Price <b>on request</b></span><Link className="btn btn--sm" to={`/trips/${t.id}`}>View trip</Link></div>
    </div>
  </article>
)

export const PostCard = ({ p }) => (
  <Link to={`/journal/${p.id}`} className="pcard">
    <Pic src={TH[p.i]} alt={p.t} />
    <div><span className="tag">{p.tag} · {p.min} min read</span><h3>{p.t}</h3><p>{p.ex}</p><b className="more">Read more →</b></div>
  </Link>
)
