import { useEffect, useState } from "react"

import "./App.css"

import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import About from "./components/About"
import Skills from "./components/Skills"
import Projects from "./components/Projects"
import Contact from "./components/Contact"
import Footer from "./components/Footer"

function App() {
  const [lightTheme, setLightTheme] = useState(() => {
    return localStorage.getItem("theme") !== "dark"
  })

  useEffect(() => {
    document.body.classList.toggle(
      "light-theme",
      lightTheme
    )

    localStorage.setItem(
      "theme",
      lightTheme ? "light" : "dark"
    )
  }, [lightTheme])

  function toggleTheme() {
    setLightTheme((currentTheme) => !currentTheme)
  }

  return (
    <>
      <Navbar
        lightTheme={lightTheme}
        onToggleTheme={toggleTheme}
      />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>

      <Footer />
    </>
  )
}

export default App