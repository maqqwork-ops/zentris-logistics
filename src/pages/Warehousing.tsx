import { Link } from 'react-router-dom';
import { Package, CheckCircle, ShieldCheck, BarChart3 } from 'lucide-react';

export default function Warehousing() {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero */}
      <section className="bg-primary text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">3PL Warehousing in Elgin, IL</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Secure, scalable storage solutions designed to eliminate warehouse space limitations for growing ecommerce brands and manufacturers.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-primary mb-6">Scalable Storage Solutions</h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Whether you need short-term overflow storage or a long-term strategic distribution hub, our Elgin facility is equipped to handle your inventory with precision and care. We offer flexible pallet and rack storage options that scale with your seasonal demands.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center">
                      <Package className="w-5 h-5 text-primary" />
                    </div>
                  </div>
                  <div className="ml-4">
                    <h4 className="text-xl font-bold text-gray-900 mb-1">Pallet & Rack Storage</h4>
                    <p className="text-gray-600">High-density racking systems and bulk floor storage for oversized items.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-10 h-10 bg-orange-50 rounded-full flex items-center justify-center">
                      <BarChart3 className="w-5 h-5 text-accent" />
                    </div>
                  </div>
                  <div className="ml-4">
                    <h4 className="text-xl font-bold text-gray-900 mb-1">Inventory Management</h4>
                    <p className="text-gray-600">Real-time visibility into your stock levels, preventing stockouts and overstocking.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center">
                      <ShieldCheck className="w-5 h-5 text-primary" />
                    </div>
                  </div>
                  <div className="ml-4">
                    <h4 className="text-xl font-bold text-gray-900 mb-1">Climate Controlled Options</h4>
                    <p className="text-gray-600">Specialized storage areas for temperature-sensitive goods and materials.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1553413077-190dd305871c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
                alt="Pallet storage in warehouse" 
                className="rounded-2xl shadow-xl w-full h-auto object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-xl border border-gray-100 hidden md:block">
                <p className="text-sm text-gray-500 font-medium uppercase tracking-wider mb-1">Capacity</p>
                <p className="text-2xl font-bold text-primary">Scalable Space</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-neutral text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-primary mb-6">Need Warehouse Space in Elgin?</h2>
          <p className="text-lg text-gray-600 mb-10">
            Get a customized quote based on your pallet count and inventory volume.
          </p>
          <Link to="/quote" className="bg-accent hover:bg-orange-600 text-white px-8 py-4 rounded-md font-bold text-lg transition-colors shadow-lg inline-block">
            Get Warehousing Pricing
          </Link>
        </div>
      </section>
    </div>
  );
}
