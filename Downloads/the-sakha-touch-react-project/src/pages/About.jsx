import React from 'react'
import { Link } from "react-router-dom";
import { ArrowUpRight, Heart, Compass, Sparkles } from "lucide-react";
import { PageIntro, Reveal } from "../components/Shared";

export default function About() {
    return <div className="inner-page">
        <PageIntro eyebrow="THE PEOPLE BEHIND THE MAGIC" title="A thoughtful touch." italic="A lasting feeling." description="We’re a team of planners, creators and detail-lovers who believe every celebration deserves its own kind of magic." />
        <section className="about-hero"><img src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1800&q=90" alt="Beautifully styled wedding celebration" /><span>CELEBRATIONS, MADE PERSONAL</span></section>
        <section className="about-story section-pad"><div className="eyebrow">OUR STORY · SINCE 2024</div><Reveal><h2>We make room for<br /><i>the moments that matter.</i></h2><p className="lead">Welcome to The Sakha Touch, where creativity meets celebration. We started with a simple belief: planning an event should feel just as special as attending one. Since 2024, we’ve been turning ideas into warm, thoughtful and beautifully executed experiences.</p><p>Our approach blends artistry with practicality. We bring together the right people, the right details and a clear plan — creating celebrations that look beautiful, feel effortless and stay with you long after the last guest leaves.</p><Link className="under-link" to="/contact">Let’s tell your story <ArrowUpRight size={16} /></Link></Reveal></section>
        <section className="values-section section-pad"><span className="eyebrow">WHAT GUIDES US</span><h2>Our kind of <i>care.</i></h2><div className="values-grid"><Reveal><Heart /><h3>Personal, always</h3><p>Your story leads every decision. No two celebrations should ever feel the same.</p></Reveal><Reveal delay={.1}><Sparkles /><h3>Beauty with purpose</h3><p>We love the little details, but never lose sight of the bigger picture.</p></Reveal><Reveal delay={.2}><Compass /><h3>Calm in the chaos</h3><p>Clear coordination and thoughtful execution let you enjoy every second.</p></Reveal></div></section>
        <section className="about-quote"><span>✳</span><blockquote>“A celebration becomes unforgettable when every detail feels like it belongs.”</blockquote><small>THE SAKHA TOUCH PHILOSOPHY</small></section>
        <section className="about-cta section-pad"><h2>Have a moment<br />in mind? <i>Let’s make it.</i></h2><Link to="/contact" className="button button-dark">Start a conversation <ArrowUpRight size={16} /></Link></section>
    </div>
}