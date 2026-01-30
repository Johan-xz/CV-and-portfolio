import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'
import Projects from './components/Projects'
import About from './components/About'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Projects />

        <div className="section-band">
          <div className="container">
            <About />
            <section id="contact" className="contact-section">
              <h2>Contact</h2>
              <p className="muted">Interested in collaborating? Email <a href="mailto:johanglgzz@gmail.com">johanglgzz@gmail.com</a>.</p>
            </section>
          </div>
        </div>

      </main> 
      <Footer />
    </>
  )
}

export default App
