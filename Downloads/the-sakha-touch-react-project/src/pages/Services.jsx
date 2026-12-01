import React from 'react'
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { services } from "../data";
import { PageIntro, Reveal } from "../components/Shared";

export default function Services() {
    return <div className="inner-page">
        <PageIntro eyebrow="THOUGHTFUL FROM START TO FINISH" title="What we do," italic="we do with heart." description="From the first spark of an idea to the final guest goodbye, we make every part of planning feel considered, creative and wonderfully easy." />
        <section className="service-list section-pad">{services.map((s, i) => <Reveal key={s.number}><article className={`service-detail ${i % 2 ? "reverse" : ""}`}><div className="detail-image"><img src={s.image} alt={s.title} /><span>{s.number}</span></div><div className="detail-copy"><span className="eyebrow">{s.tag}</span><h2>{s.title}</h2><p>{s.description}</p><div className="detail-includes">{s.detail.split(" · ").map(x => <span key={x}>{x}</span>)}</div><Link className="under-link" to="/contact" state={{ service: s.title }}>Enquire about this <ArrowUpRight size={16} /></Link></div></article></Reveal>)}</section>
        <section className="service-end"><span className="eyebrow light">SOMETHING ELSE IN MIND?</span><h2>Tell us what you’re<br /><i>dreaming up.</i></h2><Link to="/contact" className="button button-light">Let’s talk <ArrowUpRight size={16} /></Link></section>
    </div>
}