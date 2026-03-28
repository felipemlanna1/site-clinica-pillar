import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Procedures from '../components/Procedures'
import Aesthetic from '../components/Aesthetic'
import Stats from '../components/Stats'
import Testimonials from '../components/Testimonials'
import Contact from '../components/Contact'
import Footer from '../components/Footer'
import WhatsAppFloat from '../components/WhatsAppFloat'

export default function HomePage() {
  return (
    <>
      <Navbar />
      <Hero />
      <Procedures />
      <Aesthetic />
      <Stats />
      <Testimonials />
      <Contact />
      <Footer />
      <WhatsAppFloat />
    </>
  )
}
