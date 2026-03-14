import { Link } from 'react-router-dom';
import { Truck, MapPin, Navigation, TrendingDown } from 'lucide-react';

export default function FreightDistribution() {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero */}
      <section className="bg-primary text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Freight & Distribution Services</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Leverage our Midwest distribution network to reach your customers faster and reduce shipping costs.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-primary mb-6">Optimized Logistics Network</h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Our strategic location in Elgin, Illinois, allows us to offer highly efficient freight coordination and regional delivery. We manage the complexities of transportation so you can ensure timely deliveries to your B2B partners and retail locations.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center">
                      <Truck className="w-5 h-5 text-primary" />
                    </div>
                  </div>
                  <div className="ml-4">
                    <h4 className="text-xl font-bold text-gray-900 mb-1">LTL & FTL Shipping</h4>
                    <p className="text-gray-600">Less-Than-Truckload and Full-Truckload coordination with our network of trusted carriers.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-10 h-10 bg-orange-50 rounded-full flex items-center justify-center">
                      <Navigation className="w-5 h-5 text-accent" />
                    </div>
                  </div>
                  <div className="ml-4">
                    <h4 className="text-xl font-bold text-gray-900 mb-1">Cross Docking</h4>
                    <p className="text-gray-600">Rapid transfer of incoming freight directly to outbound transportation with minimal storage time.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center">
                      <TrendingDown className="w-5 h-5 text-primary" />
                    </div>
                  </div>
                  <div className="ml-4">
                    <h4 className="text-xl font-bold text-gray-900 mb-1">Freight Coordination</h4>
                    <p className="text-gray-600">We negotiate rates and manage the routing to ensure the most cost-effective delivery methods.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
                alt="Freight trucks at distribution center" 
                className="rounded-2xl shadow-xl w-full h-auto object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl border border-gray-100 hidden md:flex items-center gap-4">
                <MapPin className="w-10 h-10 text-accent" />
                <div>
                  <p className="text-sm text-gray-500 font-medium uppercase tracking-wider">Reach</p>
                  <p className="text-xl font-bold text-primary">Midwest Hub</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-neutral text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-primary mb-6">Need a Freight Quote?</h2>
          <p className="text-lg text-gray-600 mb-10">
            Contact our logistics experts to discuss your distribution needs and get competitive rates.
          </p>
          <Link to="/quote" className="bg-accent hover:bg-orange-600 text-white px-8 py-4 rounded-md font-bold text-lg transition-colors shadow-lg inline-block">
            Request Freight Quote
          </Link>
        </div>
      </section>
    </div>
  );
}
