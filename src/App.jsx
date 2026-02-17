import site from './config/siteContent'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import About from './components/About'
import Testimonials from './components/Testimonials'
import CTA from './components/CTA'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Navbar logo={site.businessName} links={site.nav.links} cta={site.nav.cta} />
      <main>
        <section id="home">
          <Hero {...site.hero} />
        </section>
        <section id="services" className="container-section">
          <Services items={site.services} />
        </section>
        <section id="about" className="container-section">
          <About {...site.about} />
        </section>
        <section id="testimonials" className="container-section">
          <Testimonials items={site.testimonials} />
        </section>
        <section id="cta" className="container-section">
          <CTA title={site.cta.title} subtitle={site.cta.subtitle} whatsapp={site.contact.whatsapp} />
        </section>
        <section id="contact" className="container-section">
          <Contact {...site.contact} />
        </section>
      </main>
      <Footer {...site.footer} />
    </>
  )
}

