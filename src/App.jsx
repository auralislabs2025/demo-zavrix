import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SectorCards from './components/SectorCards';
import Insights from './components/Insights';
import Presence from './components/Presence';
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
      </main>
      <Footer />
    </div>
  );
}
