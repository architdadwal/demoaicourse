import React from 'react'
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { gallery } from "../data";
import { PageIntro, Reveal } from "../components/Shared";

export default function Gallery() {
    const [filter, setFilter] = useState("all"); const items = gallery.filter(x => filter === "all" || x[2] === filter); return <div className="inner-page">
        <PageIntro eyebrow="A COLLECTION OF CELEBRATIONS" title="The little things." italic="The big feelings." description="A glimpse into the colours, textures and happy chaos that make every celebration its own." />
        <section className="gallery-page section-pad"><div className="gallery-filters">{[["all", "Everything"], ["wedding", "Weddings"], ["social", "Gatherings"]].map(([v, l]) => <button key={v} className={filter === v ? "active" : ""} onClick={() => setFilter(v)}>{l}</button>)}</div><div className="gallery-grid">{items.map((g, i) => <Reveal key={g[0]} delay={i * .06}><div className="gallery-item"><img src={g[1]} alt={g[0]} /><div><span>{g[0]}</span><ArrowUpRight size={17} /></div></div></Reveal>)}</div><p className="gallery-note">A moodboard of inspiration. Our portfolio is growing with every celebration.</p></section>
    </div>
}