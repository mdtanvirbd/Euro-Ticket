import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';

// Layout Components
import Navbar from './components/Navbar';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import CountryVisa from './pages/CountryVisa';
import TourPackages from './pages/TourPackages';

const App = () => {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/tour-package" element={<TourPackages />} />
            <Route path="/visa/:country" element={<CountryVisa />} />
          </Routes>
        </main>
        <footer className="bg-gray-800 text-white py-6">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <h3 className="font-semibold text-lg mb-3">EuroTicket</h3>
                <p>Your trusted visa and travel management partner. We're committed to providing exceptional service every step of the way.</p>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-3">Quick Links</h3>
                <ul className="space-y-2">
                  <li><a href="/" className="hover:text-blue-300 transition-colors">Home</a></li>
                  <li><a href="/about" className="hover:text-blue-300 transition-colors">Visa</a></li>
                  <li><a href="/services" className="hover:text-blue-300 transition-colors">Air Ticket</a></li>
                  <li><a href="/tour-package" className="hover:text-blue-300 transition-colors">Tour Package</a></li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-3">Contact Us</h3>
                <address className="not-italic">
                  123 Visa Street, Suite 101<br />
                  New York, NY 10001<br />
                  <a href="mailto:info@euroticket.com" className="hover:text-blue-300 transition-colors">info@euroticket.com</a><br />
                  <a href="tel:+15551234567" className="hover:text-blue-300 transition-colors">+1 (555) 123-4567</a>
                </address>
              </div>
            </div>
            <div className="border-t border-gray-700 mt-6 pt-6 text-center">
              <p>&copy; {new Date().getFullYear()} EuroTicket. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  );
};

export default App;

