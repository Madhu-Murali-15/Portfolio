import React, { useState, useRef, useEffect } from 'react'
import Navbar from './components/Navbar'
import Home from './components/Home'
import About from './components/About'
import Resume from './components/Resume'
import Certifications from './components/Certifications'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Toast from './components/Toast'
import { portfolioData } from './data/portfolioData'

function App() {
  const [toast, setToast] = useState({ message: '', type: 'info', visible: false })
  const hideTimeoutRef = useRef(null)

  const showToast = (message, type = 'info') => {
    if (!message) return

    // Clear any existing timeout so multiple toasts don't conflict
    if (hideTimeoutRef.current) {
      clearTimeout(hideTimeoutRef.current)
    }

    setToast({ message, type, visible: true })

    hideTimeoutRef.current = setTimeout(() => {
      setToast(prev => ({ ...prev, visible: false }))
    }, 2500)
  }

  useEffect(() => {
    return () => {
      if (hideTimeoutRef.current) {
        clearTimeout(hideTimeoutRef.current)
      }
    }
  }, [])

  return (
    <>
      <div className="App">
        <Navbar data={portfolioData} onShowToast={showToast} />
        <Home data={portfolioData} onShowToast={showToast} />
        <About data={portfolioData} />
        <Resume data={portfolioData} />
        <Certifications data={portfolioData} />
        <Projects data={portfolioData} />
        <Contact data={portfolioData} />
        <Footer data={portfolioData} />
      </div>
      <Toast message={toast.message} type={toast.type} visible={toast.visible} />
    </>
  )
}

export default App

