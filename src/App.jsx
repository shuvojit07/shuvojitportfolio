import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ProjectDetails from "./pages/ProjectDetails";

export default function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <About />
              <Skills />
              <Education />
              <Experience />
              <Projects />
              <Contact />
              <Footer />
            </>
          }
        />

        <Route path="/projects/:id" element={<ProjectDetails />} />
      </Routes>
    </>
  );
}
