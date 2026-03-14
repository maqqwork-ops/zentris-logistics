import { Link } from 'react-router-dom';
import { Phone, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="text-2xl font-bold text-primary tracking-tight">
              Zentris<span className="text-accent">Logistics</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link to="/" className="text-gray-700 hover:text-primary font-medium transition-colors">Home</Link>
            <div className="relative group">
              <Link to="/services" className="text-gray-700 hover:text-primary font-medium transition-colors">Services</Link>
              <div className="absolute left-0 mt-2 w-48 bg-white border border-gray-100 shadow-lg rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <Link to="/services/warehousing" className="block px-4 py-2 text-sm text-gray-700 hover:bg-neutral hover:text-primary">Warehousing</Link>
                <Link to="/services/order-fulfillment" className="block px-4 py-2 text-sm text-gray-700 hover:bg-neutral hover:text-primary">Order Fulfillment</Link>
                <Link to="/services/freight-distribution" className="block px-4 py-2 text-sm text-gray-700 hover:bg-neutral hover:text-primary">Freight & Distribution</Link>
              </div>
            </div>
            <Link to="/about" className="text-gray-700 hover:text-primary font-medium transition-colors">About</Link>
            <Link to="/service-area" className="text-gray-700 hover:text-primary font-medium transition-colors">Service Area</Link>
            <Link to="/contact" className="text-gray-700 hover:text-primary font-medium transition-colors">Contact</Link>
          </nav>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <a href="tel:847-650-6404" className="flex items-center text-primary font-bold hover:text-accent transition-colors">
              <Phone className="w-5 h-5 mr-2" />
              847-650-6404
            </a>
            <Link to="/quote" className="bg-accent hover:bg-orange-600 text-white px-6 py-2.5 rounded-md font-bold transition-colors shadow-sm">
              Request a Quote
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-primary focus:outline-none"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link to="/" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-primary hover:bg-neutral" onClick={() => setIsMenuOpen(false)}>Home</Link>
            <Link to="/services" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-primary hover:bg-neutral" onClick={() => setIsMenuOpen(false)}>Services</Link>
            <Link to="/services/warehousing" className="block px-3 py-2 pl-6 rounded-md text-sm font-medium text-gray-500 hover:text-primary hover:bg-neutral" onClick={() => setIsMenuOpen(false)}>Warehousing</Link>
            <Link to="/services/order-fulfillment" className="block px-3 py-2 pl-6 rounded-md text-sm font-medium text-gray-500 hover:text-primary hover:bg-neutral" onClick={() => setIsMenuOpen(false)}>Order Fulfillment</Link>
            <Link to="/services/freight-distribution" className="block px-3 py-2 pl-6 rounded-md text-sm font-medium text-gray-500 hover:text-primary hover:bg-neutral" onClick={() => setIsMenuOpen(false)}>Freight & Distribution</Link>
            <Link to="/about" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-primary hover:bg-neutral" onClick={() => setIsMenuOpen(false)}>About</Link>
            <Link to="/service-area" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-primary hover:bg-neutral" onClick={() => setIsMenuOpen(false)}>Service Area</Link>
            <Link to="/contact" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-primary hover:bg-neutral" onClick={() => setIsMenuOpen(false)}>Contact</Link>
            <div className="mt-4 pt-4 border-t border-gray-100 flex flex-col space-y-3 px-3">
              <a href="tel:847-650-6404" className="flex items-center justify-center text-primary font-bold py-2 border border-primary rounded-md">
                <Phone className="w-5 h-5 mr-2" />
                847-650-6404
              </a>
              <Link to="/quote" className="flex justify-center bg-accent text-white px-4 py-2 rounded-md font-bold" onClick={() => setIsMenuOpen(false)}>
                Request a Quote
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
