import { useState } from 'react'
import { PROPS, WA } from '../data'
import { wa } from '../util'
import { Banner } from '../components/UI'

export default function Contact() {
  const [f, setF] = useState({ name: '', stay: PROPS[0].name, date: '', guests: '2', note: '' })
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const send = (e) => {
    e.preventDefault()
    const m = `Hi! I’m ${f.name || 'a guest'}. I’d like to book ${f.stay} around ${f.date || 'flexible dates'} for ${f.guests} guest(s).${f.note ? ' ' + f.note : ''}`
    window.open(wa(m), '_blank', 'noopener')
  }
  return (
    <>
      <Banner title="Contact and booking" crumb="Contact" img="ptent" />
      <section className="sec"><div className="wrap split">
        <form className="formbox" onSubmit={send}>
          <h2>Plan your trip</h2>
          <p className="note">Fill in the details and WhatsApp opens with your message ready.</p>
          <label>Your name<input value={f.name} onChange={set('name')} placeholder="Full name" /></label>
          <label>Camp<select value={f.stay} onChange={set('stay')}>{PROPS.map((p) => <option key={p.id}>{p.name}</option>)}</select></label>
          <div className="two">
            <label>Date<input type="date" value={f.date} onChange={set('date')} /></label>
            <label>Guests<input type="number" min="1" value={f.guests} onChange={set('guests')} /></label>
          </div>
          <label>Anything else?<textarea rows="3" value={f.note} onChange={set('note')} placeholder="Fishing, trekking, birding, family trip…" /></label>
          <button className="btn" type="submit">Send on WhatsApp</button>
        </form>
        <aside className="side">
          <h3>Get in touch</h3>
          <ul className="facts">
            <li><span>WhatsApp</span><b>+{WA}</b></li>
            <li><span>Bhikiyasain</span><b>Almora, Uttarakhand</b></li>
            <li><span>Pancheshwar</span><b>Champawat, Uttarakhand</b></li>
          </ul>
          <p className="note">Rates, tent counts and meals are shared on request. We reply with details for your dates.</p>
        </aside>
      </div></section>
    </>
  )
}
