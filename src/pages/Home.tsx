import Contact from '../components/Home/Contact'
import Footer from '../components/Home/Footer'
import Hero from '../components/Home/Hero'
import Master from '../components/Home/Master'
import Navbar from '../components/Home/Navbar'
import Services from '../components/Home/Services'
import TechStack from '../components/Home/Tech'
import Testimonial from '../components/Home/Testimonial'

function Home() {
  return (
    <>
    
      <Navbar />
      <Hero />
      <TechStack />
      <Services />
      <Master />
      <Testimonial/>
      <Contact/>
      <Footer />
    </>
  )
}

export default Home