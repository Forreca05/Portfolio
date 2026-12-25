import React from "react"
import Backdrop from "./components/Backdrop"
import Navbar from "./sections/Navbar"
import Hero from "./sections/Hero"
import About from "./sections/About"
import Projects from "./sections/Projects"
import Experiences from "./sections/Experiences"
import Education from "./sections/Education"
import Contact from "./sections/Contact"
import Footer from "./sections/Footer"

const App = () => {
  return (
  <div className="container mx-auto max-w-7xl">
    <Backdrop />
    <Navbar />
    <section id="home"><Hero /></section>
    <section id="about" className="scroll-mt-[71px]"><About /></section>
    <section id="projects" className="scroll-mt-[71px]"><Projects /></section>
    <section id="work" className="scroll-mt-[71px]"><Experiences /></section>
    <section id="education" className="scroll-mt-[71px]"><Education /></section>
    <section id="contact" className="scroll-mt-[71px]"><Contact /></section>
    <Footer />
  </div>
  )
}

export default App