import Footer from '../components/Home/Footer'
import Hero from '../components/Home/Hero'
import Navbar from '../components/Home/Navbar'
import Services from '../components/Home/Services'
import TechStack from '../components/Home/Tech'

function Home() {
  return (
    <>
    
      <Navbar />
      <Hero />
      <TechStack />
      <Services />
      <Footer />
    </>
  )
}

export default Home