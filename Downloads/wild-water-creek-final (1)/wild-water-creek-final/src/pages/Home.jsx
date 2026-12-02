import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { IMG, TH } from '../images'
import { PROPS, EXPS, POSTS, GAL } from '../data'
import { TRIPS, WHY, STATS, STEPS, FAQ } from '../extra'
import { wa } from '../util'
import { Pic, Title, WaBtn, TripCard, PostCard } from '../components/UI'

const SLIDES = [['hero', 'Bhikiyasain camp'], ['goonch3', 'Goonch at golden hour'], ['mahseer', 'Golden Mahseer'], ['panch', 'Pancheshwar camp']]

function Hero() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % SLIDES.length), 6000)
    return () => clearInterval(t)
  }, [])
  return (
    <section className="hero">
      {SLIDES.map(([k], n) => (
        <img key={k} className={'hero__bg' + (n === i ? ' on' : '')} src={IMG[k]} alt="" loading={n ? 'lazy' : 'eager'} fetchpriority={n ? undefined : 'high'} />
      ))}
      <div className="wrap">
        <p className="eyebrow">Uttarakhand · Two riverside camps</p>
        <h1>Heaven for <span>anglers</span>,<br />wild river adventures</h1>
        <p>Golden Mahseer fishing, Goonch expeditions, hiking, trekking and birding at Wild Water Creek, Bhikiyasain and Pancheshwar.</p>
        <div className="hero__cta"><Link className="btn" to="/trips">Explore trips</Link><WaBtn cls="btn btn--line">Chat on WhatsApp</WaBtn></div>
        <div className="hero__dots">{SLIDES.map(([k, c], n) => <button key={k} className={n === i ? 'on' : ''} onClick={() => setI(n)} aria-label={c} />)}</div>
      </div>
    </section>
  )
}

function Find() {
  const [f, setF] = useState({ camp: 'Either camp', exp: 'Golden Mahseer fishing', date: '', guests: '2' })
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const go = (e) => {
    e.preventDefault()
    window.open(wa(`Hi! I’d like to plan a trip. Camp: ${f.camp}. Experience: ${f.exp}. Date: ${f.date || 'flexible'}. Guests: ${f.guests}.`), '_blank', 'noopener')
  }
  return (
    <form className="find" onSubmit={go}>
      <label>Camp<select value={f.camp} onChange={set('camp')}><option>Either camp</option>{PROPS.map((p) => <option key={p.id}>{p.name.replace('Wild Water Creek ', '')}</option>)}</select></label>
      <label>Experience<select value={f.exp} onChange={set('exp')}>{['Golden Mahseer fishing', 'Goonch expedition', 'Trek and birding', 'Family stay'].map((x) => <option key={x}>{x}</option>)}</select></label>
      <label>Date<input type="date" value={f.date} onChange={set('date')} /></label>
      <label>Guests<input type="number" min="1" value={f.guests} onChange={set('guests')} /></label>
      <button className="btn" type="submit">Plan my trip</button>
    </form>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Find />

      <section className="sec">
        <div className="wrap">
          <Title label="Why Wild Water Creek" text="Honest guides, simple comfort and rivers worth the journey.">Built for river people</Title>
          <div className="why">{WHY.map(([ic, t, d]) => <div key={t}><span>{ic}</span><h3>{t}</h3><p>{d}</p></div>)}</div>
        </div>
      </section>

      <section className="sec sec--sand">
        <div className="wrap about">
          <div className="about__pics">
            <Pic src={TH.goonch3} alt="Angler with a goonch at golden hour" />
            <Pic src={TH.mahseer} alt="Golden Mahseer held in the river" />
            <span className="about__tag">2 river camps</span>
          </div>
          <div>
            <p className="label">About us</p>
            <h2>Where the river sets the pace</h2>
            <p>Wild Water Creek is a pair of riverside tent camps in the hills of Uttarakhand. One sits on a quiet bend near Bhikiyasain in Almora; the other beside turquoise water near Pancheshwar, where the Kali and Saryu rivers meet.</p>
            <p>Both are built on the same idea: simple comfort, honest guides and the best fishing the river can offer, with trekking, birding and campfire evenings in between.</p>
            <ul className="ticks">{['Golden Mahseer fishing', 'Goonch expeditions', 'Hiking and trekking', 'Birding and campfires'].map((x) => <li key={x}>{x}</li>)}</ul>
            <Link className="btn" to="/camps">Meet the camps</Link>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Title label="Popular trips" text="Pick a ready-made trip or ask us to build your own. Rates are shared on request.">Choose your adventure</Title>
          <div className="grid3">{TRIPS.slice(0, 3).map((t) => <TripCard key={t.id} t={t} />)}</div>
          <p className="center"><Link className="btn btn--dark" to="/trips">View all trips</Link></p>
        </div>
      </section>

      <section className="sec sec--dark">
        <div className="wrap">
          <Title label="Our camps" text="Two riverside camps, two different rivers.">Find your base</Title>
          <div className="grid2">
            {PROPS.map((p) => (
              <Link key={p.id} to={`/camps/${p.id}`} className="dest">
                <Pic src={IMG[p.img]} alt={p.name} />
                <div><span className="tag">📍 {p.place}</span><h3>{p.name.replace('Wild Water Creek ', '')}</h3><p>{p.text}</p><b className="more">Explore camp →</b></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="stats" style={{ backgroundImage: `linear-gradient(rgba(8,26,19,.78),rgba(8,26,19,.78)),url(${IMG.bhill})` }}>
        <div className="wrap">{STATS.map(([n, l]) => <div key={l}><b>{n}</b><span>{l}</span></div>)}</div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Title label="Things to do" text="Big fish, quiet trails and slow evenings, all within a few steps of camp.">More than fishing</Title>
          <div className="acts">{EXPS.map((e) => <div key={e.t}><span>{e.i}</span><h3>{e.t}</h3><p>{e.d}</p></div>)}</div>
        </div>
      </section>

      <section className="sec sec--sand">
        <div className="wrap">
          <Title label="Gallery" text="Real moments from the river and the camps.">Life at the creek</Title>
          <div className="teaser">{['goonch', 'mah3', 'ptent', 'bhik', 'goonch4', 'fire'].map((k) => <Link key={k} to="/gallery"><Pic src={TH[k]} alt="Wild Water Creek" /></Link>)}</div>
          <p className="center"><Link className="btn btn--dark" to="/gallery">View full gallery</Link></p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Title label="How it works" text="From first message to first cast in four simple steps.">Plan your trip</Title>
          <ol className="steps">{STEPS.map(([t, d], i) => <li key={t}><b>{i + 1}</b><h3>{t}</h3><p>{d}</p></li>)}</ol>
        </div>
      </section>

      <section className="sec sec--sand">
        <div className="wrap">
          <Title label="From the journal" text="Guides, field notes and trip ideas.">Stories from the water</Title>
          <div className="grid3">{POSTS.slice(0, 3).map((p) => <PostCard key={p.id} p={p} />)}</div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap faqbox">
          <div>
            <p className="label">FAQ</p>
            <h2>Before you book</h2>
            {FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
          </div>
          <Pic src={TH.mah3} alt="Guests celebrating a mahseer catch" />
        </div>
      </section>

      <section className="cta" style={{ backgroundImage: `linear-gradient(rgba(8,26,19,.7),rgba(8,26,19,.7)),url(${IMG.panch})` }}>
        <div className="wrap"><h2>Ready for your river adventure?</h2><p>Tell us your dates and group size. We will plan the rest.</p><WaBtn>Book on WhatsApp</WaBtn></div>
      </section>
    </>
  )
}
