import { Link } from 'react-router-dom';
import { MapPin, Truck, Clock, CheckCircle } from 'lucide-react';

export default function ServiceArea() {
  const cities = [
    "Elgin", "Chicago", "Schaumburg", "Naperville", 
    "Aurora", "Hoffman Estates", "Rockford", "Joliet"
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* Hero */}
      <section className="bg-primary text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Midwest Logistics Hub</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Strategically located in Elgin, Illinois, Zentris Logistics provides fast, cost-effective distribution across the Midwest and nationwide.
          </p>
        </div>
      </section>

      {/* Strategic Location */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-primary mb-6">Why Elgin, Illinois?</h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Our Elgin distribution center offers a massive strategic advantage. Situated just outside Chicago along the I-90 corridor, we provide immediate access to major transportation routes without the congestion of the inner city.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center">
                      <Truck className="w-5 h-5 text-primary" />
                    </div>
                  </div>
                  <div className="ml-4">
                    <h4 className="text-xl font-bold text-gray-900 mb-1">I-90 Corridor Access</h4>
                    <p className="text-gray-600">Immediate access to major interstate highways for rapid freight movement.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-10 h-10 bg-orange-50 rounded-full flex items-center justify-center">
                      <Clock className="w-5 h-5 text-accent" />
                    </div>
                  </div>
                  <div className="ml-4">
                    <h4 className="text-xl font-bold text-gray-900 mb-1">1-2 Day Midwest Delivery</h4>
                    <p className="text-gray-600">Reach the majority of the Midwest population within 1 to 2 transit days.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center">
                      <MapPin className="w-5 h-5 text-primary" />
                    </div>
                  </div>
                  <div className="ml-4">
                    <h4 className="text-xl font-bold text-gray-900 mb-1">Proximity to O'Hare</h4>
                    <p className="text-gray-600">Close proximity to Chicago O'Hare International Airport for expedited air freight and imports.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-neutral p-8 rounded-2xl shadow-inner border border-gray-200">
              <h3 className="text-2xl font-bold text-primary mb-6 text-center">Primary Service Areas</h3>
              <div className="grid grid-cols-2 gap-4">
                {cities.map((city, index) => (
                  <div key={index} className="bg-white p-4 rounded-lg shadow-sm flex items-center border border-gray-100">
                    <MapPin className="w-5 h-5 text-accent mr-3 flex-shrink-0" />
                    <span className="font-medium text-gray-800">{city}, IL</span>
                  </div>
                ))}
              </div>
              <p className="text-center text-gray-500 mt-8 italic">
                * Plus nationwide fulfillment and distribution capabilities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Nationwide Reach */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Nationwide Fulfillment Capabilities</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-12">
            While our hub is in the Midwest, our reach is national. We partner with major carriers to ensure your products reach your customers quickly, no matter where they are in the US.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="bg-white/10 p-6 rounded-xl border border-white/20">
              <h3 className="text-2xl font-bold text-accent mb-2">Zone Skipping</h3>
              <p className="text-gray-300">Reduce shipping costs by consolidating parcels for regional injection.</p>
            </div>
            <div className="bg-white/10 p-6 rounded-xl border border-white/20">
              <h3 className="text-2xl font-bold text-accent mb-2">LTL Freight</h3>
              <p className="text-gray-300">Nationwide Less-Than-Truckload coordination for B2B distribution.</p>
            </div>
            <div className="bg-white/10 p-6 rounded-xl border border-white/20">
              <h3 className="text-2xl font-bold text-accent mb-2">Carrier Agnostic</h3>
              <p className="text-gray-300">We rate-shop across UPS, FedEx, and USPS to find the best rates.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-neutral text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-primary mb-6">Optimize Your Distribution Network</h2>
          <p className="text-lg text-gray-600 mb-10">
            Let's discuss how our Elgin location can reduce your transit times and shipping costs.
          </p>
          <Link to="/quote" className="bg-accent hover:bg-orange-600 text-white px-8 py-4 rounded-md font-bold text-lg transition-colors shadow-lg inline-block">
            Request a Distribution Quote
          </Link>
        </div>
      </section>
    </div>
  );
}
