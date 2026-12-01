import React from 'react'
import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Header, Footer } from "./components/Layout";
import { WhatsAppFloat } from "./components/Shared";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";

function ScrollToTop() { const { pathname } = useLocation(); useEffect(() => { window.scrollTo(0, 0) }, [pathname]); return null }
function PageShell() { const location = useLocation(); return <><ScrollToTop /><Header /><AnimatePresence mode="wait"><motion.main key={location.pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .25 }}><Routes location={location}><Route path="/" element={<Home />} /><Route path="/about" element={<About />} /><Route path="/services" element={<Services />} /><Route path="/gallery" element={<Gallery />} /><Route path="/contact" element={<Contact />} /></Routes></motion.main></AnimatePresence><Footer /><WhatsAppFloat /></> }
export default function App() { return <PageShell /> }