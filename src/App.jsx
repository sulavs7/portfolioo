import { useState, useEffect, createContext, useContext } from 'react'
import Navbar       from './components/Navbar/Navbar'
import Hero         from './components/Hero/Hero'
import About        from './components/About/About'
import Projects     from './components/Projects/Projects'
import Contact      from './components/Contact/Contact'
import Footer       from './components/Footer/Footer'
import ParticlesBg  from './components/ParticlesBg/ParticlesBg'
import ScrollTop    from './components/ScrollTop/ScrollTop'
import Modal        from './components/Modal/Modal'

/* ─── Theme Context ─────────────────────────────────────────────── */
export const ThemeContext = createContext(null)
export const useTheme = () => useContext(ThemeContext)

/* ─── Modal Context ─────────────────────────────────────────────── */
export const ModalContext = createContext(null)
export const useModal = () => useContext(ModalContext)

export default function App() {
  const [theme, setTheme] = useState('dark')
  const [modal, setModal] = useState(null)   // null | project object

  /* Apply theme to <html> */
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  const toggleTheme = () => setTheme(t => (t === 'dark' ? 'light' : 'dark'))
  const openModal   = (project) => setModal(project)
  const closeModal  = () => setModal(null)

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <ModalContext.Provider value={{ openModal, closeModal }}>
        <ParticlesBg />
        <Navbar />
        <main>
          <Hero />
          <About />
          <Projects />
          <Contact />
        </main>
        <Footer />
        <ScrollTop />
        {modal && <Modal project={modal} onClose={closeModal} />}
      </ModalContext.Provider>
    </ThemeContext.Provider>
  )
}
