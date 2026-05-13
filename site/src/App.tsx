import { useState } from 'react';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { CustomCursor } from './lib/cursor';
import { SmoothScrollProvider } from './lib/smooth-scroll';
import { ReserveModal } from './components/ReserveModal';
import { MobileCTA } from './components/MobileCTA';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Menu } from './sections/Menu';
import { Lunch } from './sections/Lunch';
import { Locations } from './sections/Locations';
import { Gallery } from './sections/Gallery';
import { Reviews } from './sections/Reviews';
import { Footer } from './sections/Footer';

function App() {
  const [reserveOpen, setReserveOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);

  return (
    <SmoothScrollProvider>
      <CustomCursor />
      <Preloader onDone={() => setLoaded(true)} />
      <Navbar onReserve={() => setReserveOpen(true)} />

      <main className={`relative ${loaded ? '' : 'overflow-hidden h-screen'}`}>
        <Hero onReserve={() => setReserveOpen(true)} />
        <About />
        <Menu />
        <Lunch />
        <Locations />
        <Gallery />
        <Reviews />
        <Footer />
      </main>

      <MobileCTA onReserve={() => setReserveOpen(true)} />
      <ReserveModal open={reserveOpen} onClose={() => setReserveOpen(false)} />
    </SmoothScrollProvider>
  );
}

export default App;
