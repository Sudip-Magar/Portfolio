import { useEffect } from 'react'
import Navbar from './Component/Navbar'
import Footer from './Component/Footer'
import Home from './Pages/Home'
import Services from './Pages/Services'
import Skills from './Pages/Skills'
import Resume from './Pages/Resume'
import Project from './Pages/Project'
import Contact from './Pages/Contact'

function App() {
  // Scroll reveal: animate each [data-reveal] element the first time it enters the screen.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    )
    document.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <Navbar />
      <main>
        <Home />
        <Services />
        <Skills />
        <Resume />
        <Project />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
