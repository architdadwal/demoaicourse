import { lazy, Suspense, useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { TopBar, Nav, Footer } from './components/Layout'

const Home = lazy(() => import('./pages/Home.jsx'))
const Trips = lazy(() => import('./pages/Trips.jsx'))
const Trip = lazy(() => import('./pages/Trip.jsx'))
const Camps = lazy(() => import('./pages/Camps.jsx'))
const Camp = lazy(() => import('./pages/Camp.jsx'))
const Gallery = lazy(() => import('./pages/Gallery.jsx'))
const Journal = lazy(() => import('./pages/Journal.jsx'))
const Article = lazy(() => import('./pages/Article.jsx'))
const Contact = lazy(() => import('./pages/Contact.jsx'))

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <TopBar />
      <Nav />
      <main>
        <Suspense fallback={<p className="loading">Loading…</p>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/trips" element={<Trips />} />
            <Route path="/trips/:id" element={<Trip />} />
            <Route path="/camps" element={<Camps />} />
            <Route path="/camps/:id" element={<Camp />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/journal" element={<Journal />} />
            <Route path="/journal/:id" element={<Article />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </>
  )
}
