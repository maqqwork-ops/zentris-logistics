import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-primary text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <Link to="/" className="text-2xl font-bold tracking-tight mb-6 block">
              Zentris<span className="text-accent">Logistics</span>
            </Link>
            <p className="text-gray-300 mb-6">
              Reliable 3PL warehousing, fulfillment, and distribution services in Elgin, Illinois. Helping ecommerce brands, manufacturers, and distributors scale with fast, accurate logistics.
            </p>
            <div className="flex items-center space-x-4">
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Amazon_logo.svg/1200px-Amazon_logo.svg.png" alt="Amazon FBA Prep" className="h-6 object-contain filter brightness-0 invert opacity-70" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Shopify_logo_2018.svg/1200px-Shopify_logo_2018.svg.png" alt="Shopify Integration" className="h-6 object-contain filter brightness-0 invert opacity-70" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-white">Services</h3>
            <ul className="space-y-3">
              <li><Link to="/services/warehousing" className="text-gray-300 hover:text-accent transition-colors">Warehousing</Link></li>
              <li><Link to="/services/order-fulfillment" className="text-gray-300 hover:text-accent transition-colors">Order Fulfillment</Link></li>
              <li><Link to="/services/freight-distribution" className="text-gray-300 hover:text-accent transition-colors">Freight & Distribution</Link></li>
              <li><Link to="/services" className="text-gray-300 hover:text-accent transition-colors">All Services</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-white">Company</h3>
            <ul className="space-y-3">
              <li><Link to="/about" className="text-gray-300 hover:text-accent transition-colors">About Us</Link></li>
              <li><Link to="/service-area" className="text-gray-300 hover:text-accent transition-colors">Service Area</Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-accent transition-colors">Contact</Link></li>
              <li><Link to="/quote" className="text-gray-300 hover:text-accent transition-colors">Request a Quote</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-white">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 text-accent mr-3 mt-1 flex-shrink-0" />
                <span className="text-gray-300">Elgin, Illinois<br />Midwest Distribution Hub</span>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 text-accent mr-3 flex-shrink-0" />
                <a href="tel:847-650-6404" className="text-gray-300 hover:text-accent transition-colors">847-650-6404</a>
              </li>
              <li className="flex items-center">
                <Mail className="w-5 h-5 text-accent mr-3 flex-shrink-0" />
                <a href="mailto:quotes@zentrislogistics.com" className="text-gray-300 hover:text-accent transition-colors">quotes@zentrislogistics.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Zentris Logistics. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm">
            <Link to="/privacy" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="text-gray-400 hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
