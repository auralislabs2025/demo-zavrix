import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SectorCards from './components/SectorCards';
import Insights from './components/Insights';
import Presence from './components/Presence';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <SectorCards />
        <Insights />
        <Presence />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
