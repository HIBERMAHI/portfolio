import "./App.css";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Body from "./Pages/Body";
import About from "./Pages/About";
import Skills from "./Pages/Skills";
import Projects from "./Pages/Projects";
import Experience from "./Pages/Experience";
import Contact from "./Pages/Contact";

function App() {
  return (
    <div className="app">
      <Header />

      <main>
        <section id="home">
          <Body />
        </section>

        <About />

        <Skills />

        <Projects />

        <Experience />

        <section id="contact">
          <Contact />
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;