
import './App.css'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Services from './components/Services'
import TechStack from './components/Tech'

function App() {

  return (
    <>
       <h1 className="text-3xl font-bold underline">
    Hello world!
  </h1>
  <Navbar />
  <Hero />
  <TechStack />
<Services />
<Footer />
    </>
  )
}

export default App
