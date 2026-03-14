import { Link } from 'react-router-dom';
import { CheckCircle, Users, TrendingUp, ShieldCheck } from 'lucide-react';

export default function About() {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero */}
      <section className="bg-primary text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">About Zentris Logistics</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            We are a premier 3PL provider in Elgin, Illinois, dedicated to helping ecommerce brands, manufacturers, and distributors scale their operations with reliable, fast, and accurate logistics.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-primary mb-6">Our Mission</h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                To eliminate the complexities of supply chain management for growing businesses by providing scalable warehousing, precise order fulfillment, and strategic distribution from the heart of the Midwest.
              </p>
              
              <h2 className="text-3xl font-bold text-primary mb-6">Why We Started</h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Zentris Logistics was founded to solve the common pain points faced by modern brands: inventory mismanagement, slow shipping times, high fulfillment costs, and warehouse space limitations. We built a technology-driven facility in Elgin, IL to offer a strategic advantage to our partners.
              </p>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-accent rounded-2xl transform translate-x-4 translate-y-4 -z-10 opacity-20"></div>
              <img 
                src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
                alt="Zentris Logistics Team" 
                className="rounded-2xl shadow-xl w-full h-auto object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-neutral">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-primary mb-4">Our Core Values</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              The principles that drive our daily operations and partnerships.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-md text-center">
              <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <ShieldCheck className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Accuracy & Reliability</h3>
              <p className="text-gray-600">
                We maintain a 99% order accuracy rate. Your customers receive exactly what they ordered, when they expect it.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-md text-center">
              <div className="w-16 h-16 bg-orange-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <TrendingUp className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Scalability</h3>
              <p className="text-gray-600">
                Our flexible warehousing and fulfillment solutions are designed to grow seamlessly alongside your business.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-md text-center">
              <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">True Partnership</h3>
              <p className="text-gray-600">
                We view ourselves as an extension of your team, providing transparent communication and dedicated support.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Authority */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-primary mb-6">Built on Trust & Technology</h2>
              <p className="text-lg text-gray-600 mb-8">
                We invest heavily in our infrastructure, technology, and certifications to ensure your inventory is secure and your operations run smoothly.
              </p>
              
              <ul className="space-y-6">
                <li className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-accent mr-4 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="text-xl font-bold text-gray-900 mb-1">Certifications</h4>
                    <p className="text-gray-600">Fully bonded warehouse and comprehensively insured logistics provider.</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-accent mr-4 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="text-xl font-bold text-gray-900 mb-1">Advanced Technology</h4>
                    <p className="text-gray-600">State-of-the-art Inventory Management System (IMS) with real-time order tracking and reporting.</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-accent mr-4 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="text-xl font-bold text-gray-900 mb-1">Carrier Network</h4>
                    <p className="text-gray-600">Strategic partnerships with UPS, FedEx, and leading LTL freight carriers for optimized rates.</p>
                  </div>
                </li>
              </ul>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <img 
                src="https://images.unsplash.com/photo-1553413077-190dd305871c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
                alt="Warehouse operations" 
                className="rounded-xl shadow-md w-full h-64 object-cover"
                referrerPolicy="no-referrer"
              />
              <img 
                src="https://images.unsplash.com/photo-1580674285054-bed31e145f59?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
                alt="Fulfillment technology" 
                className="rounded-xl shadow-md w-full h-64 object-cover mt-8"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Scale Your Logistics?</h2>
          <p className="text-xl text-gray-300 mb-10">
            Partner with Zentris Logistics and experience the difference of a dedicated 3PL provider.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/quote" className="bg-accent hover:bg-orange-600 text-white px-8 py-4 rounded-md font-bold text-lg transition-colors shadow-lg">
              Get a Quote Today
            </Link>
            <Link to="/contact" className="bg-transparent border-2 border-white hover:bg-white hover:text-primary text-white px-8 py-4 rounded-md font-bold text-lg transition-colors">
              Contact Our Team
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
