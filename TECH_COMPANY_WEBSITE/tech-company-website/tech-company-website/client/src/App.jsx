import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSummary from './components/AboutSummary';
import ServicesGrid from './components/ServicesGrid';
import Features from './components/Features';
import FeaturedPortfolio from './components/FeaturedPortfolio';
import Footer from './components/Footer';
import About from './pages/About';
import Services from './pages/Services';
import Team from './pages/Team';
import Portfolio from './pages/Portfolio';
import Careers from './pages/Careers';
// import Contact from './pages/Contact'; //soon i will add this when I will do backend

// Placeholder components 

const Contact = () => <div className="pt-24 px-10 text-white text-center"><h1>Contact Us</h1></div>;

// The Home component 
const Home = () => (
  <>
    <Hero />
    <AboutSummary />
    <ServicesGrid />
    <Features />
    <FeaturedPortfolio />
  </>
);

function App() {
  return (
    <Router>
      <Navbar />

      <main className="min-h-screen bg-slate-950">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/team" element={<Team />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      <Footer />
    </Router>
  );
}

export default App;