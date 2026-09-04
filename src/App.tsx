import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Concept from './components/Concept'
import Menu from './components/Menu'
import Events from './components/Events'
import Gallery from './components/Gallery'
import Reviews from './components/Reviews'
import Info from './components/Info'
import Reservations from './components/Reservations'
import Footer from './components/Footer'
import WhatsAppFab from './components/WhatsAppFab'
import { LanguageProvider } from './i18n/LanguageContext'

function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-paper">
        <Navbar />
        <main>
          <Hero />
          <Concept />
          <Menu />
          <Events />
          <Gallery />
          <Reviews />
          <Info />
          <Reservations />
        </main>
        <Footer />
        <WhatsAppFab />
      </div>
    </LanguageProvider>
  )
}

export default App
