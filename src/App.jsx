import Navbar from './Component/Navbar'
import Footer from './Component/Footer'
import Home from './Pages/Home'
import Services from './Pages/Services'
import Skills from './Pages/Skills'
import Resume from './Pages/Resume'
import Project from './Pages/Project'
import Contact from './Pages/Contact'

function App() {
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
