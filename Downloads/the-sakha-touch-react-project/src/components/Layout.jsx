import React from 'react'

import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, ArrowUpRight, Instagram } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { phone } from "../data";

const links = [["Home", "/"], ["Our Story", "/about"], ["Services", "/services"], ["The Gallery", "/gallery"], ["Contact", "/contact"]];

export function Header() {
  const [open, setOpen] = useState(false);
  return <header className="header">
    <Link to="/" className="brand" onClick={() => setOpen(false)}><span className="brand-mark">S</span><span><b>THE SAKHA TOUCH</b><small>EVENTS • DESIGN • MOMENTS</small></span></Link>
    <nav className="desktop-nav">{links.map(([n, p]) => <NavLink key={p} to={p} end={p === "/"}>{n}</NavLink>)}</nav>
    <a className="nav-cta" href={`https://wa.me/${phone}?text=${encodeURIComponent("Hello The Sakha Touch! I'd love to discuss an event.")}`} target="_blank" rel="noreferrer">Let’s talk <ArrowUpRight size={15} /></a>
    <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
    <AnimatePresence>{open && <motion.nav className="mobile-nav" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}>{links.map(([n, p]) => <NavLink key={p} to={p} end={p === "/"} onClick={() => setOpen(false)}>{n}</NavLink>)}</motion.nav>}</AnimatePresence>
  </header>;
}

export function Footer() {
  return <footer className="footer">
    <div className="footer-top"><div><span className="eyebrow light">LET’S MAKE SOMETHING MEANINGFUL</span><h2>Every great moment<br /><i>starts with a hello.</i></h2></div><Link to="/contact" className="round-link">Start planning <ArrowUpRight /></Link></div>
    <div className="footer-bottom"><Link to="/" className="brand footer-brand"><span className="brand-mark">S</span><span><b>THE SAKHA TOUCH</b><small>EVENTS • DESIGN • MOMENTS</small></span></Link><span>Jalandhar, Punjab · Since 2024</span><div className="footer-links"><a href="https://www.instagram.com/" target="_blank" rel="noreferrer"><Instagram size={17} /></a><a href={`https://wa.me/${phone}`} target="_blank" rel="noreferrer">WhatsApp ↗</a></div><span>© {new Date().getFullYear()} The Sakha Touch</span></div>
  </footer>;
}