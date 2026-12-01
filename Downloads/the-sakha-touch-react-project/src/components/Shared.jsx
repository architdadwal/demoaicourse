import React from 'react'

import { motion } from "framer-motion";
export function Reveal({ children, className = "", delay = 0 }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .7, delay, ease: [.22, 1, .36, 1] }}>{children}</motion.div>;
}
export function PageIntro({ eyebrow, title, italic, description }) {
  return <section className="page-intro"><span className="eyebrow">{eyebrow}</span><h1>{title} <i>{italic}</i></h1>{description && <p>{description}</p>}</section>;
}
export function WhatsAppFloat() {
  return <a className="whatsapp-float" href="https://wa.me/918544882104?text=Hello%20The%20Sakha%20Touch!%20I%27d%20like%20to%20plan%20an%20event." target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">✳</a>;
}