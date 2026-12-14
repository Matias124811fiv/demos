import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Servicios from './components/Servicios.jsx'
import Proceso from './components/Proceso.jsx'
import Equipo from './components/Equipo.jsx'
import ObrasSociales from './components/ObrasSociales.jsx'
import Opiniones from './components/Opiniones.jsx'
import Faq from './components/Faq.jsx'
import Contacto from './components/Contacto.jsx'
import Footer from './components/Footer.jsx'
import WhatsAppFab from './components/WhatsAppFab.jsx'

export default function App() {
  return (
    <>
      <Navbar />
      <main id="contenido">
        <Hero />
        <Servicios />
        <Proceso />
        <Equipo />
        <ObrasSociales />
        <Opiniones />
        <Faq />
        <Contacto />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  )
}
