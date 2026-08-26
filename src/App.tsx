import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Concept from './components/Concept'
import Menu from './components/Menu'
import Gallery from './components/Gallery'
import Info from './components/Info'
import Reservations from './components/Reservations'
import Footer from './components/Footer'
import WhatsAppFab from './components/WhatsAppFab'

function App() {
  return (
    <div className="min-h-screen bg-sand-50">
      <Navbar />
      <main>
        <Hero />
        <Concept />
        <Menu />
        <Gallery />
        <Info />
        <Reservations />
      </main>
      <Footer />
      <WhatsAppFab />
    </div>
  )
}

export default App
