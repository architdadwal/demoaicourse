import React from 'react'
import { Link } from "react-router-dom";
import { ArrowDown, ArrowUpRight, MoveUpRight, Flower2 } from "lucide-react";
import { motion } from "framer-motion";
import { services, gallery } from "../data";
import { Reveal } from "../components/Shared";

export default function Home() {
    return <>
        <section className="hero">
            <div className="hero-image"></div><div className="hero-shade"></div>
            <div className="hero-content"><span className="eyebrow light"><span className="eyebrow-dot"></span> JALANDHAR · PUNJAB · INDIA</span>
                <motion.h1 initial={{ y: 55, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: .9, ease: [.22, 1, .36, 1] }}>The art of<br /><i>making moments.</i></motion.h1>
                <motion.p initial={{ y: 25, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: .2, duration: .8 }}>Thoughtfully planned. Beautifully remembered.<br />Celebrations with a little more meaning.</motion.p>
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .45 }} className="hero-actions"><Link to="/contact" className="button button-light">Plan your event <ArrowUpRight size={17} /></Link><Link to="/services" className="text-link light-link">Explore what we do <MoveUpRight size={15} /></Link></motion.div>
            </div>
            <div className="hero-note"><span>01 / 05</span><span>CELEBRATE THE UNORDINARY</span><ArrowDown size={16} /></div>
            <div className="hero-stamp"><span>THE</span><b>S</b><span>TOUCH</span></div>
        </section>
        <section className="intro-section section-pad">
            <div className="intro-side"><span className="eyebrow">A LITTLE ABOUT US</span><span className="side-number">01 — 05</span></div>
            <div className="intro-main"><Reveal><h2>Not just an event.<br />A feeling that <i>stays.</i></h2><p className="lead">At The Sakha Touch, we believe the best celebrations are the ones that feel like you. We bring creativity, thoughtful planning and a personal touch to every detail — so you can be right where you belong: in the moment.</p><Link className="under-link" to="/about">Get to know us <ArrowUpRight size={16} /></Link></Reveal></div>
            <div className="intro-photo"><img src="https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=1000&q=85" alt="Elegant floral wedding styling" /><span>THE BEAUTY IS IN THE DETAILS</span></div>
        </section>
        <section className="services-preview section-pad">
            <div className="section-heading"><div><span className="eyebrow">WHAT WE DO</span><h2>Big days. Little details.<br /><i>All taken care of.</i></h2></div><Link className="under-link" to="/services">All services <ArrowUpRight size={16} /></Link></div>
            <div className="service-grid">{services.slice(0, 3).map((s, i) => <Reveal key={s.number} delay={i * .1}><Link to="/services" className="service-card"><div className="service-img"><img src={s.image} alt={s.title} /><span className="image-arrow"><ArrowUpRight /></span></div><div className="service-meta"><span>{s.number} / 06</span><span>{s.tag}</span></div><h3>{s.title}</h3><p>{s.description}</p></Link></Reveal>)}</div>
        </section>
        <section className="statement-band"><div className="statement-orbit">✳</div><span className="eyebrow light">YOUR STORY, OUR CANVAS</span><h2>We sweat the details.<br /><i>You soak in the moment.</i></h2><Link to="/contact" className="button button-outline">Let’s create something <ArrowUpRight size={16} /></Link></section>
        <section className="gallery-preview section-pad"><div className="section-heading"><div><span className="eyebrow">A FEW FAVOURITE FRAMES</span><h2>Moments worth <i>keeping.</i></h2></div><Link className="under-link" to="/gallery">View the gallery <ArrowUpRight size={16} /></Link></div><div className="gallery-strip">{gallery.slice(0, 3).map((g, i) => <Reveal key={g[0]} delay={i * .1}><Link to="/gallery" className={`gallery-tile tile-${i}`}><img src={g[1]} alt={g[0]} /><span>{g[0]} <ArrowUpRight size={15} /></span></Link></Reveal>)}</div></section>
        <section className="numbers-band"><div><strong>50<span>+</span></strong><small>Events brought to life</small></div><div><strong>08<span>+</span></strong><small>Creative minds</small></div><div><strong>10<span>+</span></strong><small>Happy clients</small></div><div className="numbers-copy">The best part of our work?<br /><i>Being part of your story.</i></div></section>
    </>;
}