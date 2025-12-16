import Header from './components/Header';
import Hero from './components/Hero';
import NewsCarousel from './components/NewsCarousel';
import Services from './components/Services';
import Institutional from './components/Institutional';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <NewsCarousel />
      <Services />
      <Institutional />
      <Footer />
    </div>
  );
}

export default App;
