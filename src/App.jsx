import { useState } from 'react'
import LoadingAnimation from './components/LoadingAnimation'
import ParticleBackground from './components/ParticleBackground'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import Footer from './components/Footer'
import './App.css'

function App() {
  const [loading, setLoading] = useState(() => {
    if (typeof window === 'undefined') return true

    const seenLoader = window.sessionStorage.getItem('portfolio-loader-seen') === '1'
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    return !seenLoader && !prefersReducedMotion
  })

  const handleLoadingComplete = () => {
    if (typeof window !== 'undefined') {
      window.sessionStorage.setItem('portfolio-loader-seen', '1')
    }
    setLoading(false)
  }

  return (
    <div className="app">
      {loading ? (
        <LoadingAnimation onComplete={handleLoadingComplete} />
      ) : (
        <div className="main-content visible">
          <ParticleBackground />
          <Navbar />
          <main>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Certifications />
            <Contact />
          </main>
          <Footer />
        </div>
      )}
    </div>
  )
}

export default App
