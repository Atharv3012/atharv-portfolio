import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useRef, useState, useEffect } from 'react'

import About from './components/About'
import Hero from './components/Hero'
import Projects from './components/Projects'
import ProjectsPage from './pages/ProjectsPage'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Navigation from './components/Navigation'

function App() {

  const containerRef = useRef(null)

  const [scrollProgress, setScrollProgress] = useState(0)
  const [containerHeight, setContainerHeight] = useState(0)
  const [hideNav, setHideNav] = useState(false)

  const lastScrollTop = useRef(0)

  // 🔥 Handle scroll (progress + navbar hide/show)
  const handleScroll = e => {
    requestAnimationFrame(() => {
      const { scrollTop, scrollHeight, clientHeight } = e.target

      const progress = scrollTop / (scrollHeight - clientHeight)
      setScrollProgress(progress || 0)

      // Detect scroll direction
      if (scrollTop > lastScrollTop.current && scrollTop > 50) {
        setHideNav(true)   // scrolling down
      } else {
        setHideNav(false)  // scrolling up
      }

      lastScrollTop.current = scrollTop
    })
  }

  // Get container height once mounted
  useEffect(() => {
    const updateHeight = () => {
      if (containerRef.current) {
        setContainerHeight(containerRef.current.clientHeight)
      }
    }

    updateHeight()
    window.addEventListener('resize', updateHeight)

    return () => window.removeEventListener('resize', updateHeight)
  }, [])

  // Scroll refs
  const skillsRef = useRef(null)
  const contactRef = useRef(null)

  const scrollToSkills = () => {
    skillsRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const scrollToContact = () => {
    contactRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const scrollToTop = () => {
    document.querySelector('.scroll-container')
      ?.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const pageBackground = {
    background: `radial-gradient(
      circle at 50% ${30 + scrollProgress * 40}%,
      rgba(255,255,255,0.08),
      #111 60%
    )`
  }

  const isNearTop = scrollProgress < 0.05

  return (
    <BrowserRouter>
      <div style={{ ...styles.page, ...pageBackground }}>

        {/* Progress Line */}
        <div
          style={{
            ...styles.progressWrapper,
            opacity: isNearTop ? 0.4 : 1,
            left: '93%',
            transform: 'translateX(-50%)'
          }}
        >
          <div style={styles.progressTrack}>
            <div
              style={{
                ...styles.progressBar,
                height: `${scrollProgress * 100}%`
              }}
            />
          </div>
        </div>

        <div
          ref={containerRef}
          style={styles.container}
          className="scroll-container"
          onScroll={handleScroll}
        >

          <Navigation
            hideNav={hideNav}
            onSkillsClick={scrollToSkills}
            onContactClick={scrollToContact}
          />

          <Routes>
            <Route
              path="/"
              element={
                <>
                  <Hero />
                  <About />
                  <Projects />
                  <Skills innerRef={skillsRef} />
                  <Contact innerRef={contactRef} />
                </>
              }
            />
            <Route path="/projects" element={<ProjectsPage />} />
          </Routes>

        </div>
      </div>
    </BrowserRouter>
  )
}

const styles = {
  page: {
    width: '100vw',
    height: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#111'
  },

  container: {
    width: '90%',
    maxWidth: '1200px',
    height: '85vh',
    backgroundColor: '#2a2a2a',
    borderRadius: '28px',
    padding: '40px',
    overflowY: 'auto',
    position: 'relative'
  },

  progressWrapper: {
    position: 'absolute',
    top: '7.5vh',
    bottom: '7.5vh',
    width: '3px',
    pointerEvents: 'none',
    zIndex: 2
  },

  progressTrack: {
    position: 'relative',
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: '10px',
    overflow: 'hidden'
  },

  progressBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    background: 'linear-gradient(to bottom, #00f5ff, #ffffff)',
    boxShadow: '0 0 12px rgba(0,255,255,0.7)',
    transition: 'height 0.1s linear'
  }
}

export default App