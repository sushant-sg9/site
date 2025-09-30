import CEO from '../components/Home/CEO'
import Contact from '../components/Home/Contact'
import Customers from '../components/Home/Customers'
import Footer from '../components/Home/Footer'
import Hero from '../components/Home/Hero'
import Master from '../components/Home/Master'
import Navbar from '../components/Home/Navbar'
import Projects from '../components/Home/Projects'
import Services from '../components/Home/Services'
import TechStack from '../components/Home/Tech'
import Testimonial from '../components/Home/Testimonial'

function Home() {
  return (
    <>
    
   <div className="bg-[#1a1d29] scroll-smooth">
       <Navbar />
      <Hero />
      <TechStack />
      <Services />
      <Master />
      <Projects/>
      <Customers/>
      <CEO/>
      <Testimonial/>
      <Contact/>
      
      <Footer />
   </div>
    </>
  )
}

export default Home