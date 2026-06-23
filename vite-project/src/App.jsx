import { useState } from "react";
import "./App.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WorkWithMe from "./components/WorkWithMe";

function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [showProposal, setShowProposal] = useState(false);

  return (
    <div className={darkMode ? "app dark" : "app light"}>
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      <Hero setShowProposal={setShowProposal} />

      <About />
      <Projects />
      <Skills />
      <Contact />
      <Footer />

      {showProposal && (
        <WorkWithMe setShowProposal={setShowProposal} />
      )}
    </div>
  );
}

export default App;